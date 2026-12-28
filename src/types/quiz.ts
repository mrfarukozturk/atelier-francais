export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2';

export type QuestionType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'true_false'
  | 'sentence_order'
  | 'matching';

export interface Topic {
  id: string;
  title: string;
  frenchSubtitle: string;
  description: string;
  level: CEFRLevel;
  accentColor: string;
  iconKey:
    | 'greeting'
    | 'verbs'
    | 'articles'
    | 'tense'
    | 'vocabulary'
    | 'past';
  verbRank?: number;
  verbGroup?: string;
  auxiliary?: string;
  packageTag?: string;
}

interface BaseQuestion {
  id: string;
  topicId: string;
  type: QuestionType;
  difficulty: CEFRLevel;
  prompt: string;
  explanation: string;
  verbRank?: number;
  verbInfinitive?: string;
  prepositionFocus?: string;
  situationLabel?: string;
}

export interface MultipleChoiceOption {
  id: string;
  text: string;
  subtext?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice';
  frenchPhrase?: string;
  options: MultipleChoiceOption[];
  correctOptionId: string;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill_blank';
  sentenceBefore: string;
  sentenceAfter: string;
  cue?: string;
  acceptedAnswers: string[];
  caseSensitive?: boolean;
  accentSensitive?: boolean;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  statement: string;
  frenchPhrase?: string;
  correctAnswer: boolean;
}

export interface SentenceOrderQuestion extends BaseQuestion {
  type: 'sentence_order';
  translationCue?: string;
  tokens: string[];
  correctSequence: string[];
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  pairs: MatchingPair[];
}

export type Question =
  | MultipleChoiceQuestion
  | FillBlankQuestion
  | TrueFalseQuestion
  | SentenceOrderQuestion
  | MatchingQuestion;

export type PreparedQuestion =
  | (MultipleChoiceQuestion & {
      displayOptions: MultipleChoiceOption[];
    })
  | FillBlankQuestion
  | TrueFalseQuestion
  | (SentenceOrderQuestion & {
      shuffledTokens: string[];
    })
  | (MatchingQuestion & {
      leftItems: { id: string; text: string }[];
      shuffledRightItems: { id: string; text: string }[];
    });

export type UserAnswer =
  | { type: 'multiple_choice'; selectedOptionId: string }
  | { type: 'fill_blank'; text: string }
  | { type: 'true_false'; value: boolean }
  | { type: 'sentence_order'; selectedIndices: number[] }
  | { type: 'matching'; connections: Record<string, string> };

export type AnswerOutcome = 'correct' | 'wrong' | 'blank';

export interface EvaluatedQuestion {
  question: PreparedQuestion;
  userAnswer?: UserAnswer;
  outcome: AnswerOutcome;
  userSummary: string;
  correctSummary: string;
  matchingBreakdown?: {
    pairId: string;
    left: string;
    expectedRight: string;
    chosenRight: string | null;
    isCorrect: boolean;
  }[];
}

export interface TestConfig {
  topicId: string;
  questionCount: number;
  selectedTypes: QuestionType[];
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface TestResult {
  id: string;
  completedAt: string;
  topicId: string;
  topicTitle: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  durationSeconds: number;
  items: EvaluatedQuestion[];
}
