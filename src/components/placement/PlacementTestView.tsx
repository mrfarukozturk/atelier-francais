import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  Layers,
  Loader2,
  LogOut,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  MAIN_LEVEL_META,
  MAIN_LEVEL_ORDER,
  SUB_LEVEL_META,
  TOTAL_PLACEMENT_POOL_SIZE,
} from '../../data/placementBank';
import {
  TOTAL_ADAPTIVE_QUESTIONS,
  TOTAL_LEVEL_CHECK_QUESTIONS,
  advancePlacementState,
  createInitialPlacementState,
  finalizePlacementTest,
  formatPlacementAnswerSummary,
  selectNextPlacementQuestion,
  type AdaptivePlacementState,
  type PlacementMode,
  type PlacementTestResult,
  type PlacementUserAnswer,
} from '../../data/placementBank/engine';
import type {
  BankQuestion,
  MainCEFRLevel,
  PlacementSkill,
} from '../../data/placementBank/types';
import { formatDuration } from '../../utils/testEngine';
import {
  PLACEMENT_FORMAT_META,
  PlacementQuestionRenderer,
} from './PlacementQuestionRenderer';

type PlacementStage = 'intro' | 'running' | 'results';
type PlacementReviewFilter = 'wrong' | 'skipped' | 'correct' | 'all';

function getDefaultReviewFilter(result: PlacementTestResult): PlacementReviewFilter {
  if (result.wrongCount > 0) return 'wrong';
  if (result.skippedCount > 0) return 'skipped';
  return 'all';
}

interface PlacementTestViewProps {
  latestResult: PlacementTestResult | null;
  onSaveResult: (result: PlacementTestResult) => void;
  onOpenStudyWithLevel: (level: 'A1' | 'A2' | 'B1' | 'B2' | 'ALL') => void;
  onRunningChange: (isRunning: boolean) => void;
  externalResultToInspect?: PlacementTestResult | null;
  onConsumedExternalInspect?: () => void;
}

const SKILL_LABELS: Record<PlacementSkill, string> = {
  grammar: 'Grammaire',
  vocabulary: 'Vocabulaire',
  syntax: 'Syntaxe',
  reading: 'Compréhension écrite',
  pragmatics: 'Pragmatique',
};

function isPlacementAnswerReady(
  question: BankQuestion | null,
  answer: PlacementUserAnswer | undefined
): boolean {
  if (!question || !answer) return false;
  switch (answer.type) {
    case 'multiple_choice':
    case 'dialogue_reading':
    case 'error_spot':
      return answer.selectedIndex !== undefined;
    case 'fill_blank':
      return Boolean(answer.skipped) || answer.text.trim().length > 0;
    case 'word_order':
      return Boolean(answer.skipped) || answer.order.length > 0;
    case 'matching':
      return (
        Boolean(answer.skipped) ||
        (question.type === 'matching' &&
          Object.keys(answer.pairs).length === question.pairs.length)
      );
  }
}

export function PlacementTestView({
  latestResult,
  onSaveResult,
  onOpenStudyWithLevel,
  onRunningChange,
  externalResultToInspect,
  onConsumedExternalInspect,
}: PlacementTestViewProps) {
  const [stage, setStage] = useState<PlacementStage>('intro');
  const [placementState, setPlacementState] = useState<AdaptivePlacementState>(() =>
    createInitialPlacementState('adaptive')
  );
  const [currentQuestion, setCurrentQuestion] = useState<BankQuestion | null>(null);
  const [currentWasProbe, setCurrentWasProbe] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState<PlacementUserAnswer | undefined>(
    undefined
  );
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [activeResult, setActiveResult] = useState<PlacementTestResult | null>(
    latestResult
  );
  const [reviewFilter, setReviewFilter] = useState<PlacementReviewFilter>(() =>
    latestResult ? getDefaultReviewFilter(latestResult) : 'wrong'
  );

  useEffect(() => {
    if (externalResultToInspect) {
      setActiveResult(externalResultToInspect);
      setReviewFilter(getDefaultReviewFilter(externalResultToInspect));
      setStage('results');
      onRunningChange(false);
      onConsumedExternalInspect?.();
    }
  }, [externalResultToInspect, onConsumedExternalInspect, onRunningChange]);

  useEffect(() => {
    onRunningChange(stage === 'running');
  }, [onRunningChange, stage]);

  useEffect(() => {
    if (stage !== 'running') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  async function loadQuestionForState(nextState: AdaptivePlacementState) {
    setIsLoadingQuestion(true);
    setLoadError(null);
    try {
      const { question, wasProbe } = await selectNextPlacementQuestion(nextState);
      setCurrentQuestion(question);
      setCurrentWasProbe(wasProbe);
      setCurrentAnswer(undefined);
    } catch {
      setLoadError(
        'Une erreur est survenue lors du chargement du module de questions. Veuillez réessayer.'
      );
    } finally {
      setIsLoadingQuestion(false);
    }
  }

  async function handleStartExam(mode: PlacementMode, targetLevel?: MainCEFRLevel) {
    const initial = createInitialPlacementState(mode, targetLevel);
    setPlacementState(initial);
    setElapsedSeconds(0);
    setConfirmExit(false);
    setStage('running');
    await loadQuestionForState(initial);
  }

  async function handleNextQuestion() {
    if (!currentQuestion || !currentAnswer) return;

    const nextState = advancePlacementState(
      placementState,
      currentQuestion,
      currentAnswer,
      currentWasProbe
    );
    setPlacementState(nextState);

    if (nextState.questionNumber > nextState.totalQuestions) {
      const result = finalizePlacementTest(nextState, elapsedSeconds);
      setActiveResult(result);
      onSaveResult(result);
      setStage('results');
      setReviewFilter(getDefaultReviewFilter(result));
    } else {
      await loadQuestionForState(nextState);
    }
  }

  useEffect(() => {
    if (stage !== 'running') return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Enter') return;
      if (e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
      if (!isPlacementAnswerReady(currentQuestion, currentAnswer)) return;
      const activeEl = document.activeElement as HTMLElement | null;
      if (activeEl?.tagName === 'TEXTAREA') return;
      if (activeEl?.tagName === 'BUTTON') {
        const insideQuestion = Boolean(activeEl.closest('.question-card'));
        if (!insideQuestion) return;
      }
      e.preventDefault();
      void handleNextQuestion();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const indexedHistory = useMemo(() => {
    if (!activeResult) return [];
    return activeResult.history.map((item, idx) => ({
      item,
      questionNumber: idx + 1,
    }));
  }, [activeResult]);

  const wrongQuestions = useMemo(
    () => indexedHistory.filter(({ item }) => !item.isCorrect && !item.isSkipped),
    [indexedHistory]
  );

  const filteredHistory = useMemo(() => {
    if (reviewFilter === 'all') return indexedHistory;
    if (reviewFilter === 'correct') {
      return indexedHistory.filter(({ item }) => item.isCorrect);
    }
    if (reviewFilter === 'skipped') {
      return indexedHistory.filter(({ item }) => item.isSkipped);
    }
    return indexedHistory.filter(({ item }) => !item.isCorrect && !item.isSkipped);
  }, [indexedHistory, reviewFilter]);

  function jumpToQuestionReview(
    questionNumber: number,
    targetFilter: PlacementReviewFilter = 'all'
  ) {
    setReviewFilter(targetFilter);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(`placement-review-q-${questionNumber}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 30);
    });
  }

  if (stage === 'running') {
    const progressPercent = Math.round(
      ((placementState.questionNumber - 1) / placementState.totalQuestions) * 100
    );

    return (
      <div className="runner-container">
        <div className="runner-topbar">
          <div className="runner-meta">
            <span className="runner-topic-pill">
              {placementState.mode === 'adaptive'
                ? 'Test de niveau adaptatif (A1–C2)'
                : `Évaluation ciblée · Niveau ${placementState.targetLevel}`}
            </span>
            <span className="runner-progress-text">
              Question {String(placementState.questionNumber).padStart(2, '0')} /{' '}
              {placementState.totalQuestions}
            </span>
            {currentQuestion && (
              <span className="cefr-badge">
                {PLACEMENT_FORMAT_META[currentQuestion.type].label}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="runner-timer" title="Temps écoulé">
              <Clock size={15} />
              <span>{formatDuration(elapsedSeconds)}</span>
            </span>

            {!confirmExit ? (
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setConfirmExit(true)}
              >
                <LogOut size={15} />
                <span>Quitter</span>
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  type="button"
                  className="secondary-btn"
                  style={{
                    padding: '5px 10px',
                    fontSize: '12.5px',
                    color: 'var(--danger)',
                  }}
                  onClick={() => {
                    setStage('intro');
                    setConfirmExit(false);
                  }}
                >
                  Oui, quitter
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  style={{ padding: '5px 10px', fontSize: '12.5px' }}
                  onClick={() => setConfirmExit(false)}
                >
                  Annuler
                </button>
              </div>
            )}
          </div>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="progress-fill" style={{ width: `${Math.max(4, progressPercent)}%` }} />
        </div>

        {loadError ? (
          <div className="empty-state-card">
            <p style={{ color: 'var(--danger)', fontWeight: 700 }}>{loadError}</p>
            <button
              type="button"
              className="primary-btn"
              style={{ width: 'auto', marginTop: '12px' }}
              onClick={() => void loadQuestionForState(placementState)}
            >
              Réessayer
            </button>
          </div>
        ) : isLoadingQuestion || !currentQuestion ? (
          <div
            className="empty-state-card"
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              alignItems: 'center',
            }}
          >
            <Loader2 size={18} className="spin-icon" />
            <span>Sélection de la question adaptée en cours...</span>
          </div>
        ) : (
          <PlacementQuestionRenderer
            question={currentQuestion}
            answer={currentAnswer}
            onChange={setCurrentAnswer}
            hideSubLevelBadge={placementState.mode === 'adaptive'}
          />
        )}

        <div className="runner-footer">
          <button
            type="button"
            className="ghost-btn"
            onClick={() => setStage('intro')}
          >
            <RotateCcw size={15} />
            <span>Réinitialiser le test</span>
          </button>

          <button
            type="button"
            className="primary-btn"
            style={{ width: 'auto', padding: '12px 24px' }}
            disabled={!isPlacementAnswerReady(currentQuestion, currentAnswer) || isLoadingQuestion}
            onClick={() => void handleNextQuestion()}
          >
            <span>
              {placementState.questionNumber === placementState.totalQuestions
                ? 'Terminer et voir mon niveau'
                : 'Question suivante'}
            </span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'results' && activeResult) {
    const studyTargetLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'ALL' =
      activeResult.mainLevel === 'C1' || activeResult.mainLevel === 'C2'
        ? 'B2'
        : activeResult.mainLevel;

    const subMeta = SUB_LEVEL_META[activeResult.internalSubLevel];
    const displaySubLevelTitle =
      activeResult.subLevelTitle ??
      `${activeResult.mainLevel} (${activeResult.internalSubLevel}) · ${subMeta.title}`;
    const displayLevelTitle =
      activeResult.levelTitle ?? MAIN_LEVEL_META[activeResult.mainLevel].label;
    const displayRecommendation =
      activeResult.recommendation ??
      MAIN_LEVEL_META[activeResult.mainLevel].summary;

    return (
      <div className="results-container">
        <div className="placement-result-hero">
          <div className="placement-result-badge-card">
            <span className="placement-eyebrow-inv">Niveau CECRL détecté</span>
            <div className="placement-big-level">{activeResult.mainLevel}</div>
            <div className="placement-sublevel-pill">
              Palier précis : {activeResult.internalSubLevel} · {subMeta.title}
            </div>
            <div className="placement-badge-stats">
              <span>
                Réussite : {activeResult.correctCount} / {activeResult.totalQuestions} (
                {activeResult.percentage} %)
              </span>
              <span>Durée : {formatDuration(activeResult.durationSeconds)}</span>
            </div>
          </div>

          <div className="placement-result-summary">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="runner-topic-pill">
                {activeResult.mode === 'adaptive'
                  ? 'Bilan d’évaluation adaptative'
                  : `Évaluation ciblée · Niveau ${activeResult.targetLevel}`}
              </span>
              <span className="cefr-badge">{displayLevelTitle}</span>
            </div>

            <h2 className="section-title" style={{ marginTop: '10px' }}>
              {displaySubLevelTitle}
            </h2>
            <p className="section-desc" style={{ marginTop: '6px', lineHeight: 1.55 }}>
              {activeResult.explanation}
            </p>

            <div className="explanation-box" style={{ marginTop: '12px' }}>
              <Sparkles size={16} style={{ flexShrink: 0, color: 'var(--brand-blue)' }} />
              <span>
                <strong>Conseil d’étude :</strong> {displayRecommendation}
              </span>
            </div>

            <div className="stats-row" style={{ marginTop: '14px' }}>
              <span className="stat-chip correct">
                <CheckCircle2 size={15} />
                <span>
                  {activeResult.correctCount}{' '}
                  {activeResult.correctCount <= 1 ? 'correcte' : 'correctes'}
                </span>
              </span>
              <span className="stat-chip wrong">
                <XCircle size={15} />
                <span>
                  {activeResult.wrongCount}{' '}
                  {activeResult.wrongCount <= 1 ? 'erreur' : 'erreurs'}
                </span>
              </span>
              <span className="stat-chip blank">
                <span>
                  {activeResult.skippedCount}{' '}
                  {activeResult.skippedCount <= 1 ? 'incertain' : 'incertains'} / sans
                  réponse
                </span>
              </span>
            </div>

            <div className="score-actions" style={{ marginTop: '16px' }}>
              {wrongQuestions.length > 0 && (
                <button
                  type="button"
                  className="secondary-btn"
                  style={{ borderColor: 'var(--danger-border)', color: 'var(--danger)' }}
                  onClick={() =>
                    jumpToQuestionReview(wrongQuestions[0].questionNumber, 'wrong')
                  }
                >
                  <XCircle size={16} />
                  <span>Voir mes erreurs ({wrongQuestions.length})</span>
                </button>
              )}

              <button
                type="button"
                className="primary-btn"
                style={{ width: 'auto', padding: '10px 18px', fontSize: '14px' }}
                onClick={() => onOpenStudyWithLevel(studyTargetLevel)}
              >
                <BookOpen size={16} />
                <span>Étudier dans l’espace ({studyTargetLevel})</span>
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => void handleStartExam('adaptive')}
              >
                <RotateCcw size={16} />
                <span>Nouveau test adaptatif</span>
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => setStage('intro')}
              >
                <Compass size={16} />
                <span>Retour aux niveaux</span>
              </button>
            </div>
          </div>
        </div>

        {/* Résumé des questions erronées */}
        {wrongQuestions.length > 0 ? (
          <section className="wrong-summary-panel" aria-label="Questions erronées">
            <div className="wrong-summary-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <XCircle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                <h3 className="placement-panel-title" style={{ margin: 0, color: 'var(--danger)' }}>
                  Questions erronées ({wrongQuestions.length})
                </h3>
              </div>
              <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                Cliquez sur une question pour consulter sa correction détaillée
              </span>
            </div>

            <div className="wrong-summary-list">
              {wrongQuestions.map(({ item, questionNumber }) => {
                const { userSummary, correctSummary } = formatPlacementAnswerSummary(
                  item.question,
                  item.answer
                );
                return (
                  <button
                    key={`${item.question.id}-summary`}
                    type="button"
                    className="wrong-summary-item"
                    onClick={() => jumpToQuestionReview(questionNumber, 'wrong')}
                  >
                    <div className="wrong-summary-top">
                      <span className="wrong-summary-num">
                        Question #{questionNumber} · {item.question.subLevel} ·{' '}
                        {PLACEMENT_FORMAT_META[item.question.type].label}
                      </span>
                      <span className="cefr-badge">{item.question.id}</span>
                    </div>
                    <div className="wrong-summary-prompt">{item.question.prompt}</div>
                    <div className="wrong-summary-compare">
                      <span className="wrong-chip-inline">
                        Votre réponse : <strong>{userSummary}</strong>
                      </span>
                      <span className="right-chip-inline">
                        Attendu : <strong>{correctSummary}</strong>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          <div className="notice-banner empty-info" style={{ marginBottom: 0 }}>
            <div className="notice-banner-left">
              <CheckCircle2 size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />
              <span>
                <strong>Bravo !</strong> Aucune erreur commise lors de ce test
                {activeResult.skippedCount > 0
                  ? ` (${activeResult.skippedCount} question(s) marquée(s) « Je ne sais pas encore »).`
                  : '.'}
              </span>
            </div>
          </div>
        )}

        {/* Compétences & Parcours adaptatif */}
        <div className="placement-analytics-grid">
          <div className="placement-panel">
            <h3 className="placement-panel-title">Compétences évaluées</h3>
            <div className="skill-bars-list">
              {(Object.keys(activeResult.skillBreakdown) as PlacementSkill[]).map(
                (skill) => {
                  const data = activeResult.skillBreakdown[skill];
                  const pct =
                    data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                  return (
                    <div key={skill} className="skill-bar-row">
                      <div className="skill-bar-head">
                        <span>{SKILL_LABELS[skill]}</span>
                        <span style={{ fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                          {data.total > 0 ? `${data.correct}/${data.total} (${pct} %)` : '—'}
                        </span>
                      </div>
                      <div className="progress-track" style={{ height: '7px' }}>
                        <div
                          className="progress-fill"
                          style={{ width: `${data.total > 0 ? pct : 0}%` }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          <div className="placement-panel">
            <h3 className="placement-panel-title">
              Parcours adaptatif ({activeResult.history.length} questions)
            </h3>
            <p className="section-desc" style={{ marginBottom: '12px', fontSize: '13px' }}>
              Cliquez sur un numéro pour accéder à la correction (⚡ : sonde de palier supérieur) :
            </p>
            <div className="trajectory-grid">
              {indexedHistory.map(({ item, questionNumber }) => {
                const statusClass = item.isCorrect
                  ? 'correct'
                  : item.isSkipped
                    ? 'skipped'
                    : 'wrong';
                const targetTab: PlacementReviewFilter = item.isCorrect
                  ? 'correct'
                  : item.isSkipped
                    ? 'skipped'
                    : 'wrong';
                return (
                  <button
                    type="button"
                    key={`${item.question.id}-${questionNumber}`}
                    className={`trajectory-chip ${statusClass}`}
                    onClick={() => jumpToQuestionReview(questionNumber, targetTab)}
                    title={`Question ${questionNumber} · ${item.question.subLevel} · ${
                      PLACEMENT_FORMAT_META[item.question.type].label
                    }`}
                  >
                    <span className="trajectory-num">#{questionNumber}</span>
                    <span className="trajectory-lvl">
                      {item.question.subLevel}
                      {item.wasProbe ? ' ⚡' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Filtres de révision */}
        <div className="review-tabs" role="tablist" aria-label="Filtre de révision des questions">
          <button
            type="button"
            role="tab"
            aria-selected={reviewFilter === 'wrong'}
            className={`review-tab-btn ${reviewFilter === 'wrong' ? 'active' : ''}`}
            onClick={() => setReviewFilter('wrong')}
          >
            Mes erreurs ({activeResult.wrongCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={reviewFilter === 'skipped'}
            className={`review-tab-btn ${reviewFilter === 'skipped' ? 'active' : ''}`}
            onClick={() => setReviewFilter('skipped')}
          >
            Incertains / Sans réponse ({activeResult.skippedCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={reviewFilter === 'correct'}
            className={`review-tab-btn ${reviewFilter === 'correct' ? 'active' : ''}`}
            onClick={() => setReviewFilter('correct')}
          >
            Correctes ({activeResult.correctCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={reviewFilter === 'all'}
            className={`review-tab-btn ${reviewFilter === 'all' ? 'active' : ''}`}
            onClick={() => setReviewFilter('all')}
          >
            Toutes ({activeResult.totalQuestions})
          </button>
        </div>

        <div className="review-list">
          {filteredHistory.length === 0 ? (
            <div className="empty-state-card">
              {reviewFilter === 'wrong'
                ? 'Parfait ! Vous n’avez commis aucune erreur sur ce test.'
                : reviewFilter === 'skipped'
                  ? 'Aucune question n’a été marquée comme incertaine ou laissée sans réponse.'
                  : 'Aucune question à afficher dans cette catégorie.'}
            </div>
          ) : (
            filteredHistory.map(({ item, questionNumber }) => {
              const fmtMeta = PLACEMENT_FORMAT_META[item.question.type];
              const outcome = item.isCorrect
                ? 'correct'
                : item.isSkipped
                  ? 'blank'
                  : 'wrong';
              const { userSummary, correctSummary } = formatPlacementAnswerSummary(
                item.question,
                item.answer
              );

              return (
                <article
                  id={`placement-review-q-${questionNumber}`}
                  key={`${item.question.id}-${questionNumber}`}
                  className={`review-card outcome-${outcome}`}
                >
                  <div className="review-card-top">
                    <div className="question-badges">
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 800,
                          color: 'var(--brand-navy)',
                        }}
                      >
                        Question #{questionNumber}
                      </span>
                      <span
                        className="qtype-badge"
                        style={{
                          color: fmtMeta.badgeColor,
                          backgroundColor: fmtMeta.badgeBg,
                          borderColor: fmtMeta.badgeBorder,
                        }}
                      >
                        {fmtMeta.label}
                      </span>
                      <span className="cefr-badge">{item.question.subLevel}</span>
                      <span className="cefr-badge">{item.question.id}</span>
                      {item.wasProbe && (
                        <span className="template-pill">Sonde supérieure ⚡</span>
                      )}
                    </div>

                    <span className={`outcome-badge ${outcome}`}>
                      {outcome === 'correct' && (
                        <>
                          <CheckCircle2 size={14} />
                          <span>Correct</span>
                        </>
                      )}
                      {outcome === 'wrong' && (
                        <>
                          <XCircle size={14} />
                          <span>Erreur</span>
                        </>
                      )}
                      {outcome === 'blank' && <span>Incertain / Sans réponse</span>}
                    </span>
                  </div>

                  {item.question.context && (
                    <div
                      className="french-callout"
                      style={{ whiteSpace: 'pre-line', fontSize: '15px' }}
                    >
                      {item.question.context}
                    </div>
                  )}

                  <h4 style={{ margin: 0, fontSize: '16px', color: 'var(--text-primary)' }}>
                    {item.question.prompt}
                  </h4>

                  {item.question.type === 'error_spot' &&
                    (() => {
                      const errQ = item.question;
                      return (
                        <div className="error-spot-review-strip">
                          {errQ.segments.map((seg, segIdx) => {
                            const isActualError = segIdx === errQ.errorIndex;
                            const isUserPicked =
                              item.answer.type === 'error_spot' &&
                              item.answer.selectedIndex === segIdx;
                            const letter = String.fromCharCode(65 + segIdx);
                            return (
                              <span
                                key={segIdx}
                                className={`error-seg-pill ${
                                  isActualError
                                    ? 'actual-error'
                                    : isUserPicked
                                      ? 'wrong-pick'
                                      : ''
                                }`}
                              >
                                <strong>{letter}.</strong> {seg}
                              </span>
                            );
                          })}
                        </div>
                      );
                    })()}

                  {item.question.type === 'matching' ? (
                    <div className="matching-review-table">
                      {item.question.pairs.map((pair) => {
                        const chosen =
                          item.answer.type === 'matching' && !item.answer.skipped
                            ? item.answer.pairs[pair.left] ?? null
                            : null;
                        const pairOk = chosen === pair.right;
                        return (
                          <div
                            key={pair.left}
                            className={`matching-review-row ${pairOk ? 'good' : 'bad'}`}
                          >
                            <div>
                              <strong>{pair.left}</strong>
                            </div>
                            <div>
                              Votre choix : <strong>{chosen ?? 'Non associé'}</strong>
                            </div>
                            <div>
                              Attendu : <strong>{pair.right}</strong>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="answer-compare-grid">
                      <div
                        className={`answer-box ${
                          outcome === 'correct'
                            ? 'correct-box'
                            : outcome === 'blank'
                              ? 'user-blank'
                              : 'user-wrong'
                        }`}
                      >
                        <span className="answer-box-label">Votre réponse</span>
                        <strong>{userSummary}</strong>
                      </div>

                      <div className="answer-box correct-box">
                        <span className="answer-box-label">Bonne réponse</span>
                        <strong>{correctSummary}</strong>
                      </div>
                    </div>
                  )}

                  {item.question.explanation && (
                    <div className="explanation-box">
                      <Info
                        size={16}
                        style={{ flexShrink: 0, marginTop: '2px', color: 'var(--brand-blue)' }}
                      />
                      <span>{item.question.explanation}</span>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // ÉCRAN D'ACCUEIL DU TEST DE NIVEAU
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <section className="placement-hero-card">
        <div className="placement-hero-main">
          <div className="placement-pill-row">
            <span className="runner-topic-pill">
              <Award size={14} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              CECRL A1 – C2 · 18 sous-niveaux · {TOTAL_PLACEMENT_POOL_SIZE} questions
            </span>
            <span className="cefr-badge">6 formats de questions</span>
          </div>

          <h2 className="placement-hero-title">
            Test de niveau de français{' '}
            <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400 }}>
              (Évaluation adaptative)
            </span>
          </h2>

          <p className="section-desc" style={{ maxWidth: '66ch', lineHeight: 1.6 }}>
            Inspiré d’une architecture adaptative à <strong>18 sous-niveaux</strong>, ce test de{' '}
            <strong>{TOTAL_ADAPTIVE_QUESTIONS} questions</strong> ajuste dynamiquement la difficulté
            à chacune de vos réponses, sans vous demander d’estimer votre niveau au préalable. Il
            s’appuie sur <strong>6 formats interactifs</strong> pour situer précisément votre profil
            sur l’échelle CECRL de <strong>A1.1 à C2.3</strong>.
          </p>

          <div className="placement-highlights">
            <div className="placement-highlight-item">
              <Zap size={16} style={{ color: 'var(--brand-blue)', flexShrink: 0 }} />
              <div>
                <strong>Calibration &amp; sondes adaptatives</strong>
                <span>
                  Orientation rapide sur les questions 1–6, sondes supérieures (7–20) et affinage
                  final (21–25)
                </span>
              </div>
            </div>
            <div className="placement-highlight-item">
              <Layers size={16} style={{ color: '#0F766E', flexShrink: 0 }} />
              <div>
                <strong>6 formats interactifs</strong>
                <span>
                  Choix multiple, texte à trous, ordre des mots, association, repérage d’erreur,
                  dialogue &amp; lecture
                </span>
              </div>
            </div>
            <div className="placement-highlight-item">
              <Target size={16} style={{ color: '#C94A38', flexShrink: 0 }} />
              <div>
                <strong>Protection anti-hasard</strong>
                <span>
                  L’option « Je ne sais pas encore » évite de fausser votre score par des réponses au
                  hasard
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
            <button
              type="button"
              className="primary-btn"
              style={{ width: 'auto', padding: '13px 24px' }}
              onClick={() => void handleStartExam('adaptive')}
            >
              <Compass size={18} />
              <span>Lancer le test adaptatif ({TOTAL_ADAPTIVE_QUESTIONS} questions · A1 → C2)</span>
              <ArrowRight size={17} />
            </button>

            {latestResult && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setActiveResult(latestResult);
                  setReviewFilter(getDefaultReviewFilter(latestResult));
                  setStage('results');
                }}
              >
                <Award size={16} />
                <span>Voir mon dernier résultat ({latestResult.internalSubLevel})</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grille des 6 niveaux CECRL */}
      <section>
        <div className="section-header">
          <div>
            <h3 className="section-title">Banques de questions par niveau (A1 – C2)</h3>
            <p className="section-desc">
              Chaque niveau CECRL est divisé en 3 sous-niveaux (.1 / .2 / .3), chacun doté d’un
              module JSON dédié de 100 questions. Vous pouvez également évaluer un niveau
              spécifique.
            </p>
          </div>
        </div>

        <div className="placement-levels-grid">
          {MAIN_LEVEL_ORDER.map((lvl) => {
            const meta = MAIN_LEVEL_META[lvl];
            return (
              <article key={lvl} className="placement-level-card">
                <div className="placement-level-card-head">
                  <div
                    className="placement-level-badge"
                    style={{ backgroundColor: meta.accentColor }}
                  >
                    {meta.level}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0, fontSize: '16px', color: 'var(--brand-navy)' }}>
                      {meta.label}
                    </h4>
                    <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {meta.subtitle} · 300 questions (3 × 100)
                    </span>
                  </div>
                </div>

                <p className="topic-desc" style={{ margin: '10px 0 12px' }}>
                  {meta.summary}
                </p>

                <div className="sublevel-rows">
                  {meta.subLevels.map((subCode) => {
                    const sub = SUB_LEVEL_META[subCode];
                    return (
                      <div key={subCode} className="sublevel-row">
                        <span className="sublevel-code">{sub.code}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {sub.title}
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                            {sub.topics}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="secondary-btn"
                  style={{ width: '100%', marginTop: '14px', fontSize: '13px' }}
                  onClick={() => void handleStartExam('level', lvl)}
                >
                  <Target size={15} />
                  <span>
                    Tester le niveau {lvl} ({TOTAL_LEVEL_CHECK_QUESTIONS} questions)
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
