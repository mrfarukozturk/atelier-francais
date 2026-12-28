import { useEffect, useRef } from 'react';
import { PreparedQuestion, UserAnswer } from '../../types/quiz';
import { FrenchAccentBar } from '../FrenchAccentBar';

type FBQuestion = Extract<PreparedQuestion, { type: 'fill_blank' }>;

interface FillBlankQuestionViewProps {
  question: FBQuestion;
  answer: Extract<UserAnswer, { type: 'fill_blank' }> | undefined;
  onChange: (answer: UserAnswer) => void;
  autoFocusInput?: boolean;
}

export function FillBlankQuestionView({
  question,
  answer,
  onChange,
  autoFocusInput = false,
}: FillBlankQuestionViewProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const currentText = answer?.text ?? '';

  useEffect(() => {
    if (!autoFocusInput) return;
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, [autoFocusInput, question.id]);

  function handleInsertAccent(char: string) {
    const input = inputRef.current;
    if (!input) {
      onChange({ type: 'fill_blank', text: currentText + char });
      return;
    }

    const start = input.selectionStart ?? currentText.length;
    const end = input.selectionEnd ?? currentText.length;
    const nextValue = currentText.slice(0, start) + char + currentText.slice(end);
    onChange({ type: 'fill_blank', text: nextValue });

    requestAnimationFrame(() => {
      input.focus();
      const nextCaret = start + char.length;
      input.setSelectionRange(nextCaret, nextCaret);
    });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="fill-sentence-box">
        <div>
          <span>{question.sentenceBefore}</span>
          <span className="fill-inline-slot">
            {currentText.trim() ? currentText : '_____'}
          </span>
          <span>{question.sentenceAfter}</span>
        </div>

        {question.cue && <span className="fill-cue-pill">Indice : {question.cue}</span>}
      </div>

      <input
        ref={inputRef}
        type="text"
        className="fill-input"
        placeholder="Saisissez votre réponse en français (Entrée pour passer à la suivante)..."
        value={currentText}
        onChange={(e) => onChange({ type: 'fill_blank', text: e.target.value })}
        autoComplete="off"
        spellCheck={false}
        aria-label="Réponse à saisir"
      />

      <FrenchAccentBar onInsertChar={handleInsertAccent} />
    </div>
  );
}
