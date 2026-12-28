import { Eye, Trash2 } from 'lucide-react';
import { TestResult } from '../types/quiz';
import { formatDuration } from '../utils/testEngine';

interface TestHistoryViewProps {
  history: TestResult[];
  onInspectResult: (result: TestResult) => void;
  onClearHistory: () => void;
}

export function TestHistoryView({
  history,
  onInspectResult,
  onClearHistory,
}: TestHistoryViewProps) {
  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Historique des tests</h2>
          <p className="section-desc">
            Retrouvez vos sessions terminées pour revoir vos erreurs à tout moment.
          </p>
        </div>

        {history.length > 0 && (
          <button type="button" className="secondary-btn" onClick={onClearHistory}>
            <Trash2 size={15} />
            <span>Effacer l’historique</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-state-card">
          Aucun test terminé pour le moment. Lancez un test depuis l’espace d’étude pour enregistrer
          vos résultats ici.
        </div>
      ) : (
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '16px', color: 'var(--brand-navy)' }}>
                      {item.topicTitle}
                    </strong>
                    <span className="cefr-badge">{dateLabel}</span>
                  </div>
                  <div className="stats-row" style={{ marginTop: '8px' }}>
                    <span className="stat-chip correct">
                      {item.correctCount} {item.correctCount <= 1 ? 'correcte' : 'correctes'}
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
                      {item.totalQuestions} {item.totalQuestions <= 1 ? 'question' : 'questions'}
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
      )}
    </div>
  );
}
