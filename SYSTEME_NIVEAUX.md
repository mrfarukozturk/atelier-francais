# Atelier Français — Système de niveaux CECRL et formats du test de placement

> **Convention d’interface :** Toute l’interface utilisateur du test de niveau (navigation, progression, boutons, options d’incertitude, bilans, compétences, parcours adaptatif, liste des questions erronées et historique) est rédigée **entièrement en français**.

---

## 1. Matrice CECRL à 18 sous-niveaux (`A1.1` – `C2.3`)

### A1 · Débutant (Découverte)
- **A1.1 — Premiers pas :** Alphabet, accents, salutations, *être* et *avoir* au présent, pronoms sujets, articles définis/indéfinis, nombres, jours/mois, présentation.
- **A1.2 — Structures du quotidien :** Verbes réguliers en `-er` et `-ir`, négation (*ne… pas*, *ne… plus*), *il y a*, articles partitifs, articles contractés (*au/aux/du/des*), routine et prépositions de lieu.
- **A1.3 — Consolidation A1 (Pont A2) :** *Futur proche*, *passé récent*, introduction au *passé composé* (*avoir* et *être*), verbes pronominaux, *il faut*, adjectifs démonstratifs.

### A2 · Élémentaire (Usuel)
- **A2.1 — Communication quotidienne :** *Passé composé* complet et accords avec *être*, introduction à l’*imparfait*, *futur simple*, pronoms COD (*le, la, l’, les*), marqueurs temporels (*depuis, pendant, il y a, dans*).
- **A2.2 — Utilisateur autonome :** Comparatifs et superlatifs (*meilleur / mieux*), pronoms COI (*lui, leur*) et *y / en*, impératif avec pronoms, *si + présent*, négations (*rien, personne, jamais*), relatifs simples (*qui, que, où*).
- **A2.3 — Consolidation A2 (Pont B1) :** *Conditionnel présent* de politesse, contraste narratif *passé composé / imparfait*, introduction au *plus-que-parfait*, connecteurs logiques.

### B1 · Intermédiaire (Niveau seuil)
- **B1.1 — Entrée en B1 :** Maîtrise des temps du passé, pronoms relatifs (*qui, que, dont, où*), doubles pronoms de base, voix passive, gérondif, expression de la cause et de la conséquence.
- **B1.2 — Intermédiaire fluide :** Déclencheurs du *subjonctif présent*, hypothèse sur le présent (*si + imparfait → conditionnel*), discours indirect et concordance de base, pronoms possessifs et démonstratifs.
- **B1.3 — Consolidation B1 (Pont B2) :** Alternance *subjonctif / indicatif*, *futur antérieur*, *conditionnel passé* de regret, relatifs composés (*lequel, auquel, duquel*), mise en relief (*c’est… qui/que*).

### B2 · Intermédiaire avancé (Indépendant)
- **B2.1 — Entrée en B2 :** *Conditionnel passé* et hypothèses irréelles/mixtes, *subjonctif passé*, ensemble des relatifs composés, tournures passives alternatives (*se faire / se voir*), concordance des temps au discours rapporté.
- **B2.2 — Argumentation & vie professionnelle :** Connecteurs avancés (concession, opposition, but, condition : *bien que, malgré, afin que, à moins que*), *participe présent* vs *adjectif verbal*, collocations professionnelles.
- **B2.3 — Consolidation B2 (Pont C1) :** Registres de langue (*soutenu / courant / familier*), reconnaissance du *passé simple*, négations complexes (*ne… guère*), *infinitif passé*, inférence fine de textes.

### C1 · Autonome (Avancé)
- **C1.1 — Entrée en C1 :** Inversions stylistiques du sujet, *subjonctif* après superlatifs et *le seul / le premier qui*, *ne explétif*, double pronominalisation et accords complexes du participe passé.
- **C1.2 — Maîtrise académique & professionnelle :** Distinctions lexicales fines (*pallier* transitif direct, *remédier à*, *se prévaloir de*, *entériner*), nominalisation, tournures impersonnelles soutenues.
- **C1.3 — Consolidation C1 (Pont C2) :** Expressions idiomatiques littéraires, ironie et litote, analyse du ton implicite et de la posture de l’auteur.

### C2 · Maîtrise (Expérimenté)
- **C2.1 — Entrée en C2 :** Vocabulaire académique et littéraire rare, *subjonctif imparfait / plus-que-parfait*, *conditionnel passé 2e forme*, concessions inversées soutenues (*fût-ce, dût-il*).
- **C2.2 — Nuances supérieures :** Pièges paronymiques (*imminent/éminent, effraction/infraction, conjecture/conjoncture*), accords syntaxiques subtils (*quelque… que* vs *quel que*, *faire + inf.*), allusions littéraires.
- **C2.3 — Maîtrise complète :** Précision rhétorique de niveau natif, nuances juridiques et philosophiques, locutions figées soutenues et compréhension sans aucune ambiguïté.

---

## 2. Les 6 formats de questions (100 questions par sous-niveau)

| # | Code | Libellé dans l’interface | Fonctionnement | Part (100 q.) | Part (test 25 q.) |
|---:|---|---|---|---|---|
| 1 | `multiple_choice` | **Choix multiple** | 4 propositions + *« Je ne sais pas encore »*. | 25 | 6 |
| 2 | `fill_blank` | **Texte à trous** | Saisie libre tolérant la casse et les apostrophes typographiques, avec clavier d’accents français. | 20 | 5 |
| 3 | `word_order` | **Ordre des mots** | Reconstitution de phrase par sélection ordonnée d’étiquettes. | 20 | 5 |
| 4 | `matching` | **Association** | Mise en relation de 4 paires élément A ↔ correspondance B. | 15 | 4 |
| 5 | `error_spot` | **Repérage d’erreur** | Identification du segment erroné parmi 4 parties d’une phrase française. | 10 | 3 |
| 6 | `dialogue_reading` | **Dialogue & Lecture** | Compréhension d’un échange ou d’un extrait authentique en français. | 10 | 2 |

---

## 3. Organisation modulaire de la banque (1 800 questions)

```text
src/data/placementBank/
├── types.ts        # Types TypeScript des 6 formats et des métadonnées CECRL
├── index.ts        # Métadonnées en français et import dynamique par sous-niveau
├── engine.ts       # Moteur adaptatif (25 q.), mode ciblé (15 q.), notation et bilans
├── a1/ (a1-1.json, a1-2.json, a1-3.json)
├── a2/ (a2-1.json, a2-2.json, a2-3.json)
├── b1/ (b1-1.json, b1-2.json, b1-3.json)
├── b2/ (b2-1.json, b2-2.json, b2-3.json)
├── c1/ (c1-1.json, c1-2.json, c1-3.json)
└── c2/ (c2-1.json, c2-2.json, c2-3.json)
```

### Règles de l’algorithme adaptatif (`engine.ts`)
1. **Départ neutre :** `A2.1` (indice `3` sur `0..17`).
2. **Phase de calibration (Q1–Q6) :** Grands pas (`+2,5` si correct, `-1,5` si incertain, `-1,2` si erroné) pour situer rapidement la bande CECRL.
3. **Phase adaptative + sondes (Q7–Q20) :** Ajustement fin (`+0,9` / `-0,8` / `-0,65`) et sonde de palier supérieur (`+2` sous-niveaux) toutes les 4 questions (Q8, Q12, Q16, Q20) afin d’éviter les blocages sur un point isolé.
4. **Phase d’affinage (Q21–Q25) :** Échantillonnage autour de l’estimation (`-1 / 0 / +1`) pour verrouiller le sous-niveau exact (`.1`, `.2` ou `.3`).

---

## 4. Restitution des résultats et revue des erreurs

À l’issue du test, l’écran de résultats présente intégralement en français :
- Le **niveau CECRL détecté** (`A1`–`C2`), le **palier précis** (`A1.1`–`C2.3`), le score et la durée.
- Un panneau dédié **« Questions erronées »** listant chaque question manquée avec la réponse saisie, la bonne réponse et un accès direct par clic à la fiche de correction.
- La ventilation des **5 compétences** (*Grammaire, Vocabulaire, Syntaxe, Compréhension écrite, Pragmatique*).
- Le **parcours adaptatif interactif** question par question (`#1`–`#25` ou `#1`–`#15`).
- 4 onglets de révision (`Mes erreurs`, `Incertains / Sans réponse`, `Correctes`, `Toutes`) incluant le détail paire par paire pour l’association et la mise en évidence des segments pour le repérage d’erreur.
