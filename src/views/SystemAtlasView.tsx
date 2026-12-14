import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Library, Play, Route } from 'lucide-react';
import { SYSTEM_NODES, SYSTEM_NODES_BY_ID } from '../data/systemGraph';
import { findDialecticalPath } from '../engines/askEngine';
import { useAtlas } from '../context/AtlasContext';

export const SystemAtlasView: React.FC = () => {
  const { openPassage, navigate, t } = useAtlas();
  const [mapMode, setMapMode] = useState<'encyclopedia' | 'phaenomenologie'>('encyclopedia');
  const [selectedId, setSelectedId] = useState<string>('sys-sein');
  const [activeMoment, setActiveMoment] = useState<1 | 2 | 3>(1);

  const [pathStart, setPathStart] = useState<string>('sys-sein');
  const [pathEnd, setPathEnd] = useState<string>('sys-sittlichkeit');
  const [showPath, setShowPath] = useState<boolean>(false);

  const visibleNodes = useMemo(
    () =>
      mapMode === 'encyclopedia'
        ? SYSTEM_NODES.filter((n) => n.domain !== 'phaenomenologie')
        : SYSTEM_NODES.filter((n) => n.domain === 'phaenomenologie' || n.id === 'sys-sein'),
    [mapMode]
  );

  const selectedNode = SYSTEM_NODES_BY_ID[selectedId] ?? visibleNodes[0];

  const activePath = useMemo(
    () => (showPath ? findDialecticalPath(pathStart, pathEnd) : []),
    [showPath, pathStart, pathEnd]
  );

  const activePathSet = useMemo(() => new Set(activePath), [activePath]);

  const domainColor = (domain: string) => {
    switch (domain) {
      case 'logik':
        return 'var(--accent-prussian)';
      case 'natur':
        return 'var(--accent-sage)';
      case 'geist':
        return 'var(--accent-gold)';
      default:
        return 'var(--accent-terracotta)';
    }
  };

  const stepTriad = () => {
    setActiveMoment((m) => (m === 3 ? 1 : ((m + 1) as 1 | 2 | 3)));
  };

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1.15rem 1.4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
          <div>
            <h1 style={{ fontSize: '1.55rem', marginBottom: '0.2rem' }}>
              <Compass size={20} style={{ verticalAlign: '-3px', marginInlineEnd: '0.45rem' }} />
              {t('Dialektischer System-Atlas', 'Dialectical System Atlas')}
            </h1>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              {t(
                'Interaktive Architektur von Hegels „Kreis von Kreisen“ — klicken Sie einen Knoten an, um seine Triade (Unmittelbarkeit → Negation → Aufhebung) zu durchlaufen.',
                'Interactive architecture of Hegel’s “circle of circles” — click any node to inspect its triad (Immediacy → Negation → Sublation) and jump directly into the text.'
              )}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm${mapMode === 'encyclopedia' ? ' active-pill' : ''}`}
              onClick={() => {
                setMapMode('encyclopedia');
                setSelectedId('sys-sein');
                setShowPath(false);
              }}
            >
              {t('Enzyklopädie (Logik · Natur · Geist)', 'Encyclopedia (Logic · Nature · Spirit)')}
            </button>
            <button
              type="button"
              className={`btn btn-sm${mapMode === 'phaenomenologie' ? ' active-pill' : ''}`}
              onClick={() => {
                setMapMode('phaenomenologie');
                setSelectedId('phg-node-sg');
                setShowPath(false);
              }}
            >
              {t('Phänomenologie-Weg (1807)', 'Phenomenology Journey (1807)')}
            </button>
          </div>
        </div>

        {/* Dialectical Pathfinder Bar */}
        {mapMode === 'encyclopedia' && (
          <div
            style={{
              marginTop: '0.9rem',
              paddingTop: '0.8rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.55rem',
            }}
          >
            <span style={{ fontSize: '0.82rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Route size={14} />
              {t('Dialektischer Pfadfinder:', 'Dialectical Pathfinder:')}
            </span>
            <select
              value={pathStart}
              onChange={(e) => {
                setPathStart(e.target.value);
                setShowPath(true);
              }}
              aria-label={t('Startbegriff', 'Start concept')}
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.3rem 0.55rem',
                fontSize: '0.84rem',
              }}
            >
              {visibleNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {t(n.labelDe, n.labelEn)}
                </option>
              ))}
            </select>
            <ArrowRight size={14} style={{ color: 'var(--ink-muted)' }} />
            <select
              value={pathEnd}
              onChange={(e) => {
                setPathEnd(e.target.value);
                setShowPath(true);
              }}
              aria-label={t('Zielbegriff', 'Target concept')}
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.3rem 0.55rem',
                fontSize: '0.84rem',
              }}
            >
              {visibleNodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {t(n.labelDe, n.labelEn)}
                </option>
              ))}
            </select>
            <button
              type="button"
              className={`btn btn-sm${showPath ? ' btn-primary' : ''}`}
              onClick={() => setShowPath((v) => !v)}
            >
              {showPath ? t('Pfad ausblenden', 'Clear path') : t('Herleitung zeichnen', 'Trace derivation')}
            </button>
            {showPath && activePath.length > 0 && (
              <span className="omnibox-item-sub">
                {activePath.length - 1} {t('Übergänge', 'transitions')}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Main Split: Interactive SVG System Graph + Triad Inspector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.55fr) minmax(18rem, 1fr)', gap: '1.2rem', alignItems: 'start' }}>
        <div className="atlas-card" style={{ padding: '1rem', overflowX: 'auto' }}>
          <svg
            viewBox="0 0 860 470"
            style={{ width: '100%', height: 'auto', minWidth: '34rem', display: 'block' }}
            role="img"
            aria-label={t('Interaktiver Systemgraph Hegels', 'Interactive Hegel System Graph')}
          >
            <defs>
              <marker id="arrowMuted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
              </marker>
              <marker id="arrowGold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-gold)" />
              </marker>
            </defs>

            {/* Domain Band Labels */}
            {mapMode === 'encyclopedia' ? (
              <>
                <rect x="24" y="42" width="812" height="122" rx="12" fill="var(--accent-prussian-soft)" opacity="0.45" />
                <text x="38" y="64" fill="var(--accent-prussian)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">
                  I. WISSENSCHAFT DER LOGIK (SEIN · WESEN · BEGRIFF)
                </text>

                <rect x="24" y="184" width="812" height="124" rx="12" fill="var(--accent-sage-soft)" opacity="0.4" />
                <text x="38" y="206" fill="var(--accent-sage)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">
                  II. NATURPHILOSOPHIE &amp; SUBJEKTIVER GEIST
                </text>

                <rect x="24" y="328" width="812" height="122" rx="12" fill="var(--accent-gold-soft)" opacity="0.45" />
                <text x="380" y="348" fill="var(--accent-gold)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">
                  III. OBJEKTIVER &amp; ABSOLUTER GEIST (RECHT · SITTLICHKEIT · PHILOSOPHIE)
                </text>
              </>
            ) : (
              <>
                <rect x="24" y="110" width="812" height="175" rx="14" fill="var(--accent-terracotta-soft)" opacity="0.38" />
                <text x="38" y="135" fill="var(--accent-terracotta)" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600">
                  PHÄNOMENOLOGIE DES GEISTES (1807) — ERFAHRUNGSWEG DES BEWUSSTSEINS
                </text>
              </>
            )}

            {/* Edges */}
            {visibleNodes.map((node) =>
              node.nextIds.map((targetId) => {
                const target = visibleNodes.find((n) => n.id === targetId);
                if (!target) return null;
                const onPath =
                  showPath &&
                  activePathSet.has(node.id) &&
                  activePathSet.has(target.id) &&
                  activePath.indexOf(target.id) === activePath.indexOf(node.id) + 1;
                const isCircleReturn = node.id === 'sys-absolut' && target.id === 'sys-sein';
                if (isCircleReturn) {
                  return (
                    <path
                      key={`${node.id}-${target.id}`}
                      d={`M ${node.x + 55} ${node.y} C 852 395, 852 20, ${target.x} 24 L ${target.x} ${target.y - 30}`}
                      fill="none"
                      stroke={onPath ? 'var(--accent-gold)' : 'var(--ink-muted)'}
                      strokeWidth={onPath ? 2.8 : 1.3}
                      strokeDasharray="5 4"
                      markerEnd={onPath ? 'url(#arrowGold)' : 'url(#arrowMuted)'}
                      opacity={onPath ? 1 : 0.6}
                    />
                  );
                }
                return (
                  <line
                    key={`${node.id}-${target.id}`}
                    x1={node.x}
                    y1={node.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={onPath ? 'var(--accent-gold)' : 'var(--ink-muted)'}
                    strokeWidth={onPath ? 3.2 : 1.5}
                    markerEnd={onPath ? 'url(#arrowGold)' : 'url(#arrowMuted)'}
                    opacity={onPath ? 1 : 0.55}
                  />
                );
              })
            )}

            {/* Nodes */}
            {visibleNodes.map((node) => {
              const isSelected = node.id === selectedNode?.id;
              const isOnPath = activePathSet.has(node.id);
              const strokeCol = isSelected || isOnPath ? 'var(--accent-gold)' : domainColor(node.domain);
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setSelectedId(node.id);
                    setActiveMoment(1);
                  }}
                >
                  <rect
                    x="-76"
                    y="-28"
                    width="152"
                    height="56"
                    rx="10"
                    fill={isSelected ? 'var(--bg-elevated)' : 'var(--bg-sheet)'}
                    stroke={strokeCol}
                    strokeWidth={isSelected ? 3 : isOnPath ? 2.5 : 1.5}
                  />
                  <text
                    x="0"
                    y="-4"
                    textAnchor="middle"
                    fill="var(--ink-primary)"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--font-ui)"
                  >
                    {t(node.labelDe, node.labelEn)}
                  </text>
                  <text
                    x="0"
                    y="14"
                    textAnchor="middle"
                    fill="var(--ink-muted)"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    {node.ref}
                  </text>
                </g>
              );
            })}
          </svg>

          {showPath && activePath.length > 0 && (
            <div
              style={{
                marginTop: '0.8rem',
                padding: '0.65rem 0.85rem',
                background: 'var(--bg-panel)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.82rem',
              }}
            >
              <strong style={{ color: 'var(--accent-gold)', marginInlineEnd: '0.25rem' }}>
                {t('Herleitung:', 'Derivation:')}
              </strong>
              {activePath.map((pid, idx) => {
                const n = SYSTEM_NODES_BY_ID[pid];
                return (
                  <React.Fragment key={pid}>
                    <button
                      type="button"
                      className="chip-btn"
                      style={{ padding: '0.15rem 0.5rem' }}
                      onClick={() => setSelectedId(pid)}
                    >
                      {t(n.labelDe, n.labelEn)}
                    </button>
                    {idx < activePath.length - 1 && <ArrowRight size={12} />}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Triad Inspector */}
        {selectedNode && (
          <aside className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div>
              <div className="division-label">{selectedNode.ref}</div>
              <h2 style={{ fontSize: '1.35rem', margin: '0.25rem 0 0.4rem' }}>
                {t(selectedNode.labelDe, selectedNode.labelEn)}
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {t(selectedNode.summaryDe, selectedNode.summaryEn)}
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="division-label">{t('Dialektische Triade', 'Dialectical Triad')}</span>
                <button type="button" className="btn btn-sm" onClick={stepTriad}>
                  <Play size={12} />
                  {t('Nächstes Moment', 'Step Triad')}
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {(
                  [
                    {
                      num: 1 as const,
                      tagDe: 'I · Unmittelbarkeit (An sich)',
                      tagEn: 'I · Immediacy (In Itself)',
                      textDe: selectedNode.triad.moment1De,
                      textEn: selectedNode.triad.moment1En,
                    },
                    {
                      num: 2 as const,
                      tagDe: 'II · Negation & Vermittlung (Für sich)',
                      tagEn: 'II · Negation & Mediation (For Itself)',
                      textDe: selectedNode.triad.moment2De,
                      textEn: selectedNode.triad.moment2En,
                    },
                    {
                      num: 3 as const,
                      tagDe: 'III · Aufhebung (An und für sich)',
                      tagEn: 'III · Sublation (In and For Itself)',
                      textDe: selectedNode.triad.moment3De,
                      textEn: selectedNode.triad.moment3En,
                    },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.num}
                    type="button"
                    onClick={() => setActiveMoment(m.num)}
                    style={{
                      textAlign: 'start',
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${activeMoment === m.num ? 'var(--accent-gold)' : 'var(--border-subtle)'}`,
                      background: activeMoment === m.num ? 'var(--accent-gold-soft)' : 'var(--bg-panel)',
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
                      {t(m.tagDe, m.tagEn)}
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '0.18rem' }}>
                      {t(m.textDe, m.textEn)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', paddingTop: '0.4rem', borderTop: '1px solid var(--border-subtle)' }}>
              {selectedNode.passageId && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => openPassage(selectedNode.passageId!)}
                >
                  <BookOpen size={14} />
                  {t('Primärstelle lesen', 'Read primary passage')}
                </button>
              )}
              {selectedNode.lexiconId && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => navigate('lexicon', selectedNode.lexiconId!)}
                >
                  <Library size={14} />
                  {t('Im Lexikon', 'Open in Lexicon')}
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </main>
  );
};
