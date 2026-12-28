# Atelier Français — Entraînement thématique & Test de niveau CECRL

**Atelier Français** est une application web interactive consacrée à l’apprentissage et à l’évaluation du français, combinant une banque d’entraînement sur les prépositions verbales et un **test de niveau adaptatif CECRL (A1–C2)** à 18 sous-niveaux.

---

## 1. Convention d’interface (100 % français)

- **Langue de l’interface utilisateur :** Toute l’interface de l’application (barre de navigation, onglets, boutons, libellés de formats, écrans de test, bilans, parcours adaptatif, analyse des compétences, liste des erreurs et historique) est intégralement rédigée **en français**.
- **Rôle des aides bilingues dans les données :** Les consignes pédagogiques ou explications intégrées à certaines banques de questions et au lexique de référence ([fransizca-500-fiil.md](fransizca-500-fiil.md)) fournissent des indices ciblés en turc afin d’accompagner les apprenants turcophones tout en conservant une interface applicative homogène en français.

---

## 2. Fonctionnalités principales

### 2.1. Espace d’étude (`Espace d’étude`)
- **1 000 questions** réparties sur les **100 premiers verbes** les plus fréquents (sur un référentiel de 500 verbes, [fransizca-500-fiil.md](fransizca-500-fiil.md)).
- Filtrage par packs thématiques (*Packs de prépositions* : `à`, `de`, `Ø`, contrastes, lieu/autres) ou par verbe individuel, avec recherche et filtre CECRL.
- **5 formats interactifs :** Choix multiple (`QCM`), Texte à trous avec barre d’accents français, Vrai / Faux, Remise en ordre et Association.
- **Révision ciblée :** Bilan détaillé des erreurs, filtrage (`Mes erreurs`, `Sans réponse`, `Correctes`, `Toutes`) et révision immédiate des questions manquées.

### 2.2. Test de niveau CECRL (`Test de niveau (A1–C2)`)
- **1 800 questions** organisées en **18 sous-niveaux** (`A1.1` à `C2.3`, 100 questions par sous-niveau) et **6 formats interactifs** (voir [SYSTEME_NIVEAUX.md](SYSTEME_NIVEAUX.md)).
- **Mode adaptatif (25 questions) :** Démarre au palier neutre `A2.1`, calibre rapidement le niveau sur les 6 premières questions, envoie des sondes supérieures (`+2` sous-niveaux) aux questions 8, 12, 16 et 20, puis affine sur `.1 / .2 / .3` aux questions 21 à 25.
- **Mode évaluation ciblée (15 questions) :** Permet de tester directement un niveau CECRL spécifique (`A1`, `A2`, `B1`, `B2`, `C1` ou `C2`).
- **Protection anti-hasard :** Chaque question propose l’option *« Je ne sais pas encore / Pas sûr(e) »* pour éviter les biais de réussite aléatoire.
- **Bilan complet & suivi des erreurs :** Affiche le niveau CECRL principal, le sous-niveau précis, le taux de réussite, un **panneau récapitulatif cliquable des questions erronées**, les barres de compétences, le **parcours adaptatif interactif**, les corrections détaillées (y compris ligne par ligne pour `Association` et segment par segment pour `Repérage d’erreur`) et les explications grammaticales.

### 2.3. Catalogue & Historique
- **Formats (`Formats (5)`) :** Aperçu et test interactif des 5 formats de l’espace d’étude avec inspection du schéma JSON.
- **Historique (`Historique`) :** Sauvegarde locale (`localStorage`) des tests de niveau CECRL et des quiz thématiques, avec consultation des rapports complets à tout moment.

---

## 3. Architecture technique & Commandes

- **Stack :** React 19, TypeScript (mode strict), Vite 6, Lucide React.
- **Chargement paresseux (Lazy Loading) :** Les 18 fichiers JSON du test de niveau (`src/data/placementBank/<niveau>/<sous-niveau>.json`) sont importés dynamiquement afin que Vite produise 18 paquets séparés et ne charge que les sous-niveaux réellement sollicités pendant le test.

```bash
npm install     # Installation des dépendances
npm run dev     # Serveur de développement local (port 5188)
npm run build   # Vérification TypeScript (tsc -b) et build de production
npm run preview # Prévisualisation du build de production
```
