import { Volume2 } from 'lucide-react';
import { PreparedQuestion, UserAnswer } from '../../types/quiz';
import { QUESTION_TYPE_MAP } from '../../utils/questionTypes';
import { isFrenchSpeechSupported, speakFrench } from '../../utils/speech';
import { FillBlankQuestionView } from './FillBlankQuestion';
import { MatchingQuestionView } from './MatchingQuestion';
import { MultipleChoiceQuestionView } from './MultipleChoiceQuestion';
import { SentenceOrderQuestionView } from './SentenceOrderQuestion';
import { TrueFalseQuestionView } from './TrueFalseQuestion';

interface QuestionRendererProps {
  question: PreparedQuestion;
  answer: UserAnswer | undefined;
  onChange: (answer: UserAnswer) => void;
  enableKeyboardShortcuts?: boolean;
  autoFocusInput?: boolean;
}

function extractSpeakableFrench(question: PreparedQuestion): string | null {
  switch (question.type) {
    case 'multiple_choice':
    case 'true_false':
      return question.frenchPhrase ?? null;
    case 'fill_blank':
      return `${question.sentenceBefore} ${question.sentenceAfter}`.trim() || null;
    case 'sentence_order':
    case 'matching':
      return null;
  }
}

export function QuestionRenderer({
  question,
  answer,
  onChange,
  enableKeyboardShortcuts = true,
  autoFocusInput = false,
}: QuestionRendererProps) {
  const typeMeta = QUESTION_TYPE_MAP[question.type];
  const speakable = extractSpeakableFrench(question);
  const canSpeak = Boolean(speakable) && isFrenchSpeechSupported();

  return (
    <div className="question-card">
      <div className="question-card-header">
        <div className="question-badges">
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
          <span className="cefr-badge">{question.difficulty}</span>
          {question.verbInfinitive && (
            <span className="cefr-badge" style={{ background: '#eef4fc', color: '#1e3a5f' }}>
              Verbe : {question.verbInfinitive}
            </span>
          )}
        </div>

        {canSpeak && speakable && (
          <button
            type="button"
            className="audio-btn"
            onClick={() => speakFrench(speakable)}
            title="Écouter la prononciation en français"
          >
            <Volume2 size={15} />
            <span>Écouter (FR)</span>
          </button>
        )}
      </div>

      <h3 className="question-prompt">{question.prompt}</h3>

      {question.type === 'multiple_choice' && (
        <MultipleChoiceQuestionView
          question={question}
          answer={answer?.type === 'multiple_choice' ? answer : undefined}
          onChange={onChange}
          enableKeyboardShortcuts={enableKeyboardShortcuts}
        />
      )}

      {question.type === 'fill_blank' && (
        <FillBlankQuestionView
          question={question}
          answer={answer?.type === 'fill_blank' ? answer : undefined}
          onChange={onChange}
          autoFocusInput={autoFocusInput}
        />
      )}

      {question.type === 'true_false' && (
        <TrueFalseQuestionView
          question={question}
          answer={answer?.type === 'true_false' ? answer : undefined}
          onChange={onChange}
          enableKeyboardShortcuts={enableKeyboardShortcuts}
        />
      )}

      {question.type === 'sentence_order' && (
        <SentenceOrderQuestionView
          question={question}
          answer={answer?.type === 'sentence_order' ? answer : undefined}
          onChange={onChange}
        />
      )}

      {question.type === 'matching' && (
        <MatchingQuestionView
          question={question}
          answer={answer?.type === 'matching' ? answer : undefined}
          onChange={onChange}
        />
      )}
    </div>
  );
}
