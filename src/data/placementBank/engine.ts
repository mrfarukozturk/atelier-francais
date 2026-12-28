import {
  MAIN_LEVEL_META,
  SUB_LEVEL_META,
  SUB_LEVEL_ORDER,
  loadSubLevelQuestions,
} from './index';
import type {
  BankQuestion,
  MainCEFRLevel,
  PlacementQuestionType,
  PlacementSkill,
  SubLevelCode,
} from './types';

export const TOTAL_ADAPTIVE_QUESTIONS = 25;
export const TOTAL_LEVEL_CHECK_QUESTIONS = 15;

export type PlacementMode = 'adaptive' | 'level';

export type PlacementUserAnswer =
  | { type: 'multiple_choice'; selectedIndex: number } // -1 = Je ne sais pas
  | { type: 'dialogue_reading'; selectedIndex: number } // -1 = Je ne sais pas
  | { type: 'fill_blank'; text: string; skipped?: boolean }
  | { type: 'word_order'; order: string[]; skipped?: boolean }
  | { type: 'matching'; pairs: Record<string, string>; skipped?: boolean }
  | { type: 'error_spot'; selectedIndex: number }; // -1 = Je ne sais pas

export interface PlacementAnsweredRecord {
  question: BankQuestion;
  answer: PlacementUserAnswer;
  isCorrect: boolean;
  isSkipped: boolean;
  wasProbe: boolean;
  estimateAfter: number;
}

export interface AdaptivePlacementState {
  mode: PlacementMode;
  targetLevel?: MainCEFRLevel;
  totalQuestions: number;
  questionNumber: number; // 1..totalQuestions
  estimateIndex: number; // float 0..17
  minIndex: number;
  maxIndex: number;
  askedIds: string[];
  formatCounts: Record<PlacementQuestionType, number>;
  history: PlacementAnsweredRecord[];
}

export interface PlacementTestResult {
  id: string;
  completedAt: string;
  mode: PlacementMode;
  targetLevel?: MainCEFRLevel;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  percentage: number;
  durationSeconds: number;
  mainLevel: MainCEFRLevel;
  internalSubLevel: SubLevelCode;
  levelTitle: string;
  subLevelTitle: string;
  explanation: string;
  recommendation: string;
  skillBreakdown: Record<PlacementSkill, { correct: number; total: number }>;
  history: PlacementAnsweredRecord[];
}

const ADAPTIVE_FORMAT_TARGETS: Record<PlacementQuestionType, number> = {
  multiple_choice: 6,
  fill_blank: 5,
  word_order: 5,
  matching: 4,
  error_spot: 3,
  dialogue_reading: 2,
};

const LEVEL_FORMAT_TARGETS: Record<PlacementQuestionType, number> = {
  multiple_choice: 4,
  fill_blank: 3,
  word_order: 3,
  matching: 2,
  error_spot: 2,
  dialogue_reading: 1,
};

function createEmptyFormatCounts(): Record<PlacementQuestionType, number> {
  return {
    multiple_choice: 0,
    fill_blank: 0,
    word_order: 0,
    matching: 0,
    error_spot: 0,
    dialogue_reading: 0,
  };
}

export function createInitialPlacementState(
  mode: PlacementMode = 'adaptive',
  targetLevel?: MainCEFRLevel
): AdaptivePlacementState {
  if (mode === 'level' && targetLevel) {
    const subLevels = MAIN_LEVEL_META[targetLevel].subLevels;
    const minIndex = SUB_LEVEL_ORDER.indexOf(subLevels[0]);
    const maxIndex = SUB_LEVEL_ORDER.indexOf(subLevels[subLevels.length - 1]);
    return {
      mode: 'level',
      targetLevel,
      totalQuestions: TOTAL_LEVEL_CHECK_QUESTIONS,
      questionNumber: 1,
      estimateIndex: minIndex + 1, // départ au palier .2 du niveau choisi
      minIndex,
      maxIndex,
      askedIds: [],
      formatCounts: createEmptyFormatCounts(),
      history: [],
    };
  }

  return {
    mode: 'adaptive',
    totalQuestions: TOTAL_ADAPTIVE_QUESTIONS,
    questionNumber: 1,
    estimateIndex: 3, // Départ neutre à A2.1 (index 3 sur 0..17)
    minIndex: 0,
    maxIndex: SUB_LEVEL_ORDER.length - 1,
    askedIds: [],
    formatCounts: createEmptyFormatCounts(),
    history: [],
  };
}

function normalizeFrenchAnswer(
  raw: string,
  options: { caseSensitive?: boolean; accentSensitive?: boolean }
): string {
  let result = raw
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/’/g, "'")
    .replace(/\s*'\s*/g, "'");
  if (!options.caseSensitive) {
    result = result.toLocaleLowerCase('fr-FR');
  }
  if (options.accentSensitive === false) {
    result = result.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  return result;
}

export function gradePlacementAnswer(
  question: BankQuestion,
  answer: PlacementUserAnswer
): { isCorrect: boolean; isSkipped: boolean } {
  switch (question.type) {
    case 'multiple_choice':
    case 'dialogue_reading': {
      const a = answer as { selectedIndex: number };
      if (a.selectedIndex === -1) return { isCorrect: false, isSkipped: true };
      return { isCorrect: a.selectedIndex === question.correctIndex, isSkipped: false };
    }
    case 'error_spot': {
      const a = answer as { selectedIndex: number };
      if (a.selectedIndex === -1) return { isCorrect: false, isSkipped: true };
      return { isCorrect: a.selectedIndex === question.errorIndex, isSkipped: false };
    }
    case 'fill_blank': {
      const a = answer as { text: string; skipped?: boolean };
      if (a.skipped || !a.text.trim()) return { isCorrect: false, isSkipped: true };
      const opts = {
        caseSensitive: question.caseSensitive,
        accentSensitive: question.accentSensitive ?? true,
      };
      const userText = normalizeFrenchAnswer(a.text, opts);
      const ok = question.acceptedAnswers.some(
        (ans) => normalizeFrenchAnswer(ans, opts) === userText
      );
      return { isCorrect: ok, isSkipped: false };
    }
    case 'word_order': {
      const a = answer as { order: string[]; skipped?: boolean };
      if (a.skipped || a.order.length === 0) return { isCorrect: false, isSkipped: true };
      const ok =
        a.order.length === question.correctOrder.length &&
        a.order.every((tok, idx) => tok === question.correctOrder[idx]);
      return { isCorrect: ok, isSkipped: false };
    }
    case 'matching': {
      const a = answer as { pairs: Record<string, string>; skipped?: boolean };
      if (a.skipped || Object.keys(a.pairs).length === 0) {
        return { isCorrect: false, isSkipped: true };
      }
      const ok = question.pairs.every((p) => a.pairs[p.left] === p.right);
      return { isCorrect: ok, isSkipped: false };
    }
  }
}

function clampToBounds(idx: number, minIdx: number, maxIdx: number): number {
  return Math.max(minIdx, Math.min(maxIdx, idx));
}

function pickPreferredFormats(state: AdaptivePlacementState): PlacementQuestionType[] {
  const targets =
    state.mode === 'level' ? LEVEL_FORMAT_TARGETS : ADAPTIVE_FORMAT_TARGETS;
  const types = Object.keys(targets) as PlacementQuestionType[];
  return [...types].sort((a, b) => {
    const remA = targets[a] - state.formatCounts[a];
    const remB = targets[b] - state.formatCounts[b];
    return remB - remA;
  });
}

export async function selectNextPlacementQuestion(
  state: AdaptivePlacementState
): Promise<{ question: BankQuestion; wasProbe: boolean }> {
  const qNum = state.questionNumber;
  const baseIdx = Math.round(state.estimateIndex);

  let targetIdx = baseIdx;
  let wasProbe = false;

  if (state.mode === 'level') {
    const span = state.maxIndex - state.minIndex + 1;
    const cycleOffset = (qNum - 1) % span;
    if (qNum <= 3) {
      targetIdx = state.minIndex + cycleOffset;
    } else {
      targetIdx = clampToBounds(baseIdx, state.minIndex, state.maxIndex);
    }
  } else if (qNum >= 7 && qNum <= 20) {
    // Sonde supérieure toutes les 4 questions (Q8, Q12, Q16, Q20)
    if (qNum % 4 === 0 && baseIdx < state.maxIndex) {
      targetIdx = clampToBounds(baseIdx + 2, state.minIndex, state.maxIndex);
      wasProbe = true;
    }
  } else if (qNum >= 21) {
    // Phase d'affinage : échantillonnage sur [base - 1, base, base + 1]
    const offset = qNum % 3 === 0 ? 1 : qNum % 3 === 1 ? 0 : -1;
    targetIdx = clampToBounds(baseIdx + offset, state.minIndex, state.maxIndex);
  }

  const subLevel = SUB_LEVEL_ORDER[targetIdx];
  const pool = await loadSubLevelQuestions(subLevel);
  const askedSet = new Set(state.askedIds);
  const available = pool.filter((q) => !askedSet.has(q.id));

  const preferredFormats = pickPreferredFormats(state);
  let candidates: BankQuestion[] = [];

  for (const fmt of preferredFormats) {
    const matching = available.filter((q) => q.type === fmt);
    if (matching.length > 0) {
      candidates = matching;
      break;
    }
  }

  if (candidates.length === 0) {
    candidates = available.length > 0 ? available : pool;
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  return { question: chosen, wasProbe };
}

export function advancePlacementState(
  state: AdaptivePlacementState,
  question: BankQuestion,
  answer: PlacementUserAnswer,
  wasProbe: boolean
): AdaptivePlacementState {
  const { isCorrect, isSkipped } = gradePlacementAnswer(question, answer);
  const qNum = state.questionNumber;
  let nextEstimate = state.estimateIndex;

  if (state.mode === 'level') {
    if (isCorrect) {
      nextEstimate += 0.45;
    } else if (isSkipped) {
      nextEstimate -= 0.4;
    } else {
      nextEstimate -= 0.35;
    }
  } else if (qNum <= 6) {
    // Phase de calibration
    if (isCorrect) {
      nextEstimate += 2.5;
    } else if (isSkipped) {
      nextEstimate -= 1.5;
    } else {
      nextEstimate -= 1.2;
    }
  } else if (qNum <= 20) {
    // Phase adaptative + sonde supérieure
    if (isCorrect) {
      nextEstimate += wasProbe ? 1.8 : 0.9;
    } else if (isSkipped) {
      nextEstimate -= wasProbe ? 0.2 : 0.8;
    } else {
      nextEstimate -= wasProbe ? 0.15 : 0.65;
    }
  } else {
    // Phase d'affinage (Q21..Q25)
    if (isCorrect) {
      nextEstimate += 0.45;
    } else {
      nextEstimate -= 0.4;
    }
  }

  nextEstimate = clampToBounds(nextEstimate, state.minIndex, state.maxIndex);

  return {
    ...state,
    questionNumber: qNum + 1,
    estimateIndex: nextEstimate,
    askedIds: [...state.askedIds, question.id],
    formatCounts: {
      ...state.formatCounts,
      [question.type]: state.formatCounts[question.type] + 1,
    },
    history: [
      ...state.history,
      {
        question,
        answer,
        isCorrect,
        isSkipped,
        wasProbe,
        estimateAfter: nextEstimate,
      },
    ],
  };
}

const LEVEL_TITLES: Record<MainCEFRLevel, string> = {
  A1: 'Français A1 · Niveau introductif ou de découverte',
  A2: 'Français A2 · Niveau intermédiaire ou usuel',
  B1: 'Français B1 · Niveau seuil',
  B2: 'Français B2 · Niveau avancé ou indépendant',
  C1: 'Français C1 · Niveau autonome',
  C2: 'Français C2 · Niveau maîtrise',
};

const LEVEL_EXPLANATIONS: Record<MainCEFRLevel, string> = {
  A1: 'Vous reconnaissez les structures essentielles du français, les formules de politesse, le présent de l’indicatif et des phrases simples. Les exercices ciblés A1 vous permettront de consolider vos bases verbales et prépositionnelles.',
  A2: 'Vous maîtrisez les échanges quotidiens, les distinctions temporelles de base (passé composé / imparfait) et les pronoms usuels. La pratique A2 renforcera rapidement votre aisance.',
  B1: 'Vous disposez d’une solide autonomie grammaticale (subjonctif, conditionnel, pronoms relatifs) et comprenez l’essentiel des situations courantes et professionnelles.',
  B2: 'Vous analysez avec précision les phrases complexes, les connecteurs logiques, la concordance des temps et les textes argumentatifs.',
  C1: 'Vous saisissez les subtilités syntaxiques, les nuances de registre et le sens implicite dans des contextes académiques et professionnels exigeants.',
  C2: 'Vous faites preuve d’une maîtrise quasi native des temps littéraires, du lexique rare, des paronymes et de la rhétorique française.',
};

const LEVEL_RECOMMENDATIONS: Record<MainCEFRLevel, string> = {
  A1: 'Commencez dans l’Espace d’étude avec « Pack 1 : Les 50 verbes essentiels » et les modules « à / de / Ø ».',
  A2: 'Travaillez « Verbes à prépositions variables » et le « Pack 2 (51–100) » pour sécuriser les tournures usuelles.',
  B1: 'Approfondissez les constructions verbales B1 et les contrastes prépositionnels pour consolider le passage vers le B2.',
  B2: 'Perfectionnez les emplois idiomatiques et les structures complexes afin de franchir le cap du niveau C1.',
  C1: 'Affinez les collocations formelles et les constructions littéraires ou académiques pour maintenir l’excellence.',
  C2: 'Entretenez votre précision stylistique grâce aux tournures soutenues et aux nuances lexicales avancées.',
};

export function finalizePlacementTest(
  state: AdaptivePlacementState,
  durationSeconds: number
): PlacementTestResult {
  const finalIndex = Math.round(
    clampToBounds(state.estimateIndex, state.minIndex, state.maxIndex)
  );
  const internalSubLevel = SUB_LEVEL_ORDER[finalIndex];
  const mainLevel = internalSubLevel.slice(0, 2) as MainCEFRLevel;
  const subMeta = SUB_LEVEL_META[internalSubLevel];

  const correctCount = state.history.filter((h) => h.isCorrect).length;
  const skippedCount = state.history.filter((h) => h.isSkipped).length;
  const totalQuestions = state.history.length;
  const wrongCount = totalQuestions - correctCount - skippedCount;
  const percentage = Math.round((correctCount / Math.max(1, totalQuestions)) * 100);

  const skillBreakdown: Record<PlacementSkill, { correct: number; total: number }> = {
    grammar: { correct: 0, total: 0 },
    vocabulary: { correct: 0, total: 0 },
    syntax: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    pragmatics: { correct: 0, total: 0 },
  };

  for (const item of state.history) {
    const sk = item.question.skill;
    skillBreakdown[sk].total += 1;
    if (item.isCorrect) skillBreakdown[sk].correct += 1;
  }

  return {
    id: `placement-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    completedAt: new Date().toISOString(),
    mode: state.mode,
    targetLevel: state.targetLevel,
    totalQuestions,
    correctCount,
    wrongCount,
    skippedCount,
    percentage,
    durationSeconds,
    mainLevel,
    internalSubLevel,
    levelTitle: LEVEL_TITLES[mainLevel],
    subLevelTitle: `${mainLevel} (${internalSubLevel}) · ${subMeta.title}`,
    explanation: LEVEL_EXPLANATIONS[mainLevel],
    recommendation: LEVEL_RECOMMENDATIONS[mainLevel],
    skillBreakdown,
    history: state.history,
  };
}

export function formatPlacementAnswerSummary(
  question: BankQuestion,
  answer: PlacementUserAnswer | undefined
): { userSummary: string; correctSummary: string } {
  switch (question.type) {
    case 'multiple_choice':
    case 'dialogue_reading': {
      const correctSummary = question.options[question.correctIndex] ?? '—';
      if (
        !answer ||
        (answer.type !== 'multiple_choice' && answer.type !== 'dialogue_reading') ||
        answer.selectedIndex === -1
      ) {
        return { userSummary: 'Pas encore sûr / Non répondu', correctSummary };
      }
      return {
        userSummary: question.options[answer.selectedIndex] ?? '—',
        correctSummary,
      };
    }
    case 'fill_blank': {
      const correctSummary = question.acceptedAnswers.join(' / ');
      if (!answer || answer.type !== 'fill_blank' || answer.skipped || !answer.text.trim()) {
        return { userSummary: 'Pas encore sûr / Non répondu', correctSummary };
      }
      return { userSummary: answer.text.trim(), correctSummary };
    }
    case 'word_order': {
      const correctSummary = question.correctOrder.join(' ');
      if (!answer || answer.type !== 'word_order' || answer.skipped || answer.order.length === 0) {
        return { userSummary: 'Pas encore sûr / Non répondu', correctSummary };
      }
      return { userSummary: answer.order.join(' '), correctSummary };
    }
    case 'matching': {
      const correctSummary = question.pairs.map((p) => `${p.left} → ${p.right}`).join(' · ');
      if (
        !answer ||
        answer.type !== 'matching' ||
        answer.skipped ||
        Object.keys(answer.pairs).length === 0
      ) {
        return { userSummary: 'Pas encore sûr / Non répondu', correctSummary };
      }
      const matchedCount = question.pairs.filter(
        (p) => answer.pairs[p.left] === p.right
      ).length;
      return {
        userSummary: `${matchedCount}/${question.pairs.length} associations correctes`,
        correctSummary,
      };
    }
    case 'error_spot': {
      const errSeg = question.segments[question.errorIndex] ?? '';
      const correctSummary = `${errSeg} → ${question.correction}`;
      if (!answer || answer.type !== 'error_spot' || answer.selectedIndex === -1) {
        return { userSummary: 'Pas encore sûr / Non répondu', correctSummary };
      }
      return {
        userSummary: question.segments[answer.selectedIndex] ?? '—',
        correctSummary,
      };
    }
  }
}
