import { useEffect } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { PreparedQuestion, UserAnswer } from '../../types/quiz';

type TFQuestion = Extract<PreparedQuestion, { type: 'true_false' }>;

interface TrueFalseQuestionViewProps {
  question: TFQuestion;
  answer: Extract<UserAnswer, { type: 'true_false' }> | undefined;
  onChange: (answer: UserAnswer) => void;
  enableKeyboardShortcuts?: boolean;
}

export function TrueFalseQuestionView({
  question,
  answer,
  onChange,
  enableKeyboardShortcuts = true,
}: TrueFalseQuestionViewProps) {
  useEffect(() => {
    if (!enableKeyboardShortcuts) return;

    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === '1') {
        onChange({ type: 'true_false', value: true });
      } else if (e.key === '2') {
        onChange({ type: 'true_false', value: false });
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableKeyboardShortcuts, onChange]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="tf-statement-box">{question.statement}</div>

      {question.frenchPhrase && (
        <div className="french-callout">{question.frenchPhrase}</div>
      )}

      <div className="tf-grid" role="radiogroup" aria-label="Vrai ou Faux">
        <button
          type="button"
          role="radio"
          aria-checked={answer?.value === true}
          className={`tf-btn ${answer?.value === true ? 'selected-true' : ''}`}
          onClick={() => onChange({ type: 'true_false', value: true })}
        >
          <CheckCircle2 size={20} />
          <span>Vrai</span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={answer?.value === false}
          className={`tf-btn ${answer?.value === false ? 'selected-false' : ''}`}
          onClick={() => onChange({ type: 'true_false', value: false })}
        >
          <XCircle size={20} />
          <span>Faux</span>
        </button>
      </div>
    </div>
  );
}
