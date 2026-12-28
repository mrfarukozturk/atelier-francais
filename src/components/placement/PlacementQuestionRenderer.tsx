import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, HelpCircle, RotateCcw, Undo2, Volume2 } from 'lucide-react';
import type {
  BankQuestion,
  PlacementQuestionType,
  PlacementSkill,
} from '../../data/placementBank/types';
import type { PlacementUserAnswer } from '../../data/placementBank/engine';
import { isFrenchSpeechSupported, speakFrench } from '../../utils/speech';
import { FrenchAccentBar } from '../FrenchAccentBar';

interface PlacementQuestionRendererProps {
  question: BankQuestion;
  answer: PlacementUserAnswer | undefined;
  onChange: (answer: PlacementUserAnswer) => void;
  hideSubLevelBadge?: boolean;
}

export const PLACEMENT_FORMAT_META: Record<
  PlacementQuestionType,
  {
    label: string;
    badgeColor: string;
    badgeBg: string;
    badgeBorder: string;
  }
> = {
  multiple_choice: {
    label: 'Choix multiple',
    badgeColor: '#1E40AF',
    badgeBg: '#EFF6FF',
    badgeBorder: '#BFDBFE',
  },
  fill_blank: {
    label: 'Texte à trous',
    badgeColor: '#7C2D12',
    badgeBg: '#FFF7ED',
    badgeBorder: '#FED7AA',
  },
  word_order: {
    label: 'Ordre des mots',
    badgeColor: '#5B21B6',
    badgeBg: '#F5F3FF',
    badgeBorder: '#DDD6FE',
  },
  matching: {
    label: 'Association',
    badgeColor: '#9D174D',
    badgeBg: '#FDF2F8',
    badgeBorder: '#FBCFE8',
  },
  error_spot: {
    label: 'Repérage d’erreur',
    badgeColor: '#B91C1C',
    badgeBg: '#FEF2F2',
    badgeBorder: '#FECACA',
  },
  dialogue_reading: {
    label: 'Dialogue & Lecture',
    badgeColor: '#065F46',
    badgeBg: '#ECFDF5',
    badgeBorder: '#A7F3D0',
  },
};

const SKILL_BADGE_LABELS: Record<PlacementSkill, string> = {
  grammar: 'Grammaire',
  vocabulary: 'Vocabulaire',
  syntax: 'Syntaxe',
  reading: 'Compréhension',
  pragmatics: 'Pragmatique',
};

const PAIR_PALETTE = [
  { bg: '#EFF6FF', border: '#93C5FD', text: '#1E40AF' },
  { bg: '#ECFDF5', border: '#6EE7B7', text: '#065F46' },
  { bg: '#FEF3C7', border: '#FCD34D', text: '#92400E' },
  { bg: '#F5F3FF', border: '#C4B5FD', text: '#5B21B6' },
];

export const PlacementQuestionRenderer: React.FC<PlacementQuestionRendererProps> = ({
  question,
  answer,
  onChange,
  hideSubLevelBadge = true,
}) => {
  const formatMeta = PLACEMENT_FORMAT_META[question.type];
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeLeft, setActiveLeft] = useState<string | null>(null);

  useEffect(() => {
    setActiveLeft(null);
    if (question.type === 'fill_blank') {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [question.id, question.type]);

  // Mélange déterministe pour la colonne de droite des questions d'association
  const shuffledRightItems = useMemo(() => {
    if (question.type !== 'matching') return [];
    const items = question.pairs.map((p) => p.right);
    if (items.length <= 1) return items;
    const originalSig = items.join('||');
    let seed = question.id
      .split('')
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    for (let i = items.length - 1; i > 0; i -= 1) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = seed % (i + 1);
      [items[i], items[j]] = [items[j], items[i]];
    }
    if (items.join('||') === originalSig) {
      return [...items.slice(1), items[0]];
    }
    return items;
  }, [question]);

  // Raccourcis clavier 1-4 pour choix multiple, dialogue/lecture et repérage d'erreur
  useEffect(() => {
    if (
      question.type !== 'multiple_choice' &&
      question.type !== 'dialogue_reading' &&
      question.type !== 'error_spot'
    ) {
      return;
    }

    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const num = Number(e.key);
      if (question.type === 'error_spot') {
        if (num >= 1 && num <= question.segments.length) {
          onChange({ type: 'error_spot', selectedIndex: num - 1 });
        }
      } else if (
        question.type === 'multiple_choice' ||
        question.type === 'dialogue_reading'
      ) {
        if (num >= 1 && num <= question.options.length) {
          onChange({ type: question.type, selectedIndex: num - 1 });
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onChange, question]);

  const speakableContext =
    question.type === 'dialogue_reading' && question.context
      ? question.context.replace(/^[AB]\s*:\s*/gm, '')
      : null;

  const canSpeak = Boolean(speakableContext) && isFrenchSpeechSupported();

  return (
    <div className="question-card">
      <div className="question-card-header">
        <div className="question-badges">
          <span
            className="qtype-badge"
            style={{
              color: formatMeta.badgeColor,
              backgroundColor: formatMeta.badgeBg,
              borderColor: formatMeta.badgeBorder,
            }}
          >
            {formatMeta.label}
          </span>
          <span className="cefr-badge">{SKILL_BADGE_LABELS[question.skill]}</span>
          {!hideSubLevelBadge && (
            <span className="cefr-badge" style={{ background: '#eef4fc', color: '#1e3a5f' }}>
              {question.subLevel}
            </span>
          )}
        </div>

        {canSpeak && speakableContext && (
          <button
            type="button"
            className="audio-btn"
            onClick={() => speakFrench(speakableContext)}
            title="Écouter le passage en français"
          >
            <Volume2 size={15} />
            <span>Écouter (FR)</span>
          </button>
        )}
      </div>

      {question.context && (
        <div
          className="french-callout"
          style={{ whiteSpace: 'pre-line', lineHeight: 1.65 }}
        >
          {question.context}
        </div>
      )}

      <h3 className="question-prompt">{question.prompt}</h3>

      {(question.type === 'multiple_choice' || question.type === 'dialogue_reading') && (
        <MultipleChoiceOrReadingView
          question={question}
          answer={answer}
          onChange={onChange}
        />
      )}

      {question.type === 'fill_blank' && (
        <FillBlankView
          question={question}
          answer={answer}
          onChange={onChange}
          inputRef={inputRef}
        />
      )}

      {question.type === 'word_order' && (
        <WordOrderView question={question} answer={answer} onChange={onChange} />
      )}

      {question.type === 'matching' && (
        <MatchingView
          question={question}
          answer={answer}
          onChange={onChange}
          activeLeft={activeLeft}
          setActiveLeft={setActiveLeft}
          shuffledRightItems={shuffledRightItems}
        />
      )}

      {question.type === 'error_spot' && (
        <ErrorSpotView question={question} answer={answer} onChange={onChange} />
      )}
    </div>
  );
};

function MultipleChoiceOrReadingView({
  question,
  answer,
  onChange,
}: {
  question: Extract<
    BankQuestion,
    { type: 'multiple_choice' | 'dialogue_reading' }
  >;
  answer: PlacementUserAnswer | undefined;
  onChange: (answer: PlacementUserAnswer) => void;
}) {
  const selected =
    answer &&
    (answer.type === 'multiple_choice' || answer.type === 'dialogue_reading')
      ? answer.selectedIndex
      : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div className="mc-options-list" role="radiogroup" aria-label="Propositions">
        {question.options.map((option, idx) => {
          const isSelected = selected === idx;
          const letter = String.fromCharCode(65 + idx);
          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`mc-option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onChange({ type: question.type, selectedIndex: idx })}
            >
              <span className="mc-key">{letter}</span>
              <span className="mc-option-text">{option}</span>
            </button>
          );
        })}
      </div>

      <PlacementSkipButton
        isSelected={selected === -1}
        onClick={() => onChange({ type: question.type, selectedIndex: -1 })}
      />
    </div>
  );
}

function FillBlankView({
  question,
  answer,
  onChange,
  inputRef,
}: {
  question: Extract<BankQuestion, { type: 'fill_blank' }>;
  answer: PlacementUserAnswer | undefined;
  onChange: (answer: PlacementUserAnswer) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const currentText = answer?.type === 'fill_blank' ? answer.text : '';
  const isSkipped = answer?.type === 'fill_blank' ? Boolean(answer.skipped) : false;

  function handleInsertAccent(char: string) {
    const input = inputRef.current;
    if (!input) {
      onChange({ type: 'fill_blank', text: currentText + char, skipped: false });
      return;
    }

    const start = input.selectionStart ?? currentText.length;
    const end = input.selectionEnd ?? currentText.length;
    const nextValue = currentText.slice(0, start) + char + currentText.slice(end);
    onChange({ type: 'fill_blank', text: nextValue, skipped: false });

    requestAnimationFrame(() => {
      input.focus();
      const nextCaret = start + char.length;
      input.setSelectionRange(nextCaret, nextCaret);
    });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {question.wordBank && question.wordBank.length > 0 && (
        <div className="word-bank" aria-label="Suggestions">
          {question.wordBank.map((word) => (
            <button
              key={word}
              type="button"
              className="word-chip"
              onClick={() =>
                onChange({ type: 'fill_blank', text: word, skipped: false })
              }
            >
              {word}
            </button>
          ))}
        </div>
      )}

      <div>
        <label
          htmlFor={`placement-fb-${question.id}`}
          style={{
            display: 'block',
            fontSize: '12.5px',
            fontWeight: 700,
            color: 'var(--text-muted)',
            marginBottom: '6px',
          }}
        >
          Saisissez le mot ou la tournure manquante (utilisez le clavier d’accents
          ci-dessous si besoin)
        </label>
        <input
          id={`placement-fb-${question.id}`}
          ref={inputRef}
          type="text"
          className="fill-input"
          value={isSkipped ? '' : currentText}
          onChange={(e) =>
            onChange({ type: 'fill_blank', text: e.target.value, skipped: false })
          }
          placeholder="Saisissez votre réponse en français..."
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      <FrenchAccentBar onInsertChar={handleInsertAccent} />

      <PlacementSkipButton
        isSelected={isSkipped}
        onClick={() => onChange({ type: 'fill_blank', text: '', skipped: true })}
      />
    </div>
  );
}

function WordOrderView({
  question,
  answer,
  onChange,
}: {
  question: Extract<BankQuestion, { type: 'word_order' }>;
  answer: PlacementUserAnswer | undefined;
  onChange: (answer: PlacementUserAnswer) => void;
}) {
  const currentOrder = answer?.type === 'word_order' ? answer.order : [];
  const isSkipped = answer?.type === 'word_order' ? Boolean(answer.skipped) : false;

  const remainingTokens: { token: string; origIdx: number }[] = [];
  const usedCounts: Record<string, number> = {};
  for (const w of currentOrder) {
    usedCounts[w] = (usedCounts[w] || 0) + 1;
  }
  const tempCounts = { ...usedCounts };
  question.tokens.forEach((tok, idx) => {
    if (tempCounts[tok] && tempCounts[tok] > 0) {
      tempCounts[tok] -= 1;
    } else {
      remainingTokens.push({ token: tok, origIdx: idx });
    }
  });

  const addToken = (tok: string) => {
    onChange({
      type: 'word_order',
      order: [...currentOrder, tok],
      skipped: false,
    });
  };

  const removeTokenAt = (orderIdx: number) => {
    const next = currentOrder.filter((_, idx) => idx !== orderIdx);
    onChange({ type: 'word_order', order: next, skipped: false });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        className={`sentence-tray ${currentOrder.length > 0 ? 'has-items' : ''}`}
        aria-label="Zone de construction de phrase"
      >
        {currentOrder.length === 0 ? (
          <span className="tray-placeholder">
            Cliquez sur les étiquettes ci-dessous dans l’ordre pour composer la phrase...
          </span>
        ) : (
          currentOrder.map((tok, i) => (
            <button
              key={`${tok}-${i}`}
              type="button"
              className="word-chip in-tray"
              onClick={() => removeTokenAt(i)}
              title="Cliquer pour retirer ce mot"
            >
              {tok}
            </button>
          ))
        )}
      </div>

      <div className="tray-actions">
        <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
          Sélectionnés : {currentOrder.length} / {question.tokens.length}
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className="ghost-btn"
            disabled={currentOrder.length === 0}
            onClick={() =>
              onChange({
                type: 'word_order',
                order: currentOrder.slice(0, -1),
                skipped: false,
              })
            }
          >
            <Undo2 size={14} />
            <span>Annuler</span>
          </button>
          <button
            type="button"
            className="ghost-btn"
            disabled={currentOrder.length === 0}
            onClick={() => onChange({ type: 'word_order', order: [], skipped: false })}
          >
            <RotateCcw size={14} />
            <span>Effacer</span>
          </button>
        </div>
      </div>

      <div className="word-bank" role="group" aria-label="Banque de mots">
        {remainingTokens.map(({ token, origIdx }) => (
          <button
            key={`${token}-${origIdx}`}
            type="button"
            className="word-chip"
            onClick={() => addToken(token)}
          >
            {token}
          </button>
        ))}
      </div>

      <PlacementSkipButton
        isSelected={isSkipped}
        onClick={() => onChange({ type: 'word_order', order: [], skipped: true })}
      />
    </div>
  );
}

function MatchingView({
  question,
  answer,
  onChange,
  activeLeft,
  setActiveLeft,
  shuffledRightItems,
}: {
  question: Extract<BankQuestion, { type: 'matching' }>;
  answer: PlacementUserAnswer | undefined;
  onChange: (answer: PlacementUserAnswer) => void;
  activeLeft: string | null;
  setActiveLeft: React.Dispatch<React.SetStateAction<string | null>>;
  shuffledRightItems: string[];
}) {
  const currentPairs = answer?.type === 'matching' ? answer.pairs : {};
  const isSkipped = answer?.type === 'matching' ? Boolean(answer.skipped) : false;

  const handleLeftClick = (left: string) => {
    setActiveLeft((prev) => (prev === left ? null : left));
  };

  const handleRightClick = (right: string) => {
    if (!activeLeft) {
      const matchedLeft = Object.keys(currentPairs).find(
        (k) => currentPairs[k] === right
      );
      if (matchedLeft) {
        const next = { ...currentPairs };
        delete next[matchedLeft];
        onChange({ type: 'matching', pairs: next, skipped: false });
      }
      return;
    }

    const nextPairs = { ...currentPairs };
    for (const k of Object.keys(nextPairs)) {
      if (nextPairs[k] === right) delete nextPairs[k];
    }
    nextPairs[activeLeft] = right;
    setActiveLeft(null);
    onChange({ type: 'matching', pairs: nextPairs, skipped: false });
  };

  const getLeftIdx = (left: string) =>
    question.pairs.findIndex((p) => p.left === left);

  const pairedCount = Object.keys(currentPairs).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="matching-helper">
        <span>
          {activeLeft
            ? 'Cliquez maintenant sur l’équivalent correspondant à droite.'
            : 'Sélectionnez d’abord un élément à gauche, puis son équivalent à droite.'}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: 700, color: 'var(--brand-navy)' }}>
            {pairedCount} / {question.pairs.length} associés
          </span>
          {pairedCount > 0 && (
            <button
              type="button"
              className="ghost-btn"
              onClick={() => {
                setActiveLeft(null);
                onChange({ type: 'matching', pairs: {}, skipped: false });
              }}
            >
              <RotateCcw size={14} />
              <span>Réinitialiser</span>
            </button>
          )}
        </div>
      </div>

      <div className="matching-board">
        <div className="matching-col">
          <div className="matching-col-title">Élément A</div>
          {question.pairs.map((p, idx) => {
            const isPaired = Boolean(currentPairs[p.left]);
            const isActive = activeLeft === p.left;
            const palette = PAIR_PALETTE[idx % PAIR_PALETTE.length];
            return (
              <button
                key={p.left}
                type="button"
                className={`match-item ${isActive ? 'active-source' : ''}`}
                style={
                  isPaired && !isActive
                    ? { backgroundColor: palette.bg, borderColor: palette.border }
                    : undefined
                }
                onClick={() => handleLeftClick(p.left)}
              >
                <span>{p.left}</span>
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
          <div className="matching-col-title">Correspondance B</div>
          {shuffledRightItems.map((right) => {
            const matchedLeft = Object.keys(currentPairs).find(
              (k) => currentPairs[k] === right
            );
            const matchedIdx = matchedLeft ? getLeftIdx(matchedLeft) : -1;
            const palette =
              matchedIdx >= 0
                ? PAIR_PALETTE[matchedIdx % PAIR_PALETTE.length]
                : undefined;

            return (
              <button
                key={right}
                type="button"
                className="match-item"
                style={
                  palette
                    ? { backgroundColor: palette.bg, borderColor: palette.border }
                    : undefined
                }
                onClick={() => handleRightClick(right)}
              >
                <span>{right}</span>
                {palette && matchedIdx >= 0 ? (
                  <span
                    className="match-pair-tag"
                    style={{ backgroundColor: palette.text, color: '#ffffff' }}
                  >
                    #{matchedIdx + 1}
                  </span>
                ) : (
                  <span
                    className="match-pair-tag"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    —
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <PlacementSkipButton
        isSelected={isSkipped}
        onClick={() => {
          setActiveLeft(null);
          onChange({ type: 'matching', pairs: {}, skipped: true });
        }}
      />
    </div>
  );
}

function ErrorSpotView({
  question,
  answer,
  onChange,
}: {
  question: Extract<BankQuestion, { type: 'error_spot' }>;
  answer: PlacementUserAnswer | undefined;
  onChange: (answer: PlacementUserAnswer) => void;
}) {
  const selectedSeg =
    answer?.type === 'error_spot' ? answer.selectedIndex : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="french-callout" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {question.segments.map((seg, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const isSelected = selectedSeg === idx;
          return (
            <span
              key={idx}
              style={{
                padding: '2px 7px',
                borderRadius: '6px',
                backgroundColor: isSelected ? '#fee2e2' : 'transparent',
                color: isSelected ? '#991b1b' : 'inherit',
                textDecoration: isSelected ? 'underline wavy #dc2626' : 'none',
              }}
            >
              <sup
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10px',
                  fontWeight: 800,
                  marginRight: '3px',
                  color: isSelected ? '#b91c1c' : 'var(--brand-blue)',
                }}
              >
                {letter}
              </sup>
              {seg}
            </span>
          );
        })}
      </div>

      <div className="error-spot-grid" role="radiogroup" aria-label="Segments de phrase">
        {question.segments.map((seg, idx) => {
          const isSelected = selectedSeg === idx;
          const letter = String.fromCharCode(65 + idx);
          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`error-spot-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => onChange({ type: 'error_spot', selectedIndex: idx })}
            >
              <span className="error-spot-key">{letter}</span>
              <span className="mc-option-text">{seg}</span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '12.5px',
          color: 'var(--text-muted)',
        }}
      >
        <AlertCircle size={14} />
        <span>Sélectionnez le segment qui contient une erreur (A, B, C ou D).</span>
      </div>

      <PlacementSkipButton
        isSelected={selectedSeg === -1}
        onClick={() => onChange({ type: 'error_spot', selectedIndex: -1 })}
      />
    </div>
  );
}

const PlacementSkipButton: React.FC<{
  isSelected: boolean;
  onClick: () => void;
}> = ({ isSelected, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`placement-skip-btn ${isSelected ? 'selected' : ''}`}
  >
    <HelpCircle size={16} style={{ flexShrink: 0 }} />
    <span>
      Je ne sais pas encore / Pas sûr(e){' '}
      <span style={{ opacity: 0.8 }}>
        (Éviter de deviner permet d’évaluer votre véritable niveau avec précision)
      </span>
    </span>
  </button>
);
