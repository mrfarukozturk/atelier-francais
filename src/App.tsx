import { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { TOTAL_PLACEMENT_POOL_SIZE } from './data/placementBank';
import type { PlacementTestResult } from './data/placementBank/engine';
import { QUESTION_BANK } from './data/questionBank';
import { ALL_TOPICS_REGISTRY, PACKAGE_TOPICS, VERB_TOPICS } from './data/topics';
import {
  CEFRLevel,
  EvaluatedQuestion,
  PreparedQuestion,
  QuestionType,
  TestResult,
  UserAnswer,
} from './types/quiz';
import { ALL_QUESTION_TYPES } from './utils/questionTypes';
import {
  buildTestSessionQuestions,
  buildTopicTypeCountsIndex,
  evaluateTestSession,
  getCountsFromIndex,
  getTopicQuestionPool,
  prepareQuestion,
} from './utils/testEngine';
import { AppView, Header } from './components/Header';
import { PlacementTestView } from './components/placement/PlacementTestView';
import { QuestionTypesGallery } from './components/QuestionTypesGallery';
import { TestConfigurator } from './components/TestConfigurator';
import { TestHistoryView } from './components/TestHistoryView';
import { TestResults } from './components/TestResults';
import { TestRunner } from './components/TestRunner';
import { TopicBrowseTab, TopicSelector } from './components/TopicSelector';

type WorkspaceStage = 'setup' | 'running' | 'results';

interface ActiveSession {
  topicId: string;
  questions: PreparedQuestion[];
  isMistakeRetry: boolean;
}

const HISTORY_STORAGE_KEY = 'atelier-francais-history-v1';
const PLACEMENT_HISTORY_STORAGE_KEY = 'atelier-francais-placement-history-v1';

function loadSavedHistory(): TestResult[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSavedPlacementHistory(): PlacementTestResult[] {
  try {
    const raw = window.localStorage.getItem(PLACEMENT_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [activeView, setActiveView] = useState<AppView>('workspace');
  const [stage, setStage] = useState<WorkspaceStage>('setup');
  const [browseTab, setBrowseTab] = useState<TopicBrowseTab>('packages');
  const [onlyReadyVerbs, setOnlyReadyVerbs] = useState<boolean>(true);
  const [isPlacementRunning, setIsPlacementRunning] = useState<boolean>(false);

  // Topic & filter state
  const [selectedTopicId, setSelectedTopicId] = useState<string>(PACKAGE_TOPICS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<CEFRLevel | 'ALL'>('ALL');

  // Test configurator state
  const [requestedCount, setRequestedCount] = useState<number>(10);
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>(ALL_QUESTION_TYPES);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(true);

  // Active test & results
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [latestResult, setLatestResult] = useState<TestResult | null>(null);
  const [history, setHistory] = useState<TestResult[]>(() => loadSavedHistory());
  const [placementHistory, setPlacementHistory] = useState<PlacementTestResult[]>(() =>
    loadSavedPlacementHistory()
  );
  const [inspectPlacementResult, setInspectPlacementResult] =
    useState<PlacementTestResult | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 25)));
    } catch {
      // Ignorer si le stockage local est plein
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PLACEMENT_HISTORY_STORAGE_KEY,
        JSON.stringify(placementHistory.slice(0, 20))
      );
    } catch {
      // Ignorer si le stockage local est plein
    }
  }, [placementHistory]);

  const topicCountsIndex = useMemo(
    () => buildTopicTypeCountsIndex(QUESTION_BANK),
    []
  );

  const readyVerbCount = useMemo(
    () =>
      VERB_TOPICS.filter((topic) => {
        const counts = getCountsFromIndex(topicCountsIndex, topic.id);
        return (
          counts.multiple_choice +
            counts.fill_blank +
            counts.true_false +
            counts.sentence_order +
            counts.matching >
          0
        );
      }).length,
    [topicCountsIndex]
  );

  const visibleTopics = useMemo(
    () => (browseTab === 'packages' ? PACKAGE_TOPICS : VERB_TOPICS),
    [browseTab]
  );

  const selectedTopic = useMemo(
    () =>
      ALL_TOPICS_REGISTRY.find((t) => t.id === selectedTopicId) ??
      visibleTopics[0] ??
      PACKAGE_TOPICS[0],
    [selectedTopicId, visibleTopics]
  );

  const selectedTopicTypeCounts = useMemo(
    () => getCountsFromIndex(topicCountsIndex, selectedTopic.id),
    [selectedTopic.id, topicCountsIndex]
  );

  function handleSelectTopic(topicId: string) {
    setSelectedTopicId(topicId);
    const counts = getCountsFromIndex(topicCountsIndex, topicId);
    const poolSize = selectedTypes.reduce((sum, t) => sum + counts[t], 0);
    if (poolSize > 0) {
      setRequestedCount((prev) => Math.min(Math.max(1, prev), poolSize));
    }
  }

  function handleChangeBrowseTab(tab: TopicBrowseTab) {
    setBrowseTab(tab);
    setSearchQuery('');
    const nextList = tab === 'packages' ? PACKAGE_TOPICS : VERB_TOPICS;
    if (nextList[0]) {
      setSelectedTopicId(nextList[0].id);
    }
  }

  function handleToggleType(type: QuestionType) {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  }

  function handleStartTest() {
    const questions = buildTestSessionQuestions(QUESTION_BANK, {
      topicId: selectedTopic.id,
      questionCount: requestedCount,
      selectedTypes,
      shuffleQuestions,
      shuffleOptions,
    });

    if (questions.length === 0) return;

    setActiveSession({
      topicId: selectedTopic.id,
      questions,
      isMistakeRetry: false,
    });
    setStage('running');
    setActiveView('workspace');
  }

  function handleFinishTest(answers: Record<string, UserAnswer>, durationSeconds: number) {
    if (!activeSession) return;
    const topic =
      ALL_TOPICS_REGISTRY.find((t) => t.id === activeSession.topicId) ?? selectedTopic;
    const result = evaluateTestSession({
      topic,
      questions: activeSession.questions,
      answers,
      durationSeconds,
    });

    setLatestResult(result);
    setHistory((prev) => [result, ...prev]);
    setActiveSession(null);
    setStage('results');
  }

  function handleRetryMistakes(missedItems: EvaluatedQuestion[]) {
    if (!latestResult || missedItems.length === 0) return;

    const retryQuestions = missedItems.map((item) =>
      prepareQuestion(item.question, shuffleOptions)
    );

    setActiveSession({
      topicId: latestResult.topicId,
      questions: retryQuestions,
      isMistakeRetry: true,
    });
    setStage('running');
    setActiveView('workspace');
  }

  function handleNewTestSameTopic() {
    if (!latestResult) return;
    const questions = buildTestSessionQuestions(QUESTION_BANK, {
      topicId: latestResult.topicId,
      questionCount: requestedCount,
      selectedTypes,
      shuffleQuestions,
      shuffleOptions,
    });

    if (questions.length === 0) {
      setStage('setup');
      return;
    }

    setActiveSession({
      topicId: latestResult.topicId,
      questions,
      isMistakeRetry: false,
    });
    setStage('running');
  }

  const isStudyTestActive = activeView === 'workspace' && stage === 'running';
  const isTestActive = isStudyTestActive || (activeView === 'placement' && isPlacementRunning);

  const sessionTopic = activeSession
    ? ALL_TOPICS_REGISTRY.find((t) => t.id === activeSession.topicId) ?? selectedTopic
    : selectedTopic;

  const canRestartLatestTopic = latestResult
    ? getTopicQuestionPool(QUESTION_BANK, latestResult.topicId, selectedTypes).length > 0
    : false;

  const totalQuestionPool = QUESTION_BANK.length + TOTAL_PLACEMENT_POOL_SIZE;
  const totalHistoryCount = history.length + placementHistory.length;

  return (
    <div className="app-shell">
      <Header
        activeView={activeView}
        onSelectView={(view) => {
          setActiveView(view);
          if (view === 'workspace' && stage === 'results' && !latestResult) {
            setStage('setup');
          }
        }}
        isTestActive={isTestActive}
        questionCount={totalQuestionPool}
        historyCount={totalHistoryCount}
      />

      <main className="main-content">
        {activeView === 'workspace' && stage === 'setup' && (
          <>
            <div className="notice-banner empty-info">
              <div className="notice-banner-left">
                <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Banque de prépositions ({QUESTION_BANK.length} questions) :</strong> 10
                  exercices ciblés par verbe sont disponibles pour les {readyVerbCount} premiers
                  verbes. Travaillez depuis les packs de prépositions ou par verbe dans{' '}
                  <strong>Verbes (500)</strong>.
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="notice-link-btn"
                  onClick={() => setActiveView('placement')}
                >
                  <Award size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                  Test de niveau (A1–C2)
                </button>
                <button
                  type="button"
                  className="notice-link-btn"
                  onClick={() =>
                    handleChangeBrowseTab(browseTab === 'packages' ? 'verbs' : 'packages')
                  }
                >
                  {browseTab === 'packages'
                    ? `Voir les verbes (${readyVerbCount})`
                    : 'Voir les packs'}
                </button>
              </div>
            </div>

            <div className="setup-grid">
              <TopicSelector
                browseTab={browseTab}
                onBrowseTabChange={handleChangeBrowseTab}
                onlyReadyVerbs={onlyReadyVerbs}
                onOnlyReadyVerbsChange={setOnlyReadyVerbs}
                topics={visibleTopics}
                countsIndex={topicCountsIndex}
                selectedTopicId={selectedTopic.id}
                onSelectTopic={handleSelectTopic}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                levelFilter={levelFilter}
                onLevelFilterChange={setLevelFilter}
              />

              <TestConfigurator
                topic={selectedTopic}
                typeCounts={selectedTopicTypeCounts}
                requestedCount={requestedCount}
                onRequestedCountChange={setRequestedCount}
                selectedTypes={selectedTypes}
                onToggleType={handleToggleType}
                onSelectAllTypes={() => setSelectedTypes(ALL_QUESTION_TYPES)}
                shuffleQuestions={shuffleQuestions}
                onShuffleQuestionsChange={setShuffleQuestions}
                shuffleOptions={shuffleOptions}
                onShuffleOptionsChange={setShuffleOptions}
                onStartTest={handleStartTest}
              />
            </div>
          </>
        )}

        {activeView === 'workspace' && stage === 'running' && activeSession && (
          <TestRunner
            topic={sessionTopic}
            questions={activeSession.questions}
            isMistakeRetry={activeSession.isMistakeRetry}
            onFinishTest={handleFinishTest}
            onAbortTest={() => {
              setActiveSession(null);
              setStage('setup');
            }}
          />
        )}

        {activeView === 'workspace' && stage === 'results' && latestResult && (
          <TestResults
            result={latestResult}
            onRetryMistakes={handleRetryMistakes}
            onNewTestSameTopic={handleNewTestSameTopic}
            onBackToSetup={() => setStage('setup')}
            canStartNewTest={canRestartLatestTopic}
          />
        )}

        {activeView === 'placement' && (
          <PlacementTestView
            latestResult={placementHistory[0] ?? null}
            onSaveResult={(result) => setPlacementHistory((prev) => [result, ...prev])}
            onOpenStudyWithLevel={(level) => {
              setLevelFilter(level);
              setBrowseTab('packages');
              setStage('setup');
              setActiveView('workspace');
            }}
            onRunningChange={setIsPlacementRunning}
            externalResultToInspect={inspectPlacementResult}
            onConsumedExternalInspect={() => setInspectPlacementResult(null)}
          />
        )}

        {activeView === 'question-types' && <QuestionTypesGallery />}

        {activeView === 'history' && (
          <TestHistoryView
            history={history}
            placementHistory={placementHistory}
            onInspectResult={(result) => {
              setLatestResult(result);
              setStage('results');
              setActiveView('workspace');
            }}
            onInspectPlacementResult={(result) => {
              setInspectPlacementResult(result);
              setActiveView('placement');
            }}
            onClearHistory={() => {
              setHistory([]);
              setPlacementHistory([]);
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
