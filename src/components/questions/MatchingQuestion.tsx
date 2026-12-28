import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PreparedQuestion, UserAnswer } from '../../types/quiz';

type MTQuestion = Extract<PreparedQuestion, { type: 'matching' }>;

interface MatchingQuestionViewProps {
  question: MTQuestion;
  answer: Extract<UserAnswer, { type: 'matching' }> | undefined;
  onChange: (answer: UserAnswer) => void;
}

const PAIR_PALETTE = [
  { bg: '#EFF6FF', border: '#93C5FD', text: '#1E40AF' },
  { bg: '#ECFDF5', border: '#6EE7B7', text: '#065F46' },
  { bg: '#FEF3C7', border: '#FCD34D', text: '#92400E' },
  { bg: '#F5F3FF', border: '#C4B5FD', text: '#5B21B6' },
  { bg: '#FDF2F8', border: '#F9A8D4', text: '#9D174D' },
  { bg: '#ECFEFF', border: '#67E8F9', text: '#155E75' },
];

export function MatchingQuestionView({
  question,
  answer,
  onChange,
}: MatchingQuestionViewProps) {
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);
  const connections = answer?.connections ?? {};

  const leftIndexMap = new Map(question.leftItems.map((item, idx) => [item.id, idx]));

  const reverseConnections: Record<string, string> = {};
  for (const [leftId, rightId] of Object.entries(connections)) {
    reverseConnections[rightId] = leftId;
  }

  function handleLeftClick(leftId: string) {
    if (activeLeftId === leftId) {
      setActiveLeftId(null);
      return;
    }
    setActiveLeftId(leftId);
  }

  function handleRightClick(rightId: string) {
    if (!activeLeftId) {
      const linkedLeftId = reverseConnections[rightId];
      if (linkedLeftId) {
        const next = { ...connections };
        delete next[linkedLeftId];
        onChange({ type: 'matching', connections: next });
      }
      return;
    }

    const next = { ...connections };
    const previousLeft = reverseConnections[rightId];
    if (previousLeft) {
      delete next[previousLeft];
    }

    next[activeLeftId] = rightId;
    onChange({ type: 'matching', connections: next });
    setActiveLeftId(null);
  }

  function handleReset() {
    setActiveLeftId(null);
    onChange({ type: 'matching', connections: {} });
  }

  const pairedCount = Object.keys(connections).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="matching-helper">
        <span>
          {activeLeftId
            ? 'Cliquez maintenant sur l’équivalent correspondant à droite.'
            : 'Sélectionnez d’abord un élément à gauche, puis son équivalent à droite.'}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 700, color: 'var(--brand-navy)' }}>
            {pairedCount} / {question.leftItems.length} associés
          </span>
          {pairedCount > 0 && (
            <button type="button" className="ghost-btn" onClick={handleReset}>
              <RotateCcw size={14} />
              <span>Réinitialiser</span>
            </button>
          )}
        </div>
      </div>

      <div className="matching-board">
        <div className="matching-col">
          <div className="matching-col-title">Tournure / Français</div>
          {question.leftItems.map((item, idx) => {
            const isSelected = activeLeftId === item.id;
            const isPaired = Boolean(connections[item.id]);
            const palette = PAIR_PALETTE[idx % PAIR_PALETTE.length];

            return (
              <button
                key={item.id}
                type="button"
                className={`match-item ${isSelected ? 'active-source' : ''}`}
                style={
                  isPaired && !isSelected
                    ? {
                        backgroundColor: palette.bg,
                        borderColor: palette.border,
                      }
                    : undefined
                }
                onClick={() => handleLeftClick(item.id)}
              >
                <span>{item.text}</span>
                <span
                  className="match-pair-tag"
                  style={{
                    backgroundColor: isPaired ? palette.text : 'var(--bg-subtle)',
                    color: isPaired ? '#ffffff' : 'var(--text-secondary)',
                  }}
                >
                  #{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        <div className="matching-col">
          <div className="matching-col-title">Correspondance</div>
          {question.shuffledRightItems.map((item) => {
            const linkedLeftId = reverseConnections[item.id];
            const linkedIndex = linkedLeftId ? leftIndexMap.get(linkedLeftId) : undefined;
            const palette =
              linkedIndex !== undefined
                ? PAIR_PALETTE[linkedIndex % PAIR_PALETTE.length]
                : undefined;

            return (
              <button
                key={item.id}
                type="button"
                className="match-item"
                style={
                  palette
                    ? {
                        backgroundColor: palette.bg,
                        borderColor: palette.border,
                      }
                    : undefined
                }
                onClick={() => handleRightClick(item.id)}
              >
                <span>{item.text}</span>
                {linkedIndex !== undefined && palette ? (
                  <span
                    className="match-pair-tag"
                    style={{ backgroundColor: palette.text, color: '#ffffff' }}
                  >
                    #{linkedIndex + 1}
                  </span>
                ) : (
                  <span
                    className="match-pair-tag"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                  >
                    —
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
