import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Info,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { EvaluatedQuestion, TestResult } from '../types/quiz';
import { QUESTION_TYPE_MAP } from '../utils/questionTypes';
import { formatDuration } from '../utils/testEngine';

type ReviewFilter = 'wrong' | 'blank' | 'correct' | 'all';

interface TestResultsProps {
  result: TestResult;
  onRetryMistakes?: (missedItems: EvaluatedQuestion[]) => void;
  onNewTestSameTopic: () => void;
  onBackToSetup: () => void;
  canStartNewTest?: boolean;
}

export function TestResults({
  result,
  onRetryMistakes,
  onNewTestSameTopic,
  onBackToSetup,
  canStartNewTest = true,
}: TestResultsProps) {
  const initialFilter: ReviewFilter =
    result.wrongCount > 0 ? 'wrong' : result.blankCount > 0 ? 'blank' : 'all';

  const [filter, setFilter] = useState<ReviewFilter>(initialFilter);

  const accuracy =
    result.totalQuestions > 0
      ? Math.round((result.correctCount / result.totalQuestions) * 100)
      : 0;

  const missedItems = useMemo(
    () => result.items.filter((item) => item.outcome === 'wrong' || item.outcome === 'blank'),
    [result.items]
  );

  const filteredItems = useMemo(() => {
    if (filter === 'all') return result.items;
    return result.items.filter((item) => item.outcome === filter);
  }, [filter, result.items]);

  const isPerfect = result.wrongCount === 0 && result.blankCount === 0;
  const issueCount = result.wrongCount + result.blankCount;

  return (
    <div className="results-container">
      {/* Scorecard Hero */}
      <div className="score-hero">
        <div className="score-hero-left">
          <div className={`score-circle ${isPerfect ? 'perfect' : ''}`}>
            <span className="score-percent">{accuracy} %</span>
            <span className="score-caption">Réussite</span>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="runner-topic-pill">{result.topicTitle}</span>
              <span className="runner-timer">
                <Clock size={14} />
                <span>{formatDuration(result.durationSeconds)}</span>
              </span>
            </div>

            <h2 className="section-title" style={{ marginTop: '8px' }}>
              {isPerfect
                ? 'Bravo ! Toutes vos réponses sont correctes.'
                : `${issueCount} ${issueCount === 1 ? 'question à revoir' : 'questions à revoir'}`}
            </h2>
            <p className="section-desc">
              {isPerfect
                ? 'Aucune erreur sur ce test. Vous pouvez consulter le détail de toutes vos réponses ci-dessous.'
                : 'Consultez vos erreurs ci-dessous, comparez avec la bonne réponse et lisez les explications.'}
            </p>

            <div className="stats-row">
              <span className="stat-chip correct">
                <CheckCircle2 size={15} />
                <span>
                  {result.correctCount} {result.correctCount <= 1 ? 'correcte' : 'correctes'}
                </span>
              </span>
              <span className="stat-chip wrong">
                <XCircle size={15} />
                <span>
                  {result.wrongCount} {result.wrongCount <= 1 ? 'erreur' : 'erreurs'}
                </span>
              </span>
              <span className="stat-chip blank">
                <span>{result.blankCount} sans réponse</span>
              </span>
            </div>
          </div>
        </div>

        <div className="score-actions">
          {missedItems.length > 0 && onRetryMistakes && (
            <button
              type="button"
              className="primary-btn"
              style={{ width: 'auto', padding: '11px 16px', fontSize: '14px' }}
              onClick={() => onRetryMistakes(missedItems)}
            >
              <RotateCcw size={16} />
              <span>Revoir mes erreurs ({missedItems.length})</span>
            </button>
          )}

          {canStartNewTest && (
            <button type="button" className="secondary-btn" onClick={onNewTestSameTopic}>
              <RefreshCw size={16} />
              <span>Nouveau test sur ce thème</span>
            </button>
          )}

          <button type="button" className="secondary-btn" onClick={onBackToSetup}>
            <ArrowLeft size={16} />
            <span>Retour aux thèmes</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="review-tabs" role="tablist" aria-label="Filtre des résultats">
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'wrong'}
          className={`review-tab-btn ${filter === 'wrong' ? 'active' : ''}`}
          onClick={() => setFilter('wrong')}
        >
          Mes erreurs ({result.wrongCount})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'blank'}
          className={`review-tab-btn ${filter === 'blank' ? 'active' : ''}`}
          onClick={() => setFilter('blank')}
        >
          Sans réponse ({result.blankCount})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'correct'}
          className={`review-tab-btn ${filter === 'correct' ? 'active' : ''}`}
          onClick={() => setFilter('correct')}
        >
          Correctes ({result.correctCount})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'all'}
          className={`review-tab-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Toutes ({result.totalQuestions})
        </button>
      </div>

      {/* Review List */}
      {filteredItems.length === 0 ? (
        <div className="empty-state-card">
          <Sparkles size={24} style={{ color: 'var(--brand-blue)', marginBottom: '8px' }} />
          <p style={{ margin: 0, fontWeight: 600 }}>
            {filter === 'wrong'
              ? 'Parfait ! Vous n’avez commis aucune erreur sur ce test.'
              : filter === 'blank'
                ? 'Aucune question n’a été laissée sans réponse.'
                : 'Aucune question à afficher dans cette catégorie.'}
          </p>
        </div>
      ) : (
        <div className="review-list">
          {filteredItems.map((item) => {
            const originalNumber = result.items.indexOf(item) + 1;
            const typeMeta = QUESTION_TYPE_MAP[item.question.type];

            return (
              <article
                key={item.question.id}
                className={`review-card outcome-${item.outcome}`}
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
                      Question #{originalNumber}
                    </span>
                    <span
                      className="qtype-badge"
                      style={{
                        color: typeMeta.badgeColor,
                        backgroundColor: typeMeta.badgeBg,
                        borderColor: typeMeta.badgeBorder,
                      }}
                    >
                      {typeMeta.label}
                    </span>
                    <span className="cefr-badge">{item.question.difficulty}</span>
                    {item.question.verbInfinitive && (
                      <span
                        className="cefr-badge"
                        style={{ background: '#eef4fc', color: '#1e3a5f' }}
                      >
                        Verbe : {item.question.verbInfinitive}
                      </span>
                    )}
                    {item.question.situationLabel && (
                      <span className="cefr-badge">{item.question.situationLabel}</span>
                    )}
                  </div>

                  <span className={`outcome-badge ${item.outcome}`}>
                    {item.outcome === 'correct' && (
                      <>
                        <CheckCircle2 size={14} />
                        <span>Correct</span>
                      </>
                    )}
                    {item.outcome === 'wrong' && (
                      <>
                        <XCircle size={14} />
                        <span>Erreur</span>
                      </>
                    )}
                    {item.outcome === 'blank' && <span>Sans réponse</span>}
                  </span>
                </div>

                <div>
                  <h4 style={{ margin: 0, fontSize: '16px', color: 'var(--text-primary)' }}>
                    {item.question.prompt}
                  </h4>

                  {item.question.type === 'fill_blank' && (
                    <p
                      style={{
                        margin: '8px 0 0',
                        fontSize: '14.5px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item.question.sentenceBefore}{' '}
                      <strong style={{ color: 'var(--brand-navy)' }}>[ ___ ]</strong>{' '}
                      {item.question.sentenceAfter}
                    </p>
                  )}

                  {item.question.type === 'true_false' && (
                    <p
                      style={{
                        margin: '8px 0 0',
                        fontSize: '14.5px',
                        color: 'var(--text-secondary)',
                        fontStyle: 'italic',
                      }}
                    >
                      « {item.question.statement} »
                    </p>
                  )}
                </div>

                {item.question.type === 'matching' && item.matchingBreakdown ? (
                  <div className="matching-review-table">
                    {item.matchingBreakdown.map((row) => (
                      <div
                        key={row.pairId}
                        className={`matching-review-row ${row.isCorrect ? 'good' : 'bad'}`}
                      >
                        <div>
                          <strong>{row.left}</strong>
                        </div>
                        <div>
                          Votre choix :{' '}
                          <strong>{row.chosenRight ?? 'Non associé'}</strong>
                        </div>
                        <div>
                          Attendu : <strong>{row.expectedRight}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="answer-compare-grid">
                    <div
                      className={`answer-box ${
                        item.outcome === 'correct'
                          ? 'correct-box'
                          : item.outcome === 'blank'
                            ? 'user-blank'
                            : 'user-wrong'
                      }`}
                    >
                      <span className="answer-box-label">Votre réponse</span>
                      <strong>{item.userSummary}</strong>
                    </div>

                    <div className="answer-box correct-box">
                      <span className="answer-box-label">Bonne réponse</span>
                      <strong>{item.correctSummary}</strong>
                    </div>
                  </div>
                )}

                <div className="explanation-box">
                  <Info
                    size={16}
                    style={{ flexShrink: 0, marginTop: '2px', color: 'var(--brand-blue)' }}
                  />
                  <span>{item.question.explanation}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
