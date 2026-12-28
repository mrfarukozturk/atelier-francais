import type {
  BankQuestion,
  MainCEFRLevel,
  MainLevelMeta,
  SubLevelCode,
  SubLevelMeta,
} from './types';

export const SUB_LEVEL_ORDER: SubLevelCode[] = [
  'A1.1',
  'A1.2',
  'A1.3',
  'A2.1',
  'A2.2',
  'A2.3',
  'B1.1',
  'B1.2',
  'B1.3',
  'B2.1',
  'B2.2',
  'B2.3',
  'C1.1',
  'C1.2',
  'C1.3',
  'C2.1',
  'C2.2',
  'C2.3',
];

export const MAIN_LEVEL_ORDER: MainCEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const SUB_LEVEL_META: Record<SubLevelCode, SubLevelMeta> = {
  'A1.1': {
    code: 'A1.1',
    mainLevel: 'A1',
    title: 'Premiers pas',
    topics:
      'Alphabet, salutations, être/avoir, pronoms sujets, articles, nombres, présentation',
    questionTarget: 100,
  },
  'A1.2': {
    code: 'A1.2',
    mainLevel: 'A1',
    title: 'Structures du quotidien',
    topics:
      'Verbes en -er/-ir, négation (ne… pas), il y a, articles partitifs, routine et prépositions de lieu',
    questionTarget: 100,
  },
  'A1.3': {
    code: 'A1.3',
    mainLevel: 'A1',
    title: 'Consolidation A1 (Pont A2)',
    topics:
      'Futur proche, passé récent, passé composé de base (avoir/être), verbes pronominaux, démonstratifs',
    questionTarget: 100,
  },
  'A2.1': {
    code: 'A2.1',
    mainLevel: 'A2',
    title: 'Communication quotidienne',
    topics:
      'Passé composé et imparfait de base, futur simple, pronoms COD (le/la/les), marqueurs temporels',
    questionTarget: 100,
  },
  'A2.2': {
    code: 'A2.2',
    mainLevel: 'A2',
    title: 'Utilisateur autonome',
    topics:
      'Comparatifs et superlatifs, pronoms COI (lui/leur, y, en), impératif, si + présent, relatifs simples',
    questionTarget: 100,
  },
  'A2.3': {
    code: 'A2.3',
    mainLevel: 'A2',
    title: 'Consolidation A2 (Pont B1)',
    topics:
      'Conditionnel de politesse, contraste passé composé / imparfait, plus-que-parfait, connecteurs',
    questionTarget: 100,
  },
  'B1.1': {
    code: 'B1.1',
    mainLevel: 'B1',
    title: 'Entrée en B1',
    topics:
      'Concordance des temps du passé, relatifs (qui/que/dont/où), voix passive, gérondif, cause et conséquence',
    questionTarget: 100,
  },
  'B1.2': {
    code: 'B1.2',
    mainLevel: 'B1',
    title: 'Intermédiaire fluide',
    topics:
      'Subjonctif présent, si + imparfait → conditionnel, discours indirect, pronoms possessifs et démonstratifs',
    questionTarget: 100,
  },
  'B1.3': {
    code: 'B1.3',
    mainLevel: 'B1',
    title: 'Consolidation B1 (Pont B2)',
    topics:
      'Subjonctif ou indicatif, futur antérieur, relatifs composés (lequel/auquel), mise en relief',
    questionTarget: 100,
  },
  'B2.1': {
    code: 'B2.1',
    mainLevel: 'B2',
    title: 'Entrée en B2',
    topics:
      'Conditionnel passé et hypothèse irréelle, subjonctif passé, relatifs composés, discours rapporté au passé',
    questionTarget: 100,
  },
  'B2.2': {
    code: 'B2.2',
    mainLevel: 'B2',
    title: 'Argumentation & vie professionnelle',
    topics:
      'Connecteurs avancés (bien que, malgré, afin que, à moins que), participe présent vs adjectif verbal',
    questionTarget: 100,
  },
  'B2.3': {
    code: 'B2.3',
    mainLevel: 'B2',
    title: 'Consolidation B2 (Pont C1)',
    topics:
      'Registres de langue (soutenu/courant/familier), passé simple, négations complexes, inférences fines',
    questionTarget: 100,
  },
  'C1.1': {
    code: 'C1.1',
    mainLevel: 'C1',
    title: 'Entrée en C1',
    topics:
      'Inversions stylistiques, ne explétif, subjonctif après superlatif, double pronominalisation et accords complexes',
    questionTarget: 100,
  },
  'C1.2': {
    code: 'C1.2',
    mainLevel: 'C1',
    title: 'Maîtrise académique & professionnelle',
    topics:
      'Collocations précises, nominalisation, tournures impersonnelles soutenues, rédaction diplomatique',
    questionTarget: 100,
  },
  'C1.3': {
    code: 'C1.3',
    mainLevel: 'C1',
    title: 'Consolidation C1 (Pont C2)',
    topics:
      'Expressions idiomatiques littéraires, ironie et litote, posture de l’auteur et sens implicite',
    questionTarget: 100,
  },
  'C2.1': {
    code: 'C2.1',
    mainLevel: 'C2',
    title: 'Entrée en C2',
    topics:
      'Lexique rare et littéraire, subjonctif imparfait / plus-que-parfait, concessions inversées soutenues',
    questionTarget: 100,
  },
  'C2.2': {
    code: 'C2.2',
    mainLevel: 'C2',
    title: 'Nuances supérieures',
    topics:
      'Pièges paronymiques, accords syntaxiques subtils (quelque… que, faire + inf.), références littéraires',
    questionTarget: 100,
  },
  'C2.3': {
    code: 'C2.3',
    mainLevel: 'C2',
    title: 'Maîtrise complète',
    topics:
      'Rhétorique de niveau natif, nuances juridiques et philosophiques, locutions soutenues sans ambiguïté',
    questionTarget: 100,
  },
};

export const MAIN_LEVEL_META: Record<MainCEFRLevel, MainLevelMeta> = {
  A1: {
    level: 'A1',
    label: 'A1 · Débutant',
    subtitle: 'Découverte',
    summary:
      'Salutations, présentations, présent de l’indicatif et structures simples du quotidien.',
    accentColor: '#0F766E',
    subLevels: ['A1.1', 'A1.2', 'A1.3'],
  },
  A2: {
    level: 'A2',
    label: 'A2 · Élémentaire',
    subtitle: 'Usuel',
    summary:
      'Passé composé et imparfait, pronoms compléments, comparatifs et échanges courants.',
    accentColor: '#0D9488',
    subLevels: ['A2.1', 'A2.2', 'A2.3'],
  },
  B1: {
    level: 'B1',
    label: 'B1 · Intermédiaire',
    subtitle: 'Niveau seuil',
    summary:
      'Subjonctif présent, conditionnel, pronoms relatifs, discours indirect et expression d’opinion.',
    accentColor: '#2563EB',
    subLevels: ['B1.1', 'B1.2', 'B1.3'],
  },
  B2: {
    level: 'B2',
    label: 'B2 · Intermédiaire avancé',
    subtitle: 'Indépendant',
    summary:
      'Hypothèses complexes, connecteurs argumentatifs, concordance des temps et nuance stylistique.',
    accentColor: '#1E3A5F',
    subLevels: ['B2.1', 'B2.2', 'B2.3'],
  },
  C1: {
    level: 'C1',
    label: 'C1 · Autonome',
    subtitle: 'Avancé',
    summary:
      'Inversions stylistiques, ne explétif, français académique et compréhension fine de l’implicite.',
    accentColor: '#7C3AED',
    subLevels: ['C1.1', 'C1.2', 'C1.3'],
  },
  C2: {
    level: 'C2',
    label: 'C2 · Maîtrise',
    subtitle: 'Expérimenté',
    summary:
      'Temps littéraires, lexique rare, distinction des paronymes et précision rhétorique totale.',
    accentColor: '#C94A38',
    subLevels: ['C2.1', 'C2.2', 'C2.3'],
  },
};

const QUESTION_LOADERS: Record<
  SubLevelCode,
  () => Promise<{ default: BankQuestion[] }>
> = {
  'A1.1': () => import('./a1/a1-1.json') as Promise<{ default: BankQuestion[] }>,
  'A1.2': () => import('./a1/a1-2.json') as Promise<{ default: BankQuestion[] }>,
  'A1.3': () => import('./a1/a1-3.json') as Promise<{ default: BankQuestion[] }>,
  'A2.1': () => import('./a2/a2-1.json') as Promise<{ default: BankQuestion[] }>,
  'A2.2': () => import('./a2/a2-2.json') as Promise<{ default: BankQuestion[] }>,
  'A2.3': () => import('./a2/a2-3.json') as Promise<{ default: BankQuestion[] }>,
  'B1.1': () => import('./b1/b1-1.json') as Promise<{ default: BankQuestion[] }>,
  'B1.2': () => import('./b1/b1-2.json') as Promise<{ default: BankQuestion[] }>,
  'B1.3': () => import('./b1/b1-3.json') as Promise<{ default: BankQuestion[] }>,
  'B2.1': () => import('./b2/b2-1.json') as Promise<{ default: BankQuestion[] }>,
  'B2.2': () => import('./b2/b2-2.json') as Promise<{ default: BankQuestion[] }>,
  'B2.3': () => import('./b2/b2-3.json') as Promise<{ default: BankQuestion[] }>,
  'C1.1': () => import('./c1/c1-1.json') as Promise<{ default: BankQuestion[] }>,
  'C1.2': () => import('./c1/c1-2.json') as Promise<{ default: BankQuestion[] }>,
  'C1.3': () => import('./c1/c1-3.json') as Promise<{ default: BankQuestion[] }>,
  'C2.1': () => import('./c2/c2-1.json') as Promise<{ default: BankQuestion[] }>,
  'C2.2': () => import('./c2/c2-2.json') as Promise<{ default: BankQuestion[] }>,
  'C2.3': () => import('./c2/c2-3.json') as Promise<{ default: BankQuestion[] }>,
};

export async function loadSubLevelQuestions(
  subLevel: SubLevelCode
): Promise<BankQuestion[]> {
  const mod = await QUESTION_LOADERS[subLevel]();
  return mod.default;
}

export async function loadMainLevelQuestions(
  mainLevel: MainCEFRLevel
): Promise<BankQuestion[]> {
  const subLevels = MAIN_LEVEL_META[mainLevel].subLevels;
  const chunks = await Promise.all(subLevels.map((s) => loadSubLevelQuestions(s)));
  return chunks.flat();
}

export const TOTAL_PLACEMENT_POOL_SIZE = 1800;
