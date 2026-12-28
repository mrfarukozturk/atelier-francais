import { Award, BookOpen, History, Layers, Sparkles } from 'lucide-react';

export type AppView = 'workspace' | 'placement' | 'question-types' | 'history';

interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  isTestActive: boolean;
  questionCount: number;
  historyCount: number;
}

export function Header({
  activeView,
  onSelectView,
  isTestActive,
  questionCount,
  historyCount,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="tricolor-bar" />
      <div className="header-inner">
        <div className="brand-group">
          <div className="brand-mark" aria-hidden="true">
            AF
          </div>
          <div>
            <h1 className="brand-title">Atelier Français</h1>
            <p className="brand-subtitle">Entraînement, prépositions et test de niveau CECRL</p>
          </div>
        </div>

        <nav className="header-nav" aria-label="Navigation principale">
          <button
            type="button"
            className={`nav-tab ${activeView === 'workspace' ? 'active' : ''}`}
            disabled={isTestActive && activeView !== 'workspace'}
            onClick={() => onSelectView('workspace')}
          >
            <BookOpen size={16} />
            <span>Espace d’étude</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeView === 'placement' ? 'active' : ''}`}
            disabled={isTestActive && activeView !== 'placement'}
            onClick={() => onSelectView('placement')}
            title={
              isTestActive && activeView !== 'placement'
                ? 'Indisponible pendant un test en cours'
                : 'Passer le test de niveau adaptatif A1–C2'
            }
          >
            <Award size={16} />
            <span>Test de niveau (A1–C2)</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeView === 'question-types' ? 'active' : ''}`}
            disabled={isTestActive}
            onClick={() => onSelectView('question-types')}
            title={
              isTestActive
                ? 'Indisponible pendant un test en cours'
                : 'Découvrir les 5 formats de questions'
            }
          >
            <Layers size={16} />
            <span>Formats (5)</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeView === 'history' ? 'active' : ''}`}
            disabled={isTestActive}
            onClick={() => onSelectView('history')}
            title={
              isTestActive
                ? 'Indisponible pendant un test en cours'
                : 'Consulter les tests terminés'
            }
          >
            <History size={16} />
            <span>Historique</span>
            {historyCount > 0 && <span className="nav-count-pill">{historyCount}</span>}
          </button>
        </nav>

        <div className="pool-summary-pill" aria-label="Total de questions disponibles">
          <Sparkles size={14} />
          <span>Banque : {questionCount} questions</span>
        </div>
      </div>
    </header>
  );
}
