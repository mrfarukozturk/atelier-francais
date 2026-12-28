import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCheck,
  Clock,
  CornerDownLeft,
  LogOut,
  SkipForward,
} from 'lucide-react';
import { PreparedQuestion, Topic, UserAnswer } from '../types/quiz';
import { formatDuration, isAnswerProvided } from '../utils/testEngine';
import { QuestionRenderer } from './questions/QuestionRenderer';

interface TestRunnerProps {
  topic: Topic;
  questions: PreparedQuestion[];
  isMistakeRetry?: boolean;
  onFinishTest: (answers: Record<string, UserAnswer>, durationSeconds: number) => void;
  onAbortTest: () => void;
}

export function TestRunner({
  topic,
  questions,
  isMistakeRetry = false,
  onFinishTest,
  onAbortTest,
}: TestRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [confirmSubmitWithBlanks, setConfirmSubmitWithBlanks] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const currentQuestion = questions[currentIndex];
  const answeredCount = questions.filter((q) => isAnswerProvided(answers[q.id])).length;
  const blankCount = questions.length - answeredCount;
  const progressPercent =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  function handleAnswerChange(answer: UserAnswer) {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: answer,
    }));
    setConfirmSubmitWithBlanks(false);
  }

  function handleClearCurrent() {
    if (!currentQuestion) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  }

  function handleRequestFinish() {
    if (blankCount > 0 && !confirmSubmitWithBlanks) {
      setConfirmSubmitWithBlanks(true);
      return;
    }
    onFinishTest(answers, elapsedSeconds);
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Enter') return;
      if (e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;

      const activeEl = document.activeElement as HTMLElement | null;
      const tagName = activeEl?.tagName ?? '';

      if (tagName === 'TEXTAREA') return;

      if (tagName === 'BUTTON' || tagName === 'A') {
        const isQuestionOptionButton = Boolean(
          activeEl?.closest(
            '.mc-options-list, .tf-grid, .word-bank, .sentence-tray, .matching-board, .accent-bar'
          )
        );
        if (!isQuestionOptionButton) {
          return;
        }
      }

      e.preventDefault();

      if (currentIndex < questions.length - 1) {
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
        setConfirmSubmitWithBlanks(false);
        if (tagName === 'BUTTON') {
          activeEl?.blur();
        }
      } else if (confirmSubmitWithBlanks) {
        onFinishTest(answers, elapsedSeconds);
      } else {
        handleRequestFinish();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!currentQuestion) {
    return null;
  }

  const isLast = currentIndex === questions.length - 1;
  const currentHasAnswer = isAnswerProvided(answers[currentQuestion.id]);

  return (
    <div className="runner-container">
      {/* Top Status Bar */}
      <div className="runner-topbar">
        <div className="runner-meta">
          <span className="runner-topic-pill">
            {topic.title}
            {isMistakeRetry ? ' · Révision des erreurs' : ''}
          </span>
          <span className="runner-progress-text">
            Question {currentIndex + 1} / {questions.length}
          </span>
          <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
            ({answeredCount} {answeredCount <= 1 ? 'répondue' : 'répondues'})
          </span>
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
              <span>Quitter le test</span>
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                className="secondary-btn"
                style={{ padding: '5px 10px', fontSize: '12.5px', color: 'var(--danger)' }}
                onClick={onAbortTest}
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

      {/* Progress Bar */}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Question Navigator Dots */}
      <div className="question-dots" aria-label="Numéros des questions">
        {questions.map((q, idx) => {
          const isAnswered = isAnswerProvided(answers[q.id]);
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              className={`question-dot ${isCurrent ? 'current' : ''} ${
                !isCurrent && isAnswered ? 'answered' : ''
              }`}
              onClick={() => {
                setCurrentIndex(idx);
                setConfirmSubmitWithBlanks(false);
              }}
              aria-label={`Question ${idx + 1}${isAnswered ? ' (répondue)' : ' (sans réponse)'}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Active Question */}
      <QuestionRenderer
        key={currentQuestion.id}
        question={currentQuestion}
        answer={answers[currentQuestion.id]}
        onChange={handleAnswerChange}
        autoFocusInput
      />

      {/* Submit Warning if blanks exist */}
      {confirmSubmitWithBlanks && (
        <div className="notice-banner warning" style={{ marginBottom: 0 }}>
          <div className="notice-banner-left">
            <span>
              <strong>{blankCount}</strong>{' '}
              {blankCount === 1 ? 'question est restée' : 'questions sont restées'} sans
              réponse. Elles apparaîtront dans le bilan final. Voulez-vous terminer le test ?
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="notice-link-btn"
              onClick={() => setConfirmSubmitWithBlanks(false)}
            >
              Revenir aux questions
            </button>
            <button
              type="button"
              className="primary-btn"
              style={{ width: 'auto', padding: '7px 14px', fontSize: '13px' }}
              onClick={() => onFinishTest(answers, elapsedSeconds)}
            >
              Oui, terminer le test
            </button>
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <div className="runner-footer">
        <button
          type="button"
          className="secondary-btn"
          disabled={currentIndex === 0}
          onClick={() => {
            setCurrentIndex((i) => Math.max(0, i - 1));
            setConfirmSubmitWithBlanks(false);
          }}
        >
          <ArrowLeft size={16} />
          <span>Précédent</span>
        </button>

        <div className="runner-footer-right">
          {currentHasAnswer && (
            <button type="button" className="ghost-btn" onClick={handleClearCurrent}>
              Effacer la réponse
            </button>
          )}

          {!isLast ? (
            <>
              {!currentHasAnswer && (
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                >
                  <SkipForward size={15} />
                  <span>Passer</span>
                </button>
              )}
              <button
                type="button"
                className="primary-btn"
                style={{ width: 'auto', padding: '11px 20px' }}
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              >
                <span>Question suivante</span>
                <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <button
              type="button"
              className="primary-btn"
              style={{ width: 'auto', padding: '11px 22px' }}
              onClick={handleRequestFinish}
            >
              <CheckCheck size={17} />
              <span>Terminer et voir mes erreurs</span>
            </button>
          )}

          {!isLast && answeredCount === questions.length && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => onFinishTest(answers, elapsedSeconds)}
            >
              <CheckCheck size={16} />
              <span>Terminer le test</span>
            </button>
          )}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '6px',
          fontSize: '12px',
          color: 'var(--text-muted)',
        }}
      >
        <CornerDownLeft size={13} />
        <span>
          {isLast
            ? 'Appuyez sur Entrée pour terminer le test'
            : 'Appuyez sur Entrée pour passer à la question suivante'}
        </span>
      </div>
    </div>
  );
}
