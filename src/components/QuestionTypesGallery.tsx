import { useMemo, useState } from 'react';
import { CheckCircle2, Code2, XCircle } from 'lucide-react';
import { QUESTION_BANK } from '../data/questionBank';
import { QuestionType, UserAnswer } from '../types/quiz';
import { QUESTION_TYPES, QUESTION_TYPE_MAP } from '../utils/questionTypes';
import { evaluateQuestion, prepareQuestion } from '../utils/testEngine';
import { QuestionRenderer } from './questions/QuestionRenderer';

export function QuestionTypesGallery() {
  const [selectedType, setSelectedType] = useState<QuestionType>('multiple_choice');
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [checkedTypes, setCheckedTypes] = useState<Record<string, boolean>>({});
  const [showSchema, setShowSchema] = useState(false);

  const sampleRaw = useMemo(
    () =>
      QUESTION_BANK.find((q) => q.verbRank === 21 && q.type === selectedType) ??
      QUESTION_BANK.find((q) => q.verbRank === 4 && q.type === selectedType) ??
      QUESTION_BANK.find((q) => q.type === selectedType) ??
      null,
    [selectedType]
  );

  const samplePrepared = useMemo(() => {
    if (!sampleRaw) return null;
    return prepareQuestion(sampleRaw, true);
  }, [sampleRaw]);

  if (!samplePrepared) return null;

  const currentAnswer = answers[samplePrepared.id];
  const isChecked = Boolean(checkedTypes[selectedType]);
  const evaluated = isChecked ? evaluateQuestion(samplePrepared, currentAnswer) : null;
  const meta = QUESTION_TYPE_MAP[selectedType];

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Catalogue des formats de questions</h2>
          <p className="section-desc">
            Découvrez et testez individuellement chacun des 5 formats interactifs à partir
            d’exemples réels de la banque.
          </p>
        </div>

        <button
          type="button"
          className="secondary-btn"
          onClick={() => setShowSchema((s) => !s)}
        >
          <Code2 size={16} />
          <span>{showSchema ? 'Masquer le schéma' : 'Afficher le schéma de données'}</span>
        </button>
      </div>

      <div className="gallery-grid">
        <div className="gallery-sidebar" role="tablist" aria-label="Types de questions">
          {QUESTION_TYPES.map((item) => (
            <button
              key={item.type}
              type="button"
              role="tab"
              aria-selected={selectedType === item.type}
              className={`gallery-type-btn ${selectedType === item.type ? 'active' : ''}`}
              onClick={() => setSelectedType(item.type)}
            >
              <span className="gallery-type-title">{item.label}</span>
              <span className="gallery-type-desc">{item.description}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <QuestionRenderer
            key={samplePrepared.id}
            question={samplePrepared}
            answer={currentAnswer}
            onChange={(ans) => {
              setAnswers((prev) => ({ ...prev, [samplePrepared.id]: ans }));
              setCheckedTypes((prev) => ({ ...prev, [selectedType]: false }));
            }}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Format : <strong>{meta.label}</strong> (<code>{meta.type}</code>)
            </span>

            <button
              type="button"
              className="primary-btn"
              style={{ width: 'auto', padding: '10px 18px', fontSize: '14px' }}
              onClick={() =>
                setCheckedTypes((prev) => ({ ...prev, [selectedType]: true }))
              }
            >
              Vérifier la réponse
            </button>
          </div>

          {evaluated && (
            <div
              className={`review-card outcome-${evaluated.outcome}`}
              style={{ padding: '16px' }}
            >
              <div className="review-card-top">
                <span className={`outcome-badge ${evaluated.outcome}`}>
                  {evaluated.outcome === 'correct' && (
                    <>
                      <CheckCircle2 size={14} />
                      <span>Bonne réponse</span>
                    </>
                  )}
                  {evaluated.outcome === 'wrong' && (
                    <>
                      <XCircle size={14} />
                      <span>Erreur — Attendu : {evaluated.correctSummary}</span>
                    </>
                  )}
                  {evaluated.outcome === 'blank' && (
                    <span>Aucune réponse saisie (Attendu : {evaluated.correctSummary})</span>
                  )}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                {samplePrepared.explanation}
              </p>
            </div>
          )}

          {showSchema && sampleRaw && (
            <pre
              style={{
                margin: 0,
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                background: '#182230',
                color: '#e2e8f0',
                fontSize: '12.5px',
                fontFamily: 'var(--font-mono)',
                overflowX: 'auto',
              }}
            >
              {JSON.stringify(sampleRaw, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
