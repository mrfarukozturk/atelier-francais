import { QuestionType } from '../types/quiz';

export interface QuestionTypeMeta {
  type: QuestionType;
  label: string;
  shortLabel: string;
  description: string;
  badgeColor: string;
  badgeBg: string;
  badgeBorder: string;
}

export const QUESTION_TYPES: QuestionTypeMeta[] = [
  {
    type: 'multiple_choice',
    label: 'Choix multiple',
    shortLabel: 'QCM',
    description: 'Sélectionnez la bonne préposition ou tournure française parmi les propositions.',
    badgeColor: '#1E40AF',
    badgeBg: '#EFF6FF',
    badgeBorder: '#BFDBFE',
  },
  {
    type: 'fill_blank',
    label: 'Texte à trous',
    shortLabel: 'Texte à trous',
    description: 'Complétez la phrase avec la préposition adaptée grâce au clavier d’accents.',
    badgeColor: '#7C2D12',
    badgeBg: '#FFF7ED',
    badgeBorder: '#FED7AA',
  },
  {
    type: 'true_false',
    label: 'Vrai / Faux',
    shortLabel: 'Vrai / Faux',
    description: 'Indiquez si l’affirmation grammaticale ou l’emploi proposé est correct.',
    badgeColor: '#065F46',
    badgeBg: '#ECFDF5',
    badgeBorder: '#A7F3D0',
  },
  {
    type: 'sentence_order',
    label: 'Remise en ordre',
    shortLabel: 'Ordre des mots',
    description: 'Cliquez sur les étiquettes dans le bon ordre pour reconstituer la phrase.',
    badgeColor: '#5B21B6',
    badgeBg: '#F5F3FF',
    badgeBorder: '#DDD6FE',
  },
  {
    type: 'matching',
    label: 'Association',
    shortLabel: 'Association',
    description: 'Reliez chaque construction verbale française à son sens correspondant.',
    badgeColor: '#9D174D',
    badgeBg: '#FDF2F8',
    badgeBorder: '#FBCFE8',
  },
];

export const QUESTION_TYPE_MAP: Record<QuestionType, QuestionTypeMeta> = Object.fromEntries(
  QUESTION_TYPES.map((meta) => [meta.type, meta])
) as Record<QuestionType, QuestionTypeMeta>;

export const ALL_QUESTION_TYPES: QuestionType[] = QUESTION_TYPES.map((q) => q.type);
