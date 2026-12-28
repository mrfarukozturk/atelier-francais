export type VerbGroup = '1. Grup (-er)' | '2. Grup (-ir)' | '3. Grup (Düzensiz)';
export type VerbAuxiliary = 'avoir' | 'être' | 'avoir / être';
export type VerbCEFRLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface CommonVerb {
  rank: number;
  infinitive: string;
  turkish: string;
  group: VerbGroup;
  auxiliary: VerbAuxiliary;
  level: VerbCEFRLevel;
}

/**
 * Fransızcada en sık kullanılan 500 fiil listesi (frekans ve seviye sırasıyla).
 */
export const COMMON_VERBS_500: CommonVerb[] = [
  {
    "rank": 1,
    "infinitive": "être",
    "turkish": "olmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 2,
    "infinitive": "avoir",
    "turkish": "sahip olmak / var olmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 3,
    "infinitive": "faire",
    "turkish": "yapmak / etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 4,
    "infinitive": "aller",
    "turkish": "gitmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 5,
    "infinitive": "dire",
    "turkish": "söylemek / demek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 6,
    "infinitive": "pouvoir",
    "turkish": "yapabilmek / -ebilmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 7,
    "infinitive": "vouloir",
    "turkish": "istemek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 8,
    "infinitive": "savoir",
    "turkish": "bilmek (bilgi, beceri)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 9,
    "infinitive": "voir",
    "turkish": "görmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 10,
    "infinitive": "devoir",
    "turkish": "zorunda olmak / borçlu olmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 11,
    "infinitive": "venir",
    "turkish": "gelmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 12,
    "infinitive": "prendre",
    "turkish": "almak / binmek (taşıta)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 13,
    "infinitive": "parler",
    "turkish": "konuşmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 14,
    "infinitive": "aimer",
    "turkish": "sevmek / hoşlanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 15,
    "infinitive": "donner",
    "turkish": "vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 16,
    "infinitive": "mettre",
    "turkish": "koymak / giymek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 17,
    "infinitive": "passer",
    "turkish": "geçmek / zaman geçirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir / être",
    "level": "A1"
  },
  {
    "rank": 18,
    "infinitive": "regarder",
    "turkish": "bakmak / izlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 19,
    "infinitive": "trouver",
    "turkish": "bulmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 20,
    "infinitive": "demander",
    "turkish": "sormak / istemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 21,
    "infinitive": "penser",
    "turkish": "düşünmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 22,
    "infinitive": "croire",
    "turkish": "inanmak / sanmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 23,
    "infinitive": "connaître",
    "turkish": "tanımak / bilmek (kişi, yer)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 24,
    "infinitive": "arriver",
    "turkish": "varmak / ulaşmak / meydana gelmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 25,
    "infinitive": "partir",
    "turkish": "yola çıkmak / ayrılmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 26,
    "infinitive": "rester",
    "turkish": "kalmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 27,
    "infinitive": "falloir",
    "turkish": "gerekmek (il faut)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 28,
    "infinitive": "comprendre",
    "turkish": "anlamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 29,
    "infinitive": "entendre",
    "turkish": "duymak / işitmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 30,
    "infinitive": "écouter",
    "turkish": "dinlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 31,
    "infinitive": "attendre",
    "turkish": "beklemek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 32,
    "infinitive": "sortir",
    "turkish": "dışarı çıkmak / çıkarmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir / être",
    "level": "A1"
  },
  {
    "rank": 33,
    "infinitive": "entrer",
    "turkish": "girmek / içeri sokmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir / être",
    "level": "A1"
  },
  {
    "rank": 34,
    "infinitive": "monter",
    "turkish": "yukarı çıkmak / binmek / çıkarmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir / être",
    "level": "A1"
  },
  {
    "rank": 35,
    "infinitive": "descendre",
    "turkish": "inmek / indirmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir / être",
    "level": "A1"
  },
  {
    "rank": 36,
    "infinitive": "tomber",
    "turkish": "düşmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 37,
    "infinitive": "revenir",
    "turkish": "geri gelmek / dönmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 38,
    "infinitive": "devenir",
    "turkish": "haline gelmek / dönüşmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 39,
    "infinitive": "tenir",
    "turkish": "tutmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 40,
    "infinitive": "porter",
    "turkish": "taşımak / giymek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 41,
    "infinitive": "laisser",
    "turkish": "bırakmak / izin vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 42,
    "infinitive": "appeler",
    "turkish": "çağırmak / telefonla aramak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 43,
    "infinitive": "s’appeler",
    "turkish": "adı ... olmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 44,
    "infinitive": "vivre",
    "turkish": "yaşamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 45,
    "infinitive": "habiter",
    "turkish": "oturmak / ikamet etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 46,
    "infinitive": "travailler",
    "turkish": "çalışmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 47,
    "infinitive": "étudier",
    "turkish": "ders çalışmak / öğrenim görmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 48,
    "infinitive": "apprendre",
    "turkish": "öğrenmek / öğretmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 49,
    "infinitive": "lire",
    "turkish": "okumak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 50,
    "infinitive": "écrire",
    "turkish": "yazmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 51,
    "infinitive": "manger",
    "turkish": "yemek yemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 52,
    "infinitive": "boire",
    "turkish": "içmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 53,
    "infinitive": "dormir",
    "turkish": "uyumak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 54,
    "infinitive": "se lever",
    "turkish": "kalkmak (yataktan / ayağa)",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 55,
    "infinitive": "se coucher",
    "turkish": "yatmak / uyumaya gitmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 56,
    "infinitive": "commencer",
    "turkish": "başlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 57,
    "infinitive": "finir",
    "turkish": "bitirmek / bitmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 58,
    "infinitive": "terminer",
    "turkish": "tamamlamak / sona erdirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 59,
    "infinitive": "continuer",
    "turkish": "devam etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 60,
    "infinitive": "arrêter",
    "turkish": "durdurmak / bırakmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 61,
    "infinitive": "chercher",
    "turkish": "aramak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 62,
    "infinitive": "acheter",
    "turkish": "satın almak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 63,
    "infinitive": "vendre",
    "turkish": "satmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 64,
    "infinitive": "payer",
    "turkish": "ödemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 65,
    "infinitive": "coûter",
    "turkish": "tutmak (fiyat) / mal olmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 66,
    "infinitive": "ouvrir",
    "turkish": "açmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 67,
    "infinitive": "fermer",
    "turkish": "kapatmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 68,
    "infinitive": "jouer",
    "turkish": "oynamak / çalmak (enstrüman)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 69,
    "infinitive": "marcher",
    "turkish": "yürümek / çalışmak (cihaz)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 70,
    "infinitive": "courir",
    "turkish": "koşmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 71,
    "infinitive": "voyager",
    "turkish": "seyahat etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 72,
    "infinitive": "aider",
    "turkish": "yardım etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 73,
    "infinitive": "montrer",
    "turkish": "göstermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 74,
    "infinitive": "présenter",
    "turkish": "sunmak / tanıtmak / tanıştırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 75,
    "infinitive": "expliquer",
    "turkish": "açıklamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 76,
    "infinitive": "répondre",
    "turkish": "cevap vermek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 77,
    "infinitive": "répéter",
    "turkish": "tekrar etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 78,
    "infinitive": "oublier",
    "turkish": "unutmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 79,
    "infinitive": "se souvenir",
    "turkish": "hatırlamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 80,
    "infinitive": "choisir",
    "turkish": "seçmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 81,
    "infinitive": "changer",
    "turkish": "değiştirmek / değişmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 82,
    "infinitive": "envoyer",
    "turkish": "göndermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 83,
    "infinitive": "recevoir",
    "turkish": "almak (mektup, paket, misafir)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 84,
    "infinitive": "utiliser",
    "turkish": "kullanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 85,
    "infinitive": "servir",
    "turkish": "hizmet etmek / servis yapmak / işe yaramak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 86,
    "infinitive": "essayer",
    "turkish": "denemek / çabalamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 87,
    "infinitive": "préférer",
    "turkish": "tercih etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 88,
    "infinitive": "adorer",
    "turkish": "bayılmak / çok sevmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 89,
    "infinitive": "détester",
    "turkish": "nefret etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 90,
    "infinitive": "espérer",
    "turkish": "ummak / ümit etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 91,
    "infinitive": "sentir",
    "turkish": "hissetmek / koklamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 92,
    "infinitive": "sembler",
    "turkish": "gibi görünmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 93,
    "infinitive": "paraître",
    "turkish": "görünmek / yayımlanmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 94,
    "infinitive": "suivre",
    "turkish": "takip etmek / izlemek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 95,
    "infinitive": "conduire",
    "turkish": "araba sürmek / yönlendirmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 96,
    "infinitive": "retourner",
    "turkish": "geri dönmek / çevirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir / être",
    "level": "A1"
  },
  {
    "rank": 97,
    "infinitive": "rentrer",
    "turkish": "eve dönmek / içeri sokmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir / être",
    "level": "A1"
  },
  {
    "rank": 98,
    "infinitive": "naître",
    "turkish": "doğmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 99,
    "infinitive": "mourir",
    "turkish": "ölmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 100,
    "infinitive": "saluer",
    "turkish": "selamlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 101,
    "infinitive": "remercier",
    "turkish": "teşekkür etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 102,
    "infinitive": "excuser",
    "turkish": "affetmek / mazur görmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 103,
    "infinitive": "déjeuner",
    "turkish": "öğle yemeği yemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 104,
    "infinitive": "dîner",
    "turkish": "akşam yemeği yemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 105,
    "infinitive": "cuisiner",
    "turkish": "yemek pişirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 106,
    "infinitive": "préparer",
    "turkish": "hazırlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 107,
    "infinitive": "couper",
    "turkish": "kesmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 108,
    "infinitive": "se réveiller",
    "turkish": "uyanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 109,
    "infinitive": "se laver",
    "turkish": "yıkanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 110,
    "infinitive": "se doucher",
    "turkish": "duş almak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 111,
    "infinitive": "s’habiller",
    "turkish": "giyinmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 112,
    "infinitive": "se brosser",
    "turkish": "fırçalamak (diş, saç)",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 113,
    "infinitive": "se reposer",
    "turkish": "dinlenmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 114,
    "infinitive": "se promener",
    "turkish": "yürüyüş yapmak / gezmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 115,
    "infinitive": "se dépêcher",
    "turkish": "acele etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 116,
    "infinitive": "s’asseoir",
    "turkish": "oturmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 117,
    "infinitive": "s’amuser",
    "turkish": "eğlenmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A1"
  },
  {
    "rank": 118,
    "infinitive": "s’endormir",
    "turkish": "uykuya dalmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 119,
    "infinitive": "nettoyer",
    "turkish": "temizlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 120,
    "infinitive": "laver",
    "turkish": "yıkamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 121,
    "infinitive": "ranger",
    "turkish": "toplamak / düzenlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 122,
    "infinitive": "sécher",
    "turkish": "kurutmak / kurumak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 123,
    "infinitive": "repasser",
    "turkish": "ütülemek / tekrar geçmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir / être",
    "level": "A2"
  },
  {
    "rank": 124,
    "infinitive": "essuyer",
    "turkish": "silmek / kurulamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 125,
    "infinitive": "allumer",
    "turkish": "yakmak / açmak (ışık, cihaz)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 126,
    "infinitive": "éteindre",
    "turkish": "söndürmek / kapatmak (ışık, cihaz)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 127,
    "infinitive": "rencontrer",
    "turkish": "tanışmak / buluşmak / rastlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 128,
    "infinitive": "retrouver",
    "turkish": "yeniden bulmak / buluşmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 129,
    "infinitive": "inviter",
    "turkish": "davet etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 130,
    "infinitive": "visiter",
    "turkish": "ziyaret etmek (yer, müze)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 131,
    "infinitive": "accueillir",
    "turkish": "karşılamak / ağırlamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 132,
    "infinitive": "accompagner",
    "turkish": "eşlik etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 133,
    "infinitive": "quitter",
    "turkish": "ayrılmak / terk etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 134,
    "infinitive": "embrasser",
    "turkish": "öpmek / kucaklamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 135,
    "infinitive": "se marier",
    "turkish": "evlenmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 136,
    "infinitive": "divorcer",
    "turkish": "boşanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 137,
    "infinitive": "partager",
    "turkish": "paylaşmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 138,
    "infinitive": "prêter",
    "turkish": "ödünç vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 139,
    "infinitive": "emprunter",
    "turkish": "ödünç almak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 140,
    "infinitive": "rendre",
    "turkish": "geri vermek / iade etmek / kılmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 141,
    "infinitive": "offrir",
    "turkish": "hediye etmek / teklif etmek / sunmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 142,
    "infinitive": "accepter",
    "turkish": "kabul etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 143,
    "infinitive": "refuser",
    "turkish": "reddetmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 144,
    "infinitive": "promettre",
    "turkish": "söz vermek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 145,
    "infinitive": "conseiller",
    "turkish": "tavsiye etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 146,
    "infinitive": "recommander",
    "turkish": "önermek / tavsiye etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 147,
    "infinitive": "féliciter",
    "turkish": "tebrik etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 148,
    "infinitive": "rire",
    "turkish": "gülmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 149,
    "infinitive": "sourire",
    "turkish": "gülümsemek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 150,
    "infinitive": "pleurer",
    "turkish": "ağlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 151,
    "infinitive": "crier",
    "turkish": "bağırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 152,
    "infinitive": "chanter",
    "turkish": "şarkı söylemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 153,
    "infinitive": "danser",
    "turkish": "dans etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 154,
    "infinitive": "dessiner",
    "turkish": "çizmek / resim yapmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 155,
    "infinitive": "peindre",
    "turkish": "boyamak / tablo yapmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 156,
    "infinitive": "photographier",
    "turkish": "fotoğraf çekmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 157,
    "infinitive": "téléphoner",
    "turkish": "telefon etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 158,
    "infinitive": "raconter",
    "turkish": "anlatmak (hikaye, olay)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 159,
    "infinitive": "bavarder",
    "turkish": "sohbet etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 160,
    "infinitive": "discuter",
    "turkish": "tartışmak / görüşmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 161,
    "infinitive": "proposer",
    "turkish": "teklif etmek / önermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 162,
    "infinitive": "perdre",
    "turkish": "kaybetmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 163,
    "infinitive": "gagner",
    "turkish": "kazanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 164,
    "infinitive": "nager",
    "turkish": "yüzmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 165,
    "infinitive": "tourner",
    "turkish": "dönmek / çevirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 166,
    "infinitive": "réserver",
    "turkish": "rezerve etmek / ayırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 167,
    "infinitive": "commander",
    "turkish": "sipariş vermek / yönetmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 168,
    "infinitive": "pleuvoir",
    "turkish": "yağmur yağmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 169,
    "infinitive": "neiger",
    "turkish": "kar yağmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 170,
    "infinitive": "apporter",
    "turkish": "getirmek (nesne)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 171,
    "infinitive": "emporter",
    "turkish": "götürmek (nesne)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 172,
    "infinitive": "amener",
    "turkish": "getirmek (kişi, canlı)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 173,
    "infinitive": "emmener",
    "turkish": "götürmek (kişi, canlı)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 174,
    "infinitive": "ramener",
    "turkish": "geri getirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 175,
    "infinitive": "lever",
    "turkish": "kaldırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 176,
    "infinitive": "réveiller",
    "turkish": "uyandırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 177,
    "infinitive": "déranger",
    "turkish": "rahatsız etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 178,
    "infinitive": "arranger",
    "turkish": "düzenlemek / ayarlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 179,
    "infinitive": "épeler",
    "turkish": "hecelemek / harf harf kodlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A1"
  },
  {
    "rank": 180,
    "infinitive": "prononcer",
    "turkish": "telaffuz etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 181,
    "infinitive": "traduire",
    "turkish": "çevirmek / tercüme etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 182,
    "infinitive": "enseigner",
    "turkish": "öğretmek / ders vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 183,
    "infinitive": "corriger",
    "turkish": "düzeltmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 184,
    "infinitive": "vérifier",
    "turkish": "kontrol etmek / doğrulamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 185,
    "infinitive": "compter",
    "turkish": "saymak / güvenmek / niyetlenmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 186,
    "infinitive": "calculer",
    "turkish": "hesaplamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 187,
    "infinitive": "réussir",
    "turkish": "başarmak / sınavı geçmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 188,
    "infinitive": "réviser",
    "turkish": "gözden geçirmek / tekrarlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 189,
    "infinitive": "pratiquer",
    "turkish": "pratik yapmak / uygulamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 190,
    "infinitive": "noter",
    "turkish": "not almak / not vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 191,
    "infinitive": "copier",
    "turkish": "kopyalamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 192,
    "infinitive": "effacer",
    "turkish": "silmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 193,
    "infinitive": "découvrir",
    "turkish": "keşfetmek / ortaya çıkarmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 194,
    "infinitive": "inventer",
    "turkish": "icat etmek / uydurmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 195,
    "infinitive": "créer",
    "turkish": "yaratmak / oluşturmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 196,
    "infinitive": "construire",
    "turkish": "inşa etmek / kurmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 197,
    "infinitive": "réparer",
    "turkish": "tamir etmek / onarmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 198,
    "infinitive": "casser",
    "turkish": "kırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 199,
    "infinitive": "réfléchir",
    "turkish": "derin düşünmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 200,
    "infinitive": "imaginer",
    "turkish": "hayal etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 201,
    "infinitive": "deviner",
    "turkish": "tahmin etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 202,
    "infinitive": "décider",
    "turkish": "karar vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 203,
    "infinitive": "s’inquiéter",
    "turkish": "endişelenmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 204,
    "infinitive": "regretter",
    "turkish": "pişman olmak / üzülmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 205,
    "infinitive": "se fâcher",
    "turkish": "kızmak / küsmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 206,
    "infinitive": "s’énerver",
    "turkish": "sinirlenmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 207,
    "infinitive": "s’ennuyer",
    "turkish": "canı sıkılmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 208,
    "infinitive": "se calmer",
    "turkish": "sakinleşmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 209,
    "infinitive": "se taire",
    "turkish": "susmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 210,
    "infinitive": "plaire",
    "turkish": "hoşuna gitmek / beğenilmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 211,
    "infinitive": "manquer",
    "turkish": "eksik olmak / özlemek / kaçırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 212,
    "infinitive": "intéresser",
    "turkish": "ilgisini çekmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 213,
    "infinitive": "surprendre",
    "turkish": "şaşırtmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 214,
    "infinitive": "soigner",
    "turkish": "tedavi etmek / özen göstermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 215,
    "infinitive": "fatiguer",
    "turkish": "yormak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 216,
    "infinitive": "tirer",
    "turkish": "çekmek / ateş etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 217,
    "infinitive": "pousser",
    "turkish": "itmek / büyümek (bitki)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 218,
    "infinitive": "jeter",
    "turkish": "atmak / fırlatmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 219,
    "infinitive": "lancer",
    "turkish": "fırlatmak / başlatmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 220,
    "infinitive": "attraper",
    "turkish": "yakalamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 221,
    "infinitive": "ramasser",
    "turkish": "yerden toplamak / kaldırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 222,
    "infinitive": "poser",
    "turkish": "koymak / sormak (soru)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 223,
    "infinitive": "placer",
    "turkish": "yerleştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 224,
    "infinitive": "installer",
    "turkish": "kurmak / yerleştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 225,
    "infinitive": "enlever",
    "turkish": "çıkarmak / kaldırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 226,
    "infinitive": "ajouter",
    "turkish": "eklemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 227,
    "infinitive": "remplir",
    "turkish": "doldurmak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 228,
    "infinitive": "vider",
    "turkish": "boşaltmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 229,
    "infinitive": "verser",
    "turkish": "dökmek / yatırmak (para)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 230,
    "infinitive": "mélanger",
    "turkish": "karıştırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 231,
    "infinitive": "chauffer",
    "turkish": "ısıtmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 232,
    "infinitive": "cuire",
    "turkish": "pişmek / pişirmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 233,
    "infinitive": "griller",
    "turkish": "ızgara yapmak / kızartmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 234,
    "infinitive": "goûter",
    "turkish": "tatmak / atıştırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 235,
    "infinitive": "couvrir",
    "turkish": "örtmek / kaplamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 236,
    "infinitive": "cacher",
    "turkish": "saklamak / gizlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 237,
    "infinitive": "sauver",
    "turkish": "kurtarmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 238,
    "infinitive": "frapper",
    "turkish": "vurmak / çalmak (kapı)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 239,
    "infinitive": "toucher",
    "turkish": "dokunmak / etkilemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 240,
    "infinitive": "coller",
    "turkish": "yapıştırmak / yapışmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 241,
    "infinitive": "planter",
    "turkish": "dikmek (bitki, ağaç)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 242,
    "infinitive": "arroser",
    "turkish": "sulamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 243,
    "infinitive": "sauter",
    "turkish": "zıplamak / atlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 244,
    "infinitive": "grimper",
    "turkish": "tırmanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 245,
    "infinitive": "voler",
    "turkish": "uçmak / çalmak (hırsızlık)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 246,
    "infinitive": "rouler",
    "turkish": "tekerlekle gitmek / yuvarlanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 247,
    "infinitive": "traverser",
    "turkish": "karşıdan karşıya geçmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 248,
    "infinitive": "avancer",
    "turkish": "ilerlemek / öne sürmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 249,
    "infinitive": "garer",
    "turkish": "park etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 250,
    "infinitive": "annuler",
    "turkish": "iptal etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 251,
    "infinitive": "confirmer",
    "turkish": "onaylamak / doğrulamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 252,
    "infinitive": "louer",
    "turkish": "kiralamak / övmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 253,
    "infinitive": "déménager",
    "turkish": "taşınmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 254,
    "infinitive": "se perdre",
    "turkish": "kaybolmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 255,
    "infinitive": "briller",
    "turkish": "parlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 256,
    "infinitive": "grandir",
    "turkish": "büyümek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 257,
    "infinitive": "grossir",
    "turkish": "kilo almak / büyümek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 258,
    "infinitive": "maigrir",
    "turkish": "zayıflamak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 259,
    "infinitive": "respirer",
    "turkish": "nefes almak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 260,
    "infinitive": "comparer",
    "turkish": "karşılaştırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 261,
    "infinitive": "décrire",
    "turkish": "tasvir etmek / betimlemek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 262,
    "infinitive": "indiquer",
    "turkish": "göstermek / belirtmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 263,
    "infinitive": "remarquer",
    "turkish": "fark etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 264,
    "infinitive": "exister",
    "turkish": "var olmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 265,
    "infinitive": "durer",
    "turkish": "sürmek (zaman)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 266,
    "infinitive": "livrer",
    "turkish": "teslim etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 267,
    "infinitive": "économiser",
    "turkish": "tasarruf etmek / biriktirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 268,
    "infinitive": "dépenser",
    "turkish": "harcamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 269,
    "infinitive": "signer",
    "turkish": "imzalamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 270,
    "infinitive": "participer",
    "turkish": "katılmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 271,
    "infinitive": "organiser",
    "turkish": "düzenlemek / organize etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 272,
    "infinitive": "connecter",
    "turkish": "bağlamak / bağlanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 273,
    "infinitive": "télécharger",
    "turkish": "indirmek (dosya)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 274,
    "infinitive": "supprimer",
    "turkish": "silmek / kaldırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 275,
    "infinitive": "enregistrer",
    "turkish": "kaydetmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 276,
    "infinitive": "imprimer",
    "turkish": "yazdırmak / basmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 277,
    "infinitive": "sonner",
    "turkish": "çalmak (zil, telefon)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 278,
    "infinitive": "respecter",
    "turkish": "saygı duymak / uymak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 279,
    "infinitive": "interdire",
    "turkish": "yasaklamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 280,
    "infinitive": "permettre",
    "turkish": "olanak sağlamak / izin vermek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 281,
    "infinitive": "pardonner",
    "turkish": "affetmek / bağışlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 282,
    "infinitive": "mentir",
    "turkish": "yalan söylemek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 283,
    "infinitive": "applaudir",
    "turkish": "alkışlamak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 284,
    "infinitive": "inscrire",
    "turkish": "kaydetmek / yazdırmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 285,
    "infinitive": "s’inscrire",
    "turkish": "kayıt olmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 286,
    "infinitive": "s’occuper",
    "turkish": "ilgilenmek / meşgul olmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 287,
    "infinitive": "se tromper",
    "turkish": "yanılmak / hata yapmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 288,
    "infinitive": "se disputer",
    "turkish": "tartışmak / kavga etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 289,
    "infinitive": "se battre",
    "turkish": "dövüşmek / mücadele etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 290,
    "infinitive": "rêver",
    "turkish": "rüya görmek / hayal kurmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 291,
    "infinitive": "souhaiter",
    "turkish": "dilemek / arzu etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 292,
    "infinitive": "profiter",
    "turkish": "yararlanmak / tadını çıkarmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 293,
    "infinitive": "éviter",
    "turkish": "kaçınmak / önlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 294,
    "infinitive": "échanger",
    "turkish": "değiş tokuş etmek / takas etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 295,
    "infinitive": "transporter",
    "turkish": "taşımak / nakletmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 296,
    "infinitive": "déposer",
    "turkish": "bırakmak / yatırmak (para) / indirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 297,
    "infinitive": "célébrer",
    "turkish": "kutlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 298,
    "infinitive": "fêter",
    "turkish": "kutlamak (bayram, doğum günü)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 299,
    "infinitive": "admirer",
    "turkish": "hayran olmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 300,
    "infinitive": "tester",
    "turkish": "test etmek / denemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 301,
    "infinitive": "annoncer",
    "turkish": "duyurmak / ilan etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 302,
    "infinitive": "bouger",
    "turkish": "kıpırdamak / hareket etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 303,
    "infinitive": "se détendre",
    "turkish": "rahatlamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 304,
    "infinitive": "s’entraîner",
    "turkish": "antrenman yapmak / alıştırma yapmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "A2"
  },
  {
    "rank": 305,
    "infinitive": "fonctionner",
    "turkish": "çalışmak / işlemek (makine, sistem)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 306,
    "infinitive": "démarrer",
    "turkish": "çalıştırmak / yola çıkmak / başlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 307,
    "infinitive": "baisser",
    "turkish": "indirmek / azaltmak / eğmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 308,
    "infinitive": "ressembler",
    "turkish": "benzemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 309,
    "infinitive": "rappeler",
    "turkish": "geri aramak / hatırlatmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 310,
    "infinitive": "se rappeler",
    "turkish": "hatırlamak (bir şeyi)",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 311,
    "infinitive": "brûler",
    "turkish": "yakmak / yanmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 312,
    "infinitive": "tuer",
    "turkish": "öldürmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 313,
    "infinitive": "communiquer",
    "turkish": "iletişim kurmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 314,
    "infinitive": "contacter",
    "turkish": "iletişime geçmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 315,
    "infinitive": "charger",
    "turkish": "yüklemek / görevlendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 316,
    "infinitive": "compléter",
    "turkish": "tamamlamak / doldurmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 317,
    "infinitive": "appuyer",
    "turkish": "basmak (düğme) / desteklemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 318,
    "infinitive": "craindre",
    "turkish": "korkmak / çekinmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 319,
    "infinitive": "étonner",
    "turkish": "hayrete düşürmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 320,
    "infinitive": "rassurer",
    "turkish": "rahatlatmak / güven vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 321,
    "infinitive": "soulager",
    "turkish": "hafifletmek / rahatlatmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 322,
    "infinitive": "souffrir",
    "turkish": "acı çekmek / katlanmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 323,
    "infinitive": "guérir",
    "turkish": "iyileşmek / iyileştirmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 324,
    "infinitive": "blesser",
    "turkish": "yaralamak / incitmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 325,
    "infinitive": "mesurer",
    "turkish": "ölçmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 326,
    "infinitive": "peser",
    "turkish": "tartmak / ağırlığında olmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "A2"
  },
  {
    "rank": 327,
    "infinitive": "échouer",
    "turkish": "başarısız olmak / kalmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 328,
    "infinitive": "mémoriser",
    "turkish": "ezberlemek / hafızaya almak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 329,
    "infinitive": "maîtriser",
    "turkish": "hakim olmak / ustalaşmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 330,
    "infinitive": "progresser",
    "turkish": "ilerlemek / gelişmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 331,
    "infinitive": "améliorer",
    "turkish": "iyileştirmek / geliştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 332,
    "infinitive": "souligner",
    "turkish": "altını çizmek / vurgulamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 333,
    "infinitive": "détruire",
    "turkish": "yıkmak / yok etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 334,
    "infinitive": "abîmer",
    "turkish": "bozmak / zarar vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 335,
    "infinitive": "hésiter",
    "turkish": "tereddüt etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 336,
    "infinitive": "déplacer",
    "turkish": "yerini değiştirmek / taşımak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 337,
    "infinitive": "retirer",
    "turkish": "geri çekmek / para çekmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 338,
    "infinitive": "bouillir",
    "turkish": "kaynamak / kaynatmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 339,
    "infinitive": "refroidir",
    "turkish": "soğutmak / soğumak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 340,
    "infinitive": "protéger",
    "turkish": "korumak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 341,
    "infinitive": "défendre",
    "turkish": "savunmak / yasaklamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 342,
    "infinitive": "attaquer",
    "turkish": "saldırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 343,
    "infinitive": "battre",
    "turkish": "yenmek / dövmek / çarpmak (kalp)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 344,
    "infinitive": "lutter",
    "turkish": "mücadele etmek / savaşmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 345,
    "infinitive": "serrer",
    "turkish": "sıkmak / el sıkışmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 346,
    "infinitive": "attacher",
    "turkish": "bağlamak / tutturmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 347,
    "infinitive": "cueillir",
    "turkish": "toplamak (meyve, çiçek)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 348,
    "infinitive": "saisir",
    "turkish": "kavramak / yakalamak / veri girmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 349,
    "infinitive": "lâcher",
    "turkish": "bırakmak / salıvermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 350,
    "infinitive": "glisser",
    "turkish": "kaymak / kaydırmak / sürüklemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 351,
    "infinitive": "reculer",
    "turkish": "geri çekilmek / gerilemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 352,
    "infinitive": "ralentir",
    "turkish": "yavaşlamak / yavaşlatmak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 353,
    "infinitive": "accélérer",
    "turkish": "hızlanmak / hızlandırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 354,
    "infinitive": "éclairer",
    "turkish": "aydınlatmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 355,
    "infinitive": "vieillir",
    "turkish": "yaşlanmak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 356,
    "infinitive": "rougir",
    "turkish": "kızarmak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 357,
    "infinitive": "fleurir",
    "turkish": "çiçek açmak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 358,
    "infinitive": "souffler",
    "turkish": "üflemek / esmek (rüzgar)",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 359,
    "infinitive": "nourrir",
    "turkish": "beslemek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 360,
    "infinitive": "examiner",
    "turkish": "muayene etmek / incelemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 361,
    "infinitive": "analyser",
    "turkish": "analiz etmek / çözümlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 362,
    "infinitive": "distinguer",
    "turkish": "ayırt etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 363,
    "infinitive": "définir",
    "turkish": "tanımlamak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 364,
    "infinitive": "résumer",
    "turkish": "özetlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 365,
    "infinitive": "préciser",
    "turkish": "belirtmek / netleştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 366,
    "infinitive": "mentionner",
    "turkish": "bahsetmek / değinmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 367,
    "infinitive": "citer",
    "turkish": "alıntılamak / anmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 368,
    "infinitive": "signaler",
    "turkish": "bildirmek / işaret etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 369,
    "infinitive": "prouver",
    "turkish": "kanıtlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 370,
    "infinitive": "justifier",
    "turkish": "haklı çıkarmak / gerekçelendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 371,
    "infinitive": "convaincre",
    "turkish": "ikna etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 372,
    "infinitive": "douter",
    "turkish": "şüphe etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 373,
    "infinitive": "supposer",
    "turkish": "varsaymak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 374,
    "infinitive": "prévoir",
    "turkish": "öngörmek / planlamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 375,
    "infinitive": "constater",
    "turkish": "tespit etmek / gözlemlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 376,
    "infinitive": "observer",
    "turkish": "gözlemlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 377,
    "infinitive": "juger",
    "turkish": "yargılamak / değerlendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 378,
    "infinitive": "estimer",
    "turkish": "tahmin etmek / değer biçmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 379,
    "infinitive": "évaluer",
    "turkish": "değerlendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 380,
    "infinitive": "critiquer",
    "turkish": "eleştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 381,
    "infinitive": "approuver",
    "turkish": "onaylamak / uygun bulmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 382,
    "infinitive": "admettre",
    "turkish": "kabul etmek / itiraf etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 383,
    "infinitive": "reconnaître",
    "turkish": "tanımak / kabul etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 384,
    "infinitive": "insister",
    "turkish": "ısrar etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 385,
    "infinitive": "résoudre",
    "turkish": "çözmek (sorun)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 386,
    "infinitive": "exprimer",
    "turkish": "ifade etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 387,
    "infinitive": "signifier",
    "turkish": "anlamına gelmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 388,
    "infinitive": "représenter",
    "turkish": "temsil etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 389,
    "infinitive": "correspondre",
    "turkish": "karşılık gelmek / yazışmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 390,
    "infinitive": "concerner",
    "turkish": "ilgilendirmek / kapsamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 391,
    "infinitive": "dépendre",
    "turkish": "bağlı olmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 392,
    "infinitive": "appartenir",
    "turkish": "ait olmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 393,
    "infinitive": "apparaître",
    "turkish": "ortaya çıkmak / belirmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir / être",
    "level": "B1"
  },
  {
    "rank": 394,
    "infinitive": "disparaître",
    "turkish": "kaybolmak / ortadan kalkmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir / être",
    "level": "B1"
  },
  {
    "rank": 395,
    "infinitive": "suffire",
    "turkish": "yetmek / yeterli olmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 396,
    "infinitive": "valoir",
    "turkish": "değerinde olmak / değmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 397,
    "infinitive": "contenir",
    "turkish": "içermek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 398,
    "infinitive": "inclure",
    "turkish": "dahil etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 399,
    "infinitive": "produire",
    "turkish": "üretmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 400,
    "infinitive": "fournir",
    "turkish": "sağlamak / temin etmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 401,
    "infinitive": "négocier",
    "turkish": "pazarlık yapmak / müzakere etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 402,
    "infinitive": "diriger",
    "turkish": "yönetmek / yönlendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 403,
    "infinitive": "gérer",
    "turkish": "idare etmek / yönetmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 404,
    "infinitive": "obtenir",
    "turkish": "elde etmek / almak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 405,
    "infinitive": "atteindre",
    "turkish": "ulaşmak / erişmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 406,
    "infinitive": "développer",
    "turkish": "geliştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 407,
    "infinitive": "maintenir",
    "turkish": "sürdürmek / korumak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 408,
    "infinitive": "conserver",
    "turkish": "saklamak / korumak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 409,
    "infinitive": "augmenter",
    "turkish": "artmak / artırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 410,
    "infinitive": "diminuer",
    "turkish": "azalmak / azaltmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 411,
    "infinitive": "réduire",
    "turkish": "azaltmak / indirgemek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 412,
    "infinitive": "publier",
    "turkish": "yayımlamak / paylaşmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 413,
    "infinitive": "modifier",
    "turkish": "değiştirmek / düzenlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 414,
    "infinitive": "obéir",
    "turkish": "itaat etmek / uymak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 415,
    "infinitive": "autoriser",
    "turkish": "izin vermek / yetkilendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 416,
    "infinitive": "empêcher",
    "turkish": "engellemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 417,
    "infinitive": "obliger",
    "turkish": "zorlamak / mecbur bırakmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 418,
    "infinitive": "forcer",
    "turkish": "zorlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 419,
    "infinitive": "menacer",
    "turkish": "tehdit etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 420,
    "infinitive": "punir",
    "turkish": "cezalandırmak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 421,
    "infinitive": "récompenser",
    "turkish": "ödüllendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 422,
    "infinitive": "voter",
    "turkish": "oy vermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 423,
    "infinitive": "élire",
    "turkish": "seçmek (oyla)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 424,
    "infinitive": "soutenir",
    "turkish": "desteklemek / savunmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 425,
    "infinitive": "encourager",
    "turkish": "cesaretlendirmek / teşvik etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 426,
    "infinitive": "s’adapter",
    "turkish": "uyum sağlamak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 427,
    "infinitive": "s’habituer",
    "turkish": "alışmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 428,
    "infinitive": "unir",
    "turkish": "birleştirmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 429,
    "infinitive": "réunir",
    "turkish": "toplamak / bir araya getirmek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 430,
    "infinitive": "établir",
    "turkish": "kurmak / tesis etmek / belirlemek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 431,
    "infinitive": "agir",
    "turkish": "hareket etmek / davranmak",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 432,
    "infinitive": "réagir",
    "turkish": "tepki vermek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 433,
    "infinitive": "garantir",
    "turkish": "garanti etmek / güvence vermek",
    "group": "2. Grup (-ir)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 434,
    "infinitive": "apercevoir",
    "turkish": "fark etmek / gözüne ilişmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 435,
    "infinitive": "décevoir",
    "turkish": "hayal kırıklığına uğratmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 436,
    "infinitive": "concevoir",
    "turkish": "tasarlamak / kavramak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B2"
  },
  {
    "rank": 437,
    "infinitive": "fuir",
    "turkish": "kaçmak / uzak durmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 438,
    "infinitive": "parcourir",
    "turkish": "katetmek / baştan sona gezmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 439,
    "infinitive": "rejoindre",
    "turkish": "katılmak / buluşmak / yetişmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 440,
    "infinitive": "joindre",
    "turkish": "eklemek / birleştirmek / ulaşmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 441,
    "infinitive": "se plaindre",
    "turkish": "şikayet etmek / yakınmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 442,
    "infinitive": "interrompre",
    "turkish": "sözünü kesmek / yarıda kesmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 443,
    "infinitive": "conclure",
    "turkish": "sonuçlandırmak / sonuca varmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 444,
    "infinitive": "satisfaire",
    "turkish": "memnun etmek / tatmin etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 445,
    "infinitive": "se méfier",
    "turkish": "güvenmemek / sakınmak",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 446,
    "infinitive": "se moquer",
    "turkish": "alay etmek / dalga geçmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 447,
    "infinitive": "se débrouiller",
    "turkish": "başının çaresine bakmak / idare etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 448,
    "infinitive": "s’entendre",
    "turkish": "anlaşmak / iyi geçinmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 449,
    "infinitive": "se rendre",
    "turkish": "teslim olmak / gitmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 450,
    "infinitive": "parvenir",
    "turkish": "ulaşmak / başarmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 451,
    "infinitive": "intervenir",
    "turkish": "müdahale etmek / araya girmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "être",
    "level": "B1"
  },
  {
    "rank": 452,
    "infinitive": "convenir",
    "turkish": "uygun düşmek / anlaşmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir / être",
    "level": "B1"
  },
  {
    "rank": 453,
    "infinitive": "prévenir",
    "turkish": "uyarmak / önceden haber vermek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 454,
    "infinitive": "retenir",
    "turkish": "alıkoymak / aklında tutmak / ayırtmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 455,
    "infinitive": "reprendre",
    "turkish": "geri almak / yeniden başlamak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 456,
    "infinitive": "remettre",
    "turkish": "geri koymak / ertelemek / teslim etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 457,
    "infinitive": "transmettre",
    "turkish": "iletmek / aktarmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 458,
    "infinitive": "commettre",
    "turkish": "işlemek (suç, hata)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 459,
    "infinitive": "étendre",
    "turkish": "yaymak / uzatmak / sermek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 460,
    "infinitive": "confondre",
    "turkish": "karıştırmak (iki şeyi)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 461,
    "infinitive": "mériter",
    "turkish": "hak etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 462,
    "infinitive": "risquer",
    "turkish": "göze almak / tehlikeye atmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 463,
    "infinitive": "remplacer",
    "turkish": "yerini almak / değiştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 464,
    "infinitive": "informer",
    "turkish": "bilgilendirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 465,
    "infinitive": "déclarer",
    "turkish": "beyan etmek / bildirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 466,
    "infinitive": "combattre",
    "turkish": "savaşmak / mücadele etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 467,
    "infinitive": "survivre",
    "turkish": "hayatta kalmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 468,
    "infinitive": "poursuivre",
    "turkish": "kovalamak / sürdürmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 469,
    "infinitive": "ressentir",
    "turkish": "hissetmek (duygu)",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 470,
    "infinitive": "mener",
    "turkish": "gütmek / yönetmek / yol açmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 471,
    "infinitive": "révéler",
    "turkish": "ortaya çıkarmak / açıklamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 472,
    "infinitive": "réaliser",
    "turkish": "gerçekleştirmek / farkına varmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 473,
    "infinitive": "assurer",
    "turkish": "sağlamak / güvence vermek / sigortalamak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 474,
    "infinitive": "supporter",
    "turkish": "katlanmak / desteklemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 475,
    "infinitive": "exiger",
    "turkish": "talep etmek / şart koşmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 476,
    "infinitive": "imposer",
    "turkish": "dayatmak / zorunlu kılmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 477,
    "infinitive": "suggérer",
    "turkish": "önermek / ima etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 478,
    "infinitive": "posséder",
    "turkish": "sahip olmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 479,
    "infinitive": "considérer",
    "turkish": "dikkate almak / kabul etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 480,
    "infinitive": "gêner",
    "turkish": "rahatsız etmek / sıkmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 481,
    "infinitive": "engager",
    "turkish": "işe almak / başlatmak / taahhüt etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 482,
    "infinitive": "tenter",
    "turkish": "denemek / kalkışmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 483,
    "infinitive": "oser",
    "turkish": "cesaret etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 484,
    "infinitive": "renoncer",
    "turkish": "vazgeçmek / feragat etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 485,
    "infinitive": "abandonner",
    "turkish": "terk etmek / vazgeçmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 486,
    "infinitive": "cesser",
    "turkish": "sona erdirmek / kesmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 487,
    "infinitive": "relever",
    "turkish": "kaldırmak / fark etmek / yükseltmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 488,
    "infinitive": "ignorer",
    "turkish": "bilmemek / görmezden gelmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 489,
    "infinitive": "former",
    "turkish": "eğitmek / oluşturmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 490,
    "infinitive": "accorder",
    "turkish": "vermek (hak, izin) / akort etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 491,
    "infinitive": "libérer",
    "turkish": "serbest bırakmak / özgürleştirmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 492,
    "infinitive": "contrôler",
    "turkish": "kontrol etmek / denetlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 493,
    "infinitive": "surveiller",
    "turkish": "gözetlemek / denetlemek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 494,
    "infinitive": "apprécier",
    "turkish": "takdir etmek / beğenmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 495,
    "infinitive": "approcher",
    "turkish": "yaklaşmak / yaklaştırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 496,
    "infinitive": "éloigner",
    "turkish": "uzaklaştırmak",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 497,
    "infinitive": "prier",
    "turkish": "dua etmek / rica etmek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B1"
  },
  {
    "rank": 498,
    "infinitive": "soumettre",
    "turkish": "sunmak / tabi tutmak",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B2"
  },
  {
    "rank": 499,
    "infinitive": "prétendre",
    "turkish": "iddia etmek",
    "group": "3. Grup (Düzensiz)",
    "auxiliary": "avoir",
    "level": "B2"
  },
  {
    "rank": 500,
    "infinitive": "démontrer",
    "turkish": "ispatlamak / göstermek",
    "group": "1. Grup (-er)",
    "auxiliary": "avoir",
    "level": "B2"
  }
];
