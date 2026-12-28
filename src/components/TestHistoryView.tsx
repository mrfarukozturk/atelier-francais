import { Award, Eye, Trash2 } from 'lucide-react';
import { MAIN_LEVEL_META, SUB_LEVEL_META } from '../data/placementBank';
import type { PlacementTestResult } from '../data/placementBank/engine';
import { TestResult } from '../types/quiz';
import { formatDuration } from '../utils/testEngine';

interface TestHistoryViewProps {
  history: TestResult[];
  placementHistory: PlacementTestResult[];
  onInspectResult: (result: TestResult) => void;
  onInspectPlacementResult: (result: PlacementTestResult) => void;
  onClearHistory: () => void;
}

export function TestHistoryView({
  history,
  placementHistory,
  onInspectResult,
  onInspectPlacementResult,
  onClearHistory,
}: TestHistoryViewProps) {
  const totalCount = history.length + placementHistory.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div className="section-header">
          <div>
            <h2 className="section-title">Historique des tests</h2>
            <p className="section-desc">
              Retrouvez vos tests de niveau CECRL et vos sessions thématiques pour revoir
              vos erreurs à tout moment.
            </p>
          </div>

          {totalCount > 0 && (
            <button type="button" className="secondary-btn" onClick={onClearHistory}>
              <Trash2 size={15} />
              <span>Effacer l’historique</span>
            </button>
          )}
        </div>

        {totalCount === 0 ? (
          <div className="empty-state-card">
            Aucun test terminé pour le moment. Lancez un test de niveau ou un quiz depuis
            l’espace d’étude pour enregistrer vos résultats ici.
          </div>
        ) : null}
      </div>

      {placementHistory.length > 0 && (
        <section>
          <h3
            style={{
              margin: '0 0 12px',
              fontSize: '16px',
              color: 'var(--brand-navy)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Award size={18} style={{ color: 'var(--brand-blue)' }} />
            <span>Tests de niveau CECRL ({placementHistory.length})</span>
          </h3>

          <div className="history-list">
            {placementHistory.map((item) => {
              const dateLabel = new Date(item.completedAt).toLocaleString('fr-FR', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              });
              const subMeta = SUB_LEVEL_META[item.internalSubLevel];
              const displayTitle =
                item.subLevelTitle ??
                `${item.mainLevel} (${item.internalSubLevel}) · ${
                  subMeta?.title ?? MAIN_LEVEL_META[item.mainLevel].label
                }`;

              return (
                <div key={item.id} className="history-card">
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span className="runner-topic-pill">{item.mainLevel}</span>
                      <strong style={{ fontSize: '16px', color: 'var(--brand-navy)' }}>
                        {displayTitle}
                      </strong>
                      <span className="cefr-badge">
                        {item.mode === 'adaptive'
                          ? 'Test adaptatif'
                          : `Évaluation ${item.targetLevel}`}
                      </span>
                      <span className="cefr-badge">{dateLabel}</span>
                    </div>
                    <div className="stats-row" style={{ marginTop: '8px' }}>
                      <span className="stat-chip correct">
                        {item.correctCount}{' '}
                        {item.correctCount <= 1 ? 'correcte' : 'correctes'}
                      </span>
                      <span className="stat-chip wrong">
                        {item.wrongCount} {item.wrongCount <= 1 ? 'erreur' : 'erreurs'}
                      </span>
                      <span className="stat-chip blank">
                        {item.skippedCount}{' '}
                        {item.skippedCount <= 1 ? 'incertain' : 'incertains'}
                      </span>
                      <span className="stat-chip blank">
                        Durée : {formatDuration(item.durationSeconds)}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontSize: '20px',
                          fontWeight: 800,
                          color: 'var(--brand-navy)',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {item.percentage} %
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {item.totalQuestions}{' '}
                        {item.totalQuestions <= 1 ? 'question' : 'questions'}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => onInspectPlacementResult(item)}
                    >
                      <Eye size={16} />
                      <span>Voir le rapport</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {history.length > 0 && (
        <section>
          <h3
            style={{
              margin: '0 0 12px',
              fontSize: '16px',
              color: 'var(--brand-navy)',
            }}
          >
            Prépositions &amp; Verbes ({history.length})
          </h3>

          <div className="history-list">
            {history.map((item) => {
              const pct =
                item.totalQuestions > 0
                  ? Math.round((item.correctCount / item.totalQuestions) * 100)
                  : 0;
              const dateLabel = new Date(item.completedAt).toLocaleString('fr-FR', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div key={item.id} className="history-card">
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <strong style={{ fontSize: '16px', color: 'var(--brand-navy)' }}>
                        {item.topicTitle}
                      </strong>
                      <span className="cefr-badge">{dateLabel}</span>
                    </div>
                    <div className="stats-row" style={{ marginTop: '8px' }}>
                      <span className="stat-chip correct">
                        {item.correctCount}{' '}
                        {item.correctCount <= 1 ? 'correcte' : 'correctes'}
                      </span>
                      <span className="stat-chip wrong">
                        {item.wrongCount} {item.wrongCount <= 1 ? 'erreur' : 'erreurs'}
                      </span>
                      <span className="stat-chip blank">{item.blankCount} sans réponse</span>
                      <span className="stat-chip blank">
                        Durée : {formatDuration(item.durationSeconds)}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontSize: '20px',
                          fontWeight: 800,
                          color: 'var(--brand-navy)',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {pct} %
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {item.totalQuestions}{' '}
                        {item.totalQuestions <= 1 ? 'question' : 'questions'}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => onInspectResult(item)}
                    >
                      <Eye size={16} />
                      <span>Voir les erreurs</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
