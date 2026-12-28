import {
  EvaluatedQuestion,
  PreparedQuestion,
  Question,
  QuestionType,
  TestConfig,
  TestResult,
  Topic,
  UserAnswer,
} from '../types/quiz';

const CONTRAST_VERB_RANKS = new Set([
  1, 2, 3, 4, 5, 11, 13, 15, 16, 17, 20, 21, 22, 24, 25, 26, 32, 33, 34, 35, 36, 37, 39, 40,
  44, 45, 46, 48, 49, 50,
  56, 57, 58, 59, 60, 61, 62, 63, 64, 66, 68, 69, 70, 71, 72, 74, 75, 76, 78, 79, 80, 81,
  82, 83, 85, 86, 87, 91, 93, 95, 96, 97, 99,
]);

export type PrepositionBucket = 'a' | 'de' | 'zero' | 'other' | 'mixed';

export function classifyPrepositionFocus(focusRaw?: string): PrepositionBucket {
  if (!focusRaw) return 'mixed';
  const focus = focusRaw.trim().toLocaleLowerCase('fr-FR');

  if (
    focus === 'karma' ||
    focus.includes('tüm yapılar') ||
    focus.includes('edat özeti') ||
    focus.includes(' / ') ||
    focus.includes(' vs ') ||
    focus.includes('... à ...') ||
    focus === 'Ø + pour'.toLowerCase() ||
    focus === 'Ø + sur'.toLowerCase()
  ) {
    return 'mixed';
  }

  const tokens = focus.split(/[\s(),.'’+]+/).filter(Boolean);
  const tokenSet = new Set(tokens);

  if (tokenSet.has('ø') || focusRaw.includes('Ø')) {
    return 'zero';
  }

  if (tokenSet.has('jusqu')) {
    return 'other';
  }

  if (tokenSet.has('à') || tokenSet.has('au') || tokenSet.has('aux')) {
    if (focus.includes(' de + inf')) return 'de';
    return 'a';
  }

  if (tokenSet.has('de') || tokenSet.has('du') || tokenSet.has('des') || tokenSet.has('d')) {
    return 'de';
  }

  if (
    [
      'en',
      'chez',
      'dans',
      'sur',
      'pour',
      'par',
      'avec',
      'contre',
      'vers',
      'sans',
      'comme',
      'terre',
      'sous',
      'devant',
      'après',
      'avant',
      'entre',
      'parmi',
      'pendant',
      'depuis',
    ].some((prep) => tokenSet.has(prep))
  ) {
    return 'other';
  }

  return 'mixed';
}

export function doesQuestionMatchTopic(question: Question, topicId: string): boolean {
  const bucket = classifyPrepositionFocus(question.prepositionFocus);

  switch (topicId) {
    case 'paket-1-50':
      return (
        typeof question.verbRank === 'number' &&
        question.verbRank >= 1 &&
        question.verbRank <= 50
      );
    case 'paket-51-100':
      return (
        typeof question.verbRank === 'number' &&
        question.verbRank >= 51 &&
        question.verbRank <= 100
      );
    case 'paket-1-100':
      return (
        typeof question.verbRank === 'number' &&
        question.verbRank >= 1 &&
        question.verbRank <= 100
      );
    case 'prep-contrast':
      return (
        bucket === 'mixed' ||
        (typeof question.verbRank === 'number' && CONTRAST_VERB_RANKS.has(question.verbRank))
      );
    case 'prep-a':
      return bucket === 'a';
    case 'prep-de':
      return bucket === 'de';
    case 'prep-zero':
      return bucket === 'zero';
    case 'prep-place-other':
      return bucket === 'other';
    default:
      return question.topicId === topicId;
  }
}

export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleDistinct<T>(items: readonly T[], getKey: (item: T) => string): T[] {
  if (items.length <= 1) {
    return [...items];
  }
  const originalSignature = items.map(getKey).join('||');
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const shuffled = shuffleArray(items);
    if (shuffled.map(getKey).join('||') !== originalSignature) {
      return shuffled;
    }
  }
  return [...items.slice(1), items[0]];
}

export function getTopicQuestionPool(
  questions: readonly Question[],
  topicId: string,
  allowedTypes?: readonly QuestionType[]
): Question[] {
  return questions.filter((q) => {
    if (!doesQuestionMatchTopic(q, topicId)) return false;
    if (allowedTypes && allowedTypes.length > 0 && !allowedTypes.includes(q.type)) {
      return false;
    }
    return true;
  });
}

const EMPTY_COUNTS: Record<QuestionType, number> = {
  multiple_choice: 0,
  fill_blank: 0,
  true_false: 0,
  sentence_order: 0,
  matching: 0,
};

function createEmptyCounts(): Record<QuestionType, number> {
  return { ...EMPTY_COUNTS };
}

export function buildTopicTypeCountsIndex(
  questions: readonly Question[]
): Map<string, Record<QuestionType, number>> {
  const index = new Map<string, Record<QuestionType, number>>();

  function increment(topicId: string, type: QuestionType) {
    let entry = index.get(topicId);
    if (!entry) {
      entry = createEmptyCounts();
      index.set(topicId, entry);
    }
    entry[type] += 1;
  }

  for (const q of questions) {
    increment(q.topicId, q.type);

    if (typeof q.verbRank === 'number') {
      if (q.verbRank >= 1 && q.verbRank <= 50) {
        increment('paket-1-50', q.type);
      }
      if (q.verbRank >= 51 && q.verbRank <= 100) {
        increment('paket-51-100', q.type);
      }
      if (q.verbRank >= 1 && q.verbRank <= 100) {
        increment('paket-1-100', q.type);
      }
    }

    const bucket = classifyPrepositionFocus(q.prepositionFocus);
    if (
      bucket === 'mixed' ||
      (typeof q.verbRank === 'number' && CONTRAST_VERB_RANKS.has(q.verbRank))
    ) {
      increment('prep-contrast', q.type);
    }

    if (bucket === 'a') increment('prep-a', q.type);
    else if (bucket === 'de') increment('prep-de', q.type);
    else if (bucket === 'zero') increment('prep-zero', q.type);
    else if (bucket === 'other') increment('prep-place-other', q.type);
  }

  return index;
}

export function getCountsFromIndex(
  index: ReadonlyMap<string, Record<QuestionType, number>>,
  topicId: string
): Record<QuestionType, number> {
  return index.get(topicId) ?? EMPTY_COUNTS;
}

export function getTopicTypeCounts(
  questions: readonly Question[],
  topicId: string
): Record<QuestionType, number> {
  const counts = createEmptyCounts();

  for (const q of questions) {
    if (doesQuestionMatchTopic(q, topicId)) {
      counts[q.type] += 1;
    }
  }

  return counts;
}

export function prepareQuestion(question: Question, shuffleOptions: boolean): PreparedQuestion {
  switch (question.type) {
    case 'multiple_choice':
      return {
        ...question,
        displayOptions: shuffleOptions ? shuffleArray(question.options) : [...question.options],
      };
    case 'sentence_order':
      return {
        ...question,
        shuffledTokens: shuffleOptions
          ? shuffleDistinct(question.tokens, (t) => t)
          : [...question.tokens],
      };
    case 'matching': {
      const leftItems = question.pairs.map((p) => ({ id: p.id, text: p.left }));
      const rightSource = question.pairs.map((p) => ({ id: p.id, text: p.right }));
      return {
        ...question,
        leftItems,
        shuffledRightItems: shuffleOptions
          ? shuffleDistinct(rightSource, (r) => r.id)
          : rightSource,
      };
    }
    case 'fill_blank':
    case 'true_false':
      return question;
  }
}

export function buildTestSessionQuestions(
  allQuestions: readonly Question[],
  config: TestConfig
): PreparedQuestion[] {
  const pool = getTopicQuestionPool(allQuestions, config.topicId, config.selectedTypes);
  const orderedPool = config.shuffleQuestions ? shuffleArray(pool) : [...pool];
  const targetCount = Math.max(0, Math.min(config.questionCount, orderedPool.length));
  return orderedPool
    .slice(0, targetCount)
    .map((q) => prepareQuestion(q, config.shuffleOptions));
}

export function isAnswerProvided(answer: UserAnswer | undefined): boolean {
  if (!answer) return false;
  switch (answer.type) {
    case 'multiple_choice':
      return answer.selectedOptionId.trim().length > 0;
    case 'fill_blank':
      return answer.text.trim().length > 0;
    case 'true_false':
      return typeof answer.value === 'boolean';
    case 'sentence_order':
      return answer.selectedIndices.length > 0;
    case 'matching':
      return Object.keys(answer.connections).length > 0;
  }
}

function normalizeText(
  raw: string,
  options: { caseSensitive?: boolean; accentSensitive?: boolean }
): string {
  let result = raw.trim().replace(/\s+/g, ' ').replace(/’/g, "'");
  if (!options.caseSensitive) {
    result = result.toLocaleLowerCase('fr-FR');
  }
  if (options.accentSensitive === false) {
    result = result.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  return result;
}

export function evaluateQuestion(
  question: PreparedQuestion,
  userAnswer: UserAnswer | undefined
): EvaluatedQuestion {
  const hasAnswer = isAnswerProvided(userAnswer);

  switch (question.type) {
    case 'multiple_choice': {
      const correctOption = question.options.find((o) => o.id === question.correctOptionId);
      const correctSummary = correctOption?.text ?? '—';

      if (!hasAnswer || userAnswer?.type !== 'multiple_choice') {
        return {
          question,
          userAnswer,
          outcome: 'blank',
          userSummary: 'Non répondu',
          correctSummary,
        };
      }

      const selectedOption = question.options.find((o) => o.id === userAnswer.selectedOptionId);
      const isCorrect = userAnswer.selectedOptionId === question.correctOptionId;

      return {
        question,
        userAnswer,
        outcome: isCorrect ? 'correct' : 'wrong',
        userSummary: selectedOption?.text ?? 'Aucune sélection',
        correctSummary,
      };
    }

    case 'fill_blank': {
      const correctSummary = question.acceptedAnswers[0] ?? '—';

      if (!hasAnswer || userAnswer?.type !== 'fill_blank') {
        return {
          question,
          userAnswer,
          outcome: 'blank',
          userSummary: 'Non répondu',
          correctSummary,
        };
      }

      const normalizedUser = normalizeText(userAnswer.text, {
        caseSensitive: question.caseSensitive,
        accentSensitive: question.accentSensitive,
      });
      const isCorrect = question.acceptedAnswers.some(
        (accepted) =>
          normalizeText(accepted, {
            caseSensitive: question.caseSensitive,
            accentSensitive: question.accentSensitive,
          }) === normalizedUser
      );

      return {
        question,
        userAnswer,
        outcome: isCorrect ? 'correct' : 'wrong',
        userSummary: userAnswer.text.trim(),
        correctSummary,
      };
    }

    case 'true_false': {
      const correctSummary = question.correctAnswer ? 'Vrai' : 'Faux';

      if (!hasAnswer || userAnswer?.type !== 'true_false') {
        return {
          question,
          userAnswer,
          outcome: 'blank',
          userSummary: 'Non répondu',
          correctSummary,
        };
      }

      const isCorrect = userAnswer.value === question.correctAnswer;
      return {
        question,
        userAnswer,
        outcome: isCorrect ? 'correct' : 'wrong',
        userSummary: userAnswer.value ? 'Vrai' : 'Faux',
        correctSummary,
      };
    }

    case 'sentence_order': {
      const correctSummary = question.correctSequence.join(' ');

      if (!hasAnswer || userAnswer?.type !== 'sentence_order') {
        return {
          question,
          userAnswer,
          outcome: 'blank',
          userSummary: 'Non répondu',
          correctSummary,
        };
      }

      const chosenTokens = userAnswer.selectedIndices
        .map((idx) => question.shuffledTokens[idx])
        .filter((token): token is string => typeof token === 'string');

      const userSentence = chosenTokens.join(' ');
      const isComplete = chosenTokens.length === question.correctSequence.length;
      const isCorrect =
        isComplete &&
        chosenTokens.every((token, idx) => token === question.correctSequence[idx]);

      return {
        question,
        userAnswer,
        outcome: isCorrect ? 'correct' : 'wrong',
        userSummary: userSentence || 'Non répondu',
        correctSummary,
      };
    }

    case 'matching': {
      const correctSummary = question.pairs
        .map((pair) => `${pair.left} → ${pair.right}`)
        .join(' · ');

      if (!hasAnswer || userAnswer?.type !== 'matching') {
        return {
          question,
          userAnswer,
          outcome: 'blank',
          userSummary: 'Aucune association',
          correctSummary,
          matchingBreakdown: question.pairs.map((pair) => ({
            pairId: pair.id,
            left: pair.left,
            expectedRight: pair.right,
            chosenRight: null,
            isCorrect: false,
          })),
        };
      }

      const rightLookup = new Map(question.pairs.map((p) => [p.id, p.right]));
      const breakdown = question.pairs.map((pair) => {
        const chosenRightId = userAnswer.connections[pair.id];
        const chosenRight = chosenRightId ? rightLookup.get(chosenRightId) ?? null : null;
        const isCorrect = chosenRightId === pair.id;
        return {
          pairId: pair.id,
          left: pair.left,
          expectedRight: pair.right,
          chosenRight,
          isCorrect,
        };
      });

      const correctPairsCount = breakdown.filter((b) => b.isCorrect).length;
      const isAllCorrect = correctPairsCount === question.pairs.length;

      return {
        question,
        userAnswer,
        outcome: isAllCorrect ? 'correct' : 'wrong',
        userSummary: `${correctPairsCount}/${question.pairs.length} associations correctes`,
        correctSummary,
        matchingBreakdown: breakdown,
      };
    }
  }
}

export function evaluateTestSession(params: {
  topic: Topic;
  questions: PreparedQuestion[];
  answers: Record<string, UserAnswer>;
  durationSeconds: number;
}): TestResult {
  const items = params.questions.map((question) =>
    evaluateQuestion(question, params.answers[question.id])
  );

  const correctCount = items.filter((item) => item.outcome === 'correct').length;
  const wrongCount = items.filter((item) => item.outcome === 'wrong').length;
  const blankCount = items.filter((item) => item.outcome === 'blank').length;

  return {
    id: `test-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    completedAt: new Date().toISOString(),
    topicId: params.topic.id,
    topicTitle: params.topic.title,
    totalQuestions: items.length,
    correctCount,
    wrongCount,
    blankCount,
    durationSeconds: params.durationSeconds,
    items,
  };
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
