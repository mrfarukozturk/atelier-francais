export type SubLevelCode =
  | 'A1.1'
  | 'A1.2'
  | 'A1.3'
  | 'A2.1'
  | 'A2.2'
  | 'A2.3'
  | 'B1.1'
  | 'B1.2'
  | 'B1.3'
  | 'B2.1'
  | 'B2.2'
  | 'B2.3'
  | 'C1.1'
  | 'C1.2'
  | 'C1.3'
  | 'C2.1'
  | 'C2.2'
  | 'C2.3';

export type MainCEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type PlacementQuestionType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'word_order'
  | 'matching'
  | 'error_spot'
  | 'dialogue_reading';

export type PlacementSkill =
  | 'grammar'
  | 'vocabulary'
  | 'syntax'
  | 'reading'
  | 'pragmatics';

interface BasePlacementQuestion {
  id: string;
  subLevel: SubLevelCode;
  type: PlacementQuestionType;
  skill: PlacementSkill;
  weight: number;
  prompt: string;
  context?: string;
  explanation?: string;
}

export interface PlacementMultipleChoiceQuestion extends BasePlacementQuestion {
  type: 'multiple_choice';
  options: string[];
  correctIndex: number;
}

export interface PlacementFillBlankQuestion extends BasePlacementQuestion {
  type: 'fill_blank';
  mode: 'text' | 'bank';
  acceptedAnswers: string[];
  caseSensitive?: boolean;
  accentSensitive?: boolean;
  wordBank?: string[];
}

export interface PlacementWordOrderQuestion extends BasePlacementQuestion {
  type: 'word_order';
  tokens: string[];
  correctOrder: string[];
}

export interface PlacementMatchingPair {
  left: string;
  right: string;
}

export interface PlacementMatchingQuestion extends BasePlacementQuestion {
  type: 'matching';
  pairs: PlacementMatchingPair[];
}

export interface PlacementErrorSpotQuestion extends BasePlacementQuestion {
  type: 'error_spot';
  segments: string[];
  errorIndex: number;
  correction: string;
}

export interface PlacementDialogueReadingQuestion extends BasePlacementQuestion {
  type: 'dialogue_reading';
  options: string[];
  correctIndex: number;
}

export type BankQuestion =
  | PlacementMultipleChoiceQuestion
  | PlacementFillBlankQuestion
  | PlacementWordOrderQuestion
  | PlacementMatchingQuestion
  | PlacementErrorSpotQuestion
  | PlacementDialogueReadingQuestion;

export interface SubLevelMeta {
  code: SubLevelCode;
  mainLevel: MainCEFRLevel;
  title: string;
  topics: string;
  questionTarget: number;
}

export interface MainLevelMeta {
  level: MainCEFRLevel;
  label: string;
  subtitle: string;
  summary: string;
  accentColor: string;
  subLevels: SubLevelCode[];
}
