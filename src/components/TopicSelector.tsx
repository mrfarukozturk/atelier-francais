import { memo, useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  Clock,
  Languages,
  Layers,
  MessageCircle,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import { CEFRLevel, QuestionType, Topic } from '../types/quiz';
import { ALL_QUESTION_TYPES, QUESTION_TYPE_MAP } from '../utils/questionTypes';
import { getCountsFromIndex } from '../utils/testEngine';

export type TopicBrowseTab = 'packages' | 'verbs';

const INITIAL_VISIBLE_VERBS = 100;
const PAGE_STEP = 60;

interface TopicSelectorProps {
  browseTab: TopicBrowseTab;
  onBrowseTabChange: (tab: TopicBrowseTab) => void;
  onlyReadyVerbs: boolean;
  onOnlyReadyVerbsChange: (value: boolean) => void;
  topics: Topic[];
  countsIndex: ReadonlyMap<string, Record<QuestionType, number>>;
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  levelFilter: CEFRLevel | 'ALL';
  onLevelFilterChange: (level: CEFRLevel | 'ALL') => void;
}

function renderTopicIcon(iconKey: Topic['iconKey']) {
  switch (iconKey) {
    case 'greeting':
      return <MessageCircle size={20} />;
    case 'verbs':
      return <Sparkles size={20} />;
    case 'articles':
      return <Tag size={20} />;
    case 'tense':
      return <Clock size={20} />;
    case 'vocabulary':
      return <Languages size={20} />;
    case 'past':
      return <BookMarked size={20} />;
  }
}

interface TopicCardProps {
  topic: Topic;
  typeCounts: Record<QuestionType, number>;
  isSelected: boolean;
  onSelect: (topicId: string) => void;
}

const TopicCard = memo(function TopicCard({
  topic,
  typeCounts,
  isSelected,
  onSelect,
}: TopicCardProps) {
  const totalInPool =
    typeCounts.multiple_choice +
    typeCounts.fill_blank +
    typeCounts.true_false +
    typeCounts.sentence_order +
    typeCounts.matching;

  return (
    <button
      type="button"
      className={`topic-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(topic.id)}
      aria-pressed={isSelected}
    >
      <div className="topic-card-top">
        <div
          className="topic-icon-badge"
          style={{ backgroundColor: topic.accentColor }}
        >
          {renderTopicIcon(topic.iconKey)}
        </div>

        <div className="topic-badges">
          {topic.packageTag && <span className="cefr-badge">{topic.packageTag}</span>}
          <span className="cefr-badge">{topic.level}</span>
          <span className={`pool-count-badge ${totalInPool === 0 ? 'empty' : ''}`}>
            {totalInPool} {totalInPool <= 1 ? 'question' : 'questions'}
          </span>
        </div>
      </div>

      <div>
        <h3 className="topic-title">{topic.title}</h3>
        <p className="topic-fr">{topic.frenchSubtitle}</p>
      </div>

      <p className="topic-desc">{topic.description}</p>

      <div className="topic-type-chips">
        {ALL_QUESTION_TYPES.map((type) => {
          const count = typeCounts[type];
          if (count === 0) return null;
          const meta = QUESTION_TYPE_MAP[type];
          return (
            <span
              key={type}
              className="mini-type-chip"
              style={{
                color: meta.badgeColor,
                backgroundColor: meta.badgeBg,
                borderColor: meta.badgeBorder,
              }}
            >
              {meta.shortLabel} : {count}
            </span>
          );
        })}
        {totalInPool === 0 && (
          <span
            className="mini-type-chip"
            style={{
              color: '#667085',
              backgroundColor: '#f3f4f6',
              borderColor: '#e5e7eb',
            }}
          >
            {topic.verbRank ? 'Prochain lot' : 'En attente de questions'}
          </span>
        )}
      </div>
    </button>
  );
});

export function TopicSelector({
  browseTab,
  onBrowseTabChange,
  onlyReadyVerbs,
  onOnlyReadyVerbsChange,
  topics,
  countsIndex,
  selectedTopicId,
  onSelectTopic,
  searchQuery,
  onSearchChange,
  levelFilter,
  onLevelFilterChange,
}: TopicSelectorProps) {
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_VISIBLE_VERBS);

  useEffect(() => {
    setVisibleLimit(INITIAL_VISIBLE_VERBS);
  }, [browseTab, onlyReadyVerbs, levelFilter, searchQuery]);

  const readyVerbsCount = useMemo(() => {
    if (browseTab !== 'verbs') return 0;
    return topics.filter((topic) => {
      const counts = getCountsFromIndex(countsIndex, topic.id);
      return (
        counts.multiple_choice +
          counts.fill_blank +
          counts.true_false +
          counts.sentence_order +
          counts.matching >
        0
      );
    }).length;
  }, [browseTab, countsIndex, topics]);

  const filteredTopics = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('fr-FR');

    return topics.filter((topic) => {
      if (levelFilter !== 'ALL' && topic.level !== levelFilter) {
        return false;
      }

      if (browseTab === 'verbs' && onlyReadyVerbs) {
        const counts = getCountsFromIndex(countsIndex, topic.id);
        const total =
          counts.multiple_choice +
          counts.fill_blank +
          counts.true_false +
          counts.sentence_order +
          counts.matching;
        if (total === 0) return false;
      }

      if (!normalizedQuery) return true;
      return (
        topic.title.toLocaleLowerCase('fr-FR').includes(normalizedQuery) ||
        topic.frenchSubtitle.toLocaleLowerCase('fr-FR').includes(normalizedQuery) ||
        topic.description.toLocaleLowerCase('tr-TR').includes(normalizedQuery)
      );
    });
  }, [browseTab, countsIndex, levelFilter, onlyReadyVerbs, searchQuery, topics]);

  const displayedTopics = useMemo(() => {
    if (browseTab !== 'verbs' || filteredTopics.length <= visibleLimit) {
      return filteredTopics;
    }
    return filteredTopics.slice(0, visibleLimit);
  }, [browseTab, filteredTopics, visibleLimit]);

  const hasMore = displayedTopics.length < filteredTopics.length;

  return (
    <section aria-label="Sélection du thème ou du verbe">
      <div className="section-header">
        <div>
          <h2 className="section-title">1. Choisissez un thème ou un verbe</h2>
          <p className="section-desc">
            Générez un test depuis un pack de prépositions ou travaillez les 10 exercices d’un
            verbe précis.
          </p>
        </div>

        <div className="header-nav" role="tablist" aria-label="Mode d’affichage">
          <button
            type="button"
            role="tab"
            aria-selected={browseTab === 'packages'}
            className={`nav-tab ${browseTab === 'packages' ? 'active' : ''}`}
            onClick={() => onBrowseTabChange('packages')}
          >
            <Layers size={15} />
            <span>Packs de prépositions</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={browseTab === 'verbs'}
            className={`nav-tab ${browseTab === 'verbs' ? 'active' : ''}`}
            onClick={() => onBrowseTabChange('verbs')}
          >
            <Sparkles size={15} />
            <span>Verbes (500)</span>
          </button>
        </div>
      </div>

      <div className="filter-toolbar">
        <div className="search-box">
          <Search size={16} />
          <input
            type="search"
            className="search-input"
            placeholder={
              browseTab === 'verbs'
                ? 'Rechercher un verbe ou un sens (ex. penser)...'
                : 'Rechercher un thème ou une préposition (ex. à, de, Ø)...'
            }
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Rechercher un thème ou un verbe"
          />
        </div>

        <div className="level-pills" role="group" aria-label="Filtre de niveau">
          {(['ALL', 'A1', 'A2', 'B1', 'B2'] as const).map((level) => (
            <button
              key={level}
              type="button"
              className={`level-pill ${levelFilter === level ? 'active' : ''}`}
              onClick={() => onLevelFilterChange(level)}
            >
              {level === 'ALL' ? 'Tous' : level}
            </button>
          ))}
        </div>

        {browseTab === 'verbs' && (
          <label className="ready-filter-chip">
            <input
              type="checkbox"
              checked={onlyReadyVerbs}
              onChange={(e) => onOnlyReadyVerbsChange(e.target.checked)}
            />
            <span>Prêts ({readyVerbsCount})</span>
          </label>
        )}
      </div>

      {filteredTopics.length === 0 ? (
        <div className="empty-state-card">
          Aucun thème ou verbe ne correspond à votre recherche.
        </div>
      ) : (
        <>
          <div className={`topics-grid ${browseTab === 'verbs' ? 'verbs-compact-grid' : ''}`}>
            {displayedTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                typeCounts={getCountsFromIndex(countsIndex, topic.id)}
                isSelected={topic.id === selectedTopicId}
                onSelect={onSelectTopic}
              />
            ))}
          </div>

          {hasMore && (
            <div className="load-more-row">
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Affichage : {displayedTopics.length} / {filteredTopics.length} verbes
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_STEP)}
                >
                  Afficher {Math.min(PAGE_STEP, filteredTopics.length - displayedTopics.length)} de
                  plus
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => setVisibleLimit(filteredTopics.length)}
                >
                  Tout afficher ({filteredTopics.length})
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
