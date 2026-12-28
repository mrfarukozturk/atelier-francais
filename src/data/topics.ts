import { Topic } from '../types/quiz';
import { COMMON_VERBS_500 } from './commonVerbs500';

export const PACKAGE_TOPICS: Topic[] = [
  {
    id: 'paket-1-50',
    title: 'Pack 1 : Les 50 verbes essentiels (1–50)',
    frenchSubtitle: 'Les 50 verbes les plus fréquents',
    description:
      'Banque complète couvrant toutes les constructions prépositionnelles des 50 premiers verbes.',
    level: 'A1',
    accentColor: '#1E3A5F',
    iconKey: 'verbs',
    packageTag: 'Lot 1',
  },
  {
    id: 'paket-51-100',
    title: 'Pack 2 : Vie quotidienne et actions (51–100)',
    frenchSubtitle: 'Les verbes fréquents de 51 à 100',
    description:
      'Banque complète couvrant toutes les constructions prépositionnelles des verbes 51 à 100.',
    level: 'A1',
    accentColor: '#0F766E',
    iconKey: 'verbs',
    packageTag: 'Lot 2',
  },
  {
    id: 'paket-1-100',
    title: 'Pack global : Les 100 verbes clés (1–100)',
    frenchSubtitle: 'Tous les exercices des lots 1 et 2 réunis',
    description:
      'Entraînement transversal sur l’ensemble des 100 premiers verbes fondamentaux du français.',
    level: 'A1',
    accentColor: '#1D4ED8',
    iconKey: 'verbs',
    packageTag: 'Lots 1–2',
  },
  {
    id: 'prep-contrast',
    title: 'Verbes à prépositions variables',
    frenchSubtitle: 'penser à / de · parler à / de · croire à / en',
    description:
      'Exercices ciblés sur les verbes qui changent de préposition et de sens selon le contexte.',
    level: 'A2',
    accentColor: '#2563EB',
    iconKey: 'tense',
    packageTag: 'Contrastes',
  },
  {
    id: 'prep-a',
    title: 'Constructions avec « à »',
    frenchSubtitle: 'à / au / aux + nom ou infinitif',
    description:
      'Maîtriser les compléments indirects, destinations et tournures en « à + infinitif ».',
    level: 'A1',
    accentColor: '#0D9488',
    iconKey: 'greeting',
    packageTag: 'Prép. : à',
  },
  {
    id: 'prep-de',
    title: 'Constructions avec « de »',
    frenchSubtitle: 'de / du / d’ + nom ou infinitif',
    description:
      'Origine, contenu, séparation et tournures verbales suivies de « de ».',
    level: 'A1',
    accentColor: '#7C3AED',
    iconKey: 'articles',
    packageTag: 'Prép. : de',
  },
  {
    id: 'prep-zero',
    title: 'Constructions directes (Ø) et pièges',
    frenchSubtitle: 'écouter Ø · attendre Ø · regarder Ø · vouloir Ø',
    description:
      'Éviter d’ajouter une préposition là où le français utilise un complément direct.',
    level: 'A1',
    accentColor: '#C94A38',
    iconKey: 'vocabulary',
    packageTag: 'Direct Ø',
  },
  {
    id: 'prep-place-other',
    title: 'Lieu, direction et autres prépositions',
    frenchSubtitle: 'en · chez · dans · sur · pour · avec · par',
    description:
      'Pays, lieux fermés, personnes (chez), but, moyen et accompagnement.',
    level: 'A2',
    accentColor: '#D97706',
    iconKey: 'past',
    packageTag: 'Autres prép.',
  },
];

function getVerbColor(group: string): string {
  if (group.startsWith('1.')) return '#2563EB';
  if (group.startsWith('2.')) return '#0D9488';
  return '#7C3AED';
}

function formatVerbGroupFr(group: string): string {
  if (group.startsWith('1.')) return '1er groupe (-er)';
  if (group.startsWith('2.')) return '2e groupe (-ir)';
  return '3e groupe (irrégulier)';
}

export const VERB_TOPICS: Topic[] = COMMON_VERBS_500.map((verb) => ({
  id: `verb-${String(verb.rank).padStart(2, '0')}`,
  title: `#${verb.rank} · ${verb.infinitive}`,
  frenchSubtitle: `${formatVerbGroupFr(verb.group)} · aux. ${verb.auxiliary}`,
  description: `Sens (TR) : ${verb.turkish}`,
  level: verb.level,
  accentColor: getVerbColor(verb.group),
  iconKey: 'verbs',
  verbRank: verb.rank,
  verbGroup: verb.group,
  auxiliary: verb.auxiliary,
}));

export const ALL_TOPICS_REGISTRY: Topic[] = [
  ...PACKAGE_TOPICS,
  ...VERB_TOPICS,
];
