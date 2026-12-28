import { Question } from '../types/quiz';
import { BATCH1_01_10 } from './questions/batch1_01_10';
import { BATCH1_11_20 } from './questions/batch1_11_20';
import { BATCH1_21_30 } from './questions/batch1_21_30';
import { BATCH1_31_40 } from './questions/batch1_31_40';
import { BATCH1_41_50 } from './questions/batch1_41_50';
import { BATCH2_51_60 } from './questions/batch2_51_60';
import { BATCH2_61_70 } from './questions/batch2_61_70';
import { BATCH2_71_80 } from './questions/batch2_71_80';
import { BATCH2_81_90 } from './questions/batch2_81_90';
import { BATCH2_91_100 } from './questions/batch2_91_100';

/**
 * Gerçek soru havuzu.
 * Parti 1 (1-50) ve Parti 2 (51-100): İlk 100 temel Fransızca fiil için duruma göre
 * edat kullanımını sınayan fiil başına 10'ar soru (toplam 1000 soru).
 */
export const QUESTION_BANK: Question[] = [
  ...BATCH1_01_10,
  ...BATCH1_11_20,
  ...BATCH1_21_30,
  ...BATCH1_31_40,
  ...BATCH1_41_50,
  ...BATCH2_51_60,
  ...BATCH2_61_70,
  ...BATCH2_71_80,
  ...BATCH2_81_90,
  ...BATCH2_91_100,
];
