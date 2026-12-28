import { useEffect } from 'react';
import { PreparedQuestion, UserAnswer } from '../../types/quiz';

type MCQuestion = Extract<PreparedQuestion, { type: 'multiple_choice' }>;

interface MultipleChoiceQuestionViewProps {
  question: MCQuestion;
  answer: Extract<UserAnswer, { type: 'multiple_choice' }> | undefined;
  onChange: (answer: UserAnswer) => void;
  enableKeyboardShortcuts?: boolean;
}

export function MultipleChoiceQuestionView({
  question,
  answer,
  onChange,
  enableKeyboardShortcuts = true,
}: MultipleChoiceQuestionViewProps) {
  useEffect(() => {
    if (!enableKeyboardShortcuts) return;

    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const num = Number(e.key);
      if (num >= 1 && num <= question.displayOptions.length) {
        const chosen = question.displayOptions[num - 1];
        if (chosen) {
          onChange({ type: 'multiple_choice', selectedOptionId: chosen.id });
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableKeyboardShortcuts, onChange, question.displayOptions]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {question.frenchPhrase && (
        <div className="french-callout">{question.frenchPhrase}</div>
      )}

      <div className="mc-options-list" role="radiogroup" aria-label="Propositions">
        {question.displayOptions.map((option, index) => {
          const isSelected = answer?.selectedOptionId === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`mc-option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() =>
                onChange({ type: 'multiple_choice', selectedOptionId: option.id })
              }
            >
              <span className="mc-key">{index + 1}</span>
              <span>
                <span className="mc-option-text">{option.text}</span>
                {option.subtext && (
                  <span className="mc-option-subtext">{option.subtext}</span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
