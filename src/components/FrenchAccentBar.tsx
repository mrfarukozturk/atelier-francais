const FRENCH_ACCENTS = [
  'é',
  'è',
  'ê',
  'ë',
  'à',
  'â',
  'ç',
  'î',
  'ï',
  'ô',
  'û',
  'ù',
  'œ',
  'æ',
  '’',
];

interface FrenchAccentBarProps {
  onInsertChar: (char: string) => void;
}

export function FrenchAccentBar({ onInsertChar }: FrenchAccentBarProps) {
  return (
    <div className="accent-bar" role="group" aria-label="Caractères spéciaux français">
      <span className="accent-bar-label">Accents français :</span>
      {FRENCH_ACCENTS.map((char) => (
        <button
          key={char}
          type="button"
          className="accent-key"
          onMouseDown={(e) => {
            // Éviter de perdre le focus du champ texte lors de l'insertion
            e.preventDefault();
            onInsertChar(char);
          }}
          aria-label={`Insérer le caractère : ${char}`}
        >
          {char}
        </button>
      ))}
    </div>
  );
}
