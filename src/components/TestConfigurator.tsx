import { Play, SlidersHorizontal } from 'lucide-react';
import { QuestionType, Topic } from '../types/quiz';
import { ALL_QUESTION_TYPES, QUESTION_TYPE_MAP } from '../utils/questionTypes';

interface TestConfiguratorProps {
  topic: Topic;
  typeCounts: Record<QuestionType, number>;
  requestedCount: number;
  onRequestedCountChange: (count: number) => void;
  selectedTypes: QuestionType[];
  onToggleType: (type: QuestionType) => void;
  onSelectAllTypes: () => void;
  shuffleQuestions: boolean;
  onShuffleQuestionsChange: (value: boolean) => void;
  shuffleOptions: boolean;
  onShuffleOptionsChange: (value: boolean) => void;
  onStartTest: () => void;
}

const PRESET_COUNTS = [3, 5, 10, 15, 20];

export function TestConfigurator({
  topic,
  typeCounts,
  requestedCount,
  onRequestedCountChange,
  selectedTypes,
  onToggleType,
  onSelectAllTypes,
  shuffleQuestions,
  onShuffleQuestionsChange,
  shuffleOptions,
  onShuffleOptionsChange,
  onStartTest,
}: TestConfiguratorProps) {
  const totalTopicQuestions = Object.values(typeCounts).reduce((sum, n) => sum + n, 0);

  const availablePoolCount = selectedTypes.reduce(
    (sum, type) => sum + (typeCounts[type] ?? 0),
    0
  );

  const effectiveCount =
    availablePoolCount === 0 ? 0 : Math.min(Math.max(1, requestedCount), availablePoolCount);

  const dynamicPresets =
    availablePoolCount > 25 ? [5, 10, 20, 30, 50] : PRESET_COUNTS;

  return (
    <aside className="config-panel" aria-label="Configuration du test">
      <div className="config-topic-header">
        <p className="config-eyebrow">2. Configuration du test</p>
        <h3 className="config-topic-name">{topic.title}</h3>
        <p className="config-pool-meta">
          Banque du thème : <strong>{totalTopicQuestions} questions</strong> ·{' '}
          <strong>{availablePoolCount}</strong> prêtes selon vos filtres
        </p>
      </div>

      {/* Question count picker */}
      <div>
        <div className="config-block-label">
          <span>Nombre de questions</span>
          <span className="count-highlight">
            {effectiveCount} / {availablePoolCount}
          </span>
        </div>

        <div className="count-presets">
          {dynamicPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`preset-btn ${effectiveCount === preset ? 'active' : ''}`}
              disabled={availablePoolCount < preset}
              onClick={() => onRequestedCountChange(preset)}
            >
              {preset} questions
            </button>
          ))}
          <button
            type="button"
            className={`preset-btn ${
              availablePoolCount > 0 && effectiveCount === availablePoolCount ? 'active' : ''
            }`}
            disabled={availablePoolCount === 0}
            onClick={() => onRequestedCountChange(availablePoolCount)}
          >
            Tout ({availablePoolCount})
          </button>
        </div>

        <div className="range-row">
          <input
            type="range"
            className="range-slider"
            min={availablePoolCount === 0 ? 0 : 1}
            max={Math.max(1, availablePoolCount)}
            value={effectiveCount}
            disabled={availablePoolCount === 0}
            onChange={(e) => onRequestedCountChange(Number(e.target.value))}
            aria-label="Curseur du nombre de questions"
          />
          <input
            type="number"
            className="number-input"
            min={availablePoolCount === 0 ? 0 : 1}
            max={availablePoolCount}
            value={effectiveCount}
            disabled={availablePoolCount === 0}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (Number.isNaN(parsed)) return;
              onRequestedCountChange(Math.max(1, Math.min(availablePoolCount, parsed)));
            }}
            aria-label="Nombre exact de questions"
          />
        </div>
      </div>

      {/* Question Type Filter */}
      <div>
        <div className="config-block-label">
          <span>Types de questions</span>
          <button
            type="button"
            className="ghost-btn"
            style={{ padding: '2px 8px', fontSize: '12px' }}
            onClick={onSelectAllTypes}
          >
            Tout sélectionner
          </button>
        </div>

        <div className="type-filter-list">
          {ALL_QUESTION_TYPES.map((type) => {
            const meta = QUESTION_TYPE_MAP[type];
            const count = typeCounts[type];
            const checked = selectedTypes.includes(type);
            return (
              <label
                key={type}
                className={`type-filter-row ${checked ? 'checked' : ''}`}
              >
                <span className="type-filter-left">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleType(type)}
                  />
                  <span>{meta.label}</span>
                </span>
                <span className="type-filter-count">{count} q.</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Shuffle Options */}
      <div>
        <div className="config-block-label">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <SlidersHorizontal size={14} />
            Options du test
          </span>
        </div>

        <div className="toggle-list">
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={shuffleQuestions}
              onChange={(e) => onShuffleQuestionsChange(e.target.checked)}
            />
            <span>Tirer les questions aléatoirement</span>
          </label>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={shuffleOptions}
              onChange={(e) => onShuffleOptionsChange(e.target.checked)}
            />
            <span>Mélanger l’ordre des choix et des mots</span>
          </label>
        </div>
      </div>

      {availablePoolCount === 0 && (
        <div className="empty-pool-callout">
          <strong>Aucune question disponible pour cette sélection.</strong> Les exercices de ce
          verbe seront ajoutés dans un prochain lot, ou activez au moins un type de question.
        </div>
      )}

      <button
        type="button"
        className="primary-btn"
        disabled={effectiveCount === 0}
        onClick={onStartTest}
      >
        <Play size={17} />
        <span>
          {effectiveCount > 0
            ? `Démarrer le test (${effectiveCount} ${effectiveCount === 1 ? 'question' : 'questions'})`
            : 'Aucune question disponible'}
        </span>
      </button>
    </aside>
  );
}
