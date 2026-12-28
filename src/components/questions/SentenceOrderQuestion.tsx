import { RotateCcw, Undo2 } from 'lucide-react';
import { PreparedQuestion, UserAnswer } from '../../types/quiz';

type SOQuestion = Extract<PreparedQuestion, { type: 'sentence_order' }>;

interface SentenceOrderQuestionViewProps {
  question: SOQuestion;
  answer: Extract<UserAnswer, { type: 'sentence_order' }> | undefined;
  onChange: (answer: UserAnswer) => void;
}

export function SentenceOrderQuestionView({
  question,
  answer,
  onChange,
}: SentenceOrderQuestionViewProps) {
  const selectedIndices = answer?.selectedIndices ?? [];
  const usedSet = new Set(selectedIndices);

  function addToken(tokenIndex: number) {
    if (usedSet.has(tokenIndex)) return;
    onChange({
      type: 'sentence_order',
      selectedIndices: [...selectedIndices, tokenIndex],
    });
  }

  function removeAtTrayPosition(trayPos: number) {
    const next = selectedIndices.filter((_, idx) => idx !== trayPos);
    onChange({
      type: 'sentence_order',
      selectedIndices: next,
    });
  }

  function handleUndo() {
    if (selectedIndices.length === 0) return;
    onChange({
      type: 'sentence_order',
      selectedIndices: selectedIndices.slice(0, -1),
    });
  }

  function handleClear() {
    onChange({
      type: 'sentence_order',
      selectedIndices: [],
    });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {question.translationCue && (
        <div className="french-callout">{question.translationCue}</div>
      )}

      <div
        className={`sentence-tray ${selectedIndices.length > 0 ? 'has-items' : ''}`}
        aria-label="Zone de construction de phrase"
      >
        {selectedIndices.length === 0 ? (
          <span className="tray-placeholder">
            Cliquez sur les étiquettes ci-dessous dans l’ordre pour composer la phrase...
          </span>
        ) : (
          selectedIndices.map((tokenIdx, trayPos) => (
            <button
              key={`${tokenIdx}-${trayPos}`}
              type="button"
              className="word-chip in-tray"
              onClick={() => removeAtTrayPosition(trayPos)}
              title="Cliquer pour retirer de la phrase"
            >
              {question.shuffledTokens[tokenIdx]}
            </button>
          ))
        )}
      </div>

      <div className="tray-actions">
        <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
          Sélectionnés : {selectedIndices.length} / {question.shuffledTokens.length} mots
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className="ghost-btn"
            disabled={selectedIndices.length === 0}
            onClick={handleUndo}
          >
            <Undo2 size={14} />
            <span>Annuler</span>
          </button>
          <button
            type="button"
            className="ghost-btn"
            disabled={selectedIndices.length === 0}
            onClick={handleClear}
          >
            <RotateCcw size={14} />
            <span>Effacer</span>
          </button>
        </div>
      </div>

      <div className="word-bank" role="group" aria-label="Banque de mots">
        {question.shuffledTokens.map((token, idx) => {
          const isUsed = usedSet.has(idx);
          return (
            <button
              key={`${token}-${idx}`}
              type="button"
              disabled={isUsed}
              className={`word-chip ${isUsed ? 'used' : ''}`}
              onClick={() => addToken(idx)}
            >
              {token}
            </button>
          );
        })}
      </div>
    </div>
  );
}
