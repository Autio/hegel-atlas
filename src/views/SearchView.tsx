import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Columns2, RotateCcw, Search } from 'lucide-react';
import { WORKS } from '../data/corpus';
import { defaultSearchOptions, searchCorpus } from '../engines/searchEngine';
import { useAtlas } from '../context/AtlasContext';
import type { HegelPeriod, SearchQueryOptions, TextLayer } from '../types/hegel';

export const SearchView: React.FC = () => {
  const { searchInitialQuery, openPassage, openInSplitPane, t } = useAtlas();
  const [opts, setOpts] = useState<SearchQueryOptions>(() =>
    defaultSearchOptions(searchInitialQuery || 'Freiheit')
  );

  useEffect(() => {
    if (searchInitialQuery) {
      setOpts((prev) => ({ ...prev, query: searchInitialQuery }));
    }
  }, [searchInitialQuery]);

  const result = useMemo(() => searchCorpus(opts), [opts]);
  const maxHeat = Math.max(1, ...Object.values(result.countsByWork));

  const toggleWork = (workId: string) => {
    setOpts((prev) => ({
      ...prev,
      workIds: prev.workIds.includes(workId)
        ? prev.workIds.filter((id) => id !== workId)
        : [...prev.workIds, workId],
    }));
  };

  const toggleLayer = (layer: TextLayer) => {
    setOpts((prev) => ({
      ...prev,
      layers: prev.layers.includes(layer)
        ? prev.layers.filter((l) => l !== layer)
        : [...prev.layers, layer],
    }));
  };

  const togglePeriod = (period: HegelPeriod) => {
    setOpts((prev) => ({
      ...prev,
      periods: prev.periods.includes(period)
        ? prev.periods.filter((p) => p !== period)
        : [...prev.periods, period],
    }));
  };

  return (
    <main className="search-workspace">
      {/* LEFT RAIL: Wo · Wann · Schicht (Kant Atlas 3-Column Search Architecture) */}
      <aside className="atlas-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '0.92rem' }}>{t('Wo · Wann · Schicht', 'Where · When · Layer')}</strong>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setOpts(defaultSearchOptions(opts.query))}
            title={t('Filter zurücksetzen', 'Reset filters')}
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Volume Hit-Density Heatmap */}
        <div>
          <div className="division-label" style={{ marginBottom: '0.35rem' }}>
            {t('Werke (Treffer-Heatmap)', 'Works (Hit Heatmap)')}
          </div>
          <p style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', margin: '0 0 0.45rem' }}>
            {t('Je heller/goldener, desto mehr Treffer.', 'Brighter gold indicates higher hit density.')}
          </p>
          <div className="heatmap-grid">
            {WORKS.map((w) => {
              const count = result.countsByWork[w.id] ?? 0;
              const intensity = count > 0 ? 0.14 + (count / maxHeat) * 0.42 : 0;
              const active = opts.workIds.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  className={`heatmap-cell${active ? ' active' : ''}`}
                  style={
                    count > 0
                      ? { background: `rgba(216, 173, 86, ${intensity.toFixed(2)})` }
                      : undefined
                  }
                  onClick={() => toggleWork(w.id)}
                  title={`${w.titleDe}: ${count}`}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700 }}>
                    {w.siglum}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-secondary)' }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Period Presets */}
        <div>
          <div className="division-label" style={{ marginBottom: '0.4rem' }}>
            {t('Schaffensphase', 'Period')}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {(
              [
                { id: 'jena', label: 'Jena (1801–07)' },
                { id: 'nuernberg', label: 'Nürnberg (1812–16)' },
                { id: 'berlin', label: 'Berlin (1818–32)' },
              ] as Array<{ id: HegelPeriod; label: string }>
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                className={`btn btn-sm${opts.periods.includes(p.id) ? ' active-pill' : ''}`}
                onClick={() => togglePeriod(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Text Layers (Haupttext / Anmerkung / Zusatz) */}
        <div>
          <div className="division-label" style={{ marginBottom: '0.4rem' }}>
            {t('Textschicht', 'Text Layer')}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {(
              [
                { id: 'haupttext', de: 'Haupttext (Hegel)', en: 'Main Text (Hegel)' },
                { id: 'vorrede', de: 'Vorreden', en: 'Prefaces' },
                { id: 'anmerkung', de: 'Anmerkungen (A)', en: 'Remarks (A)' },
                { id: 'zusatz', de: 'Zusätze / Vorlesungen (Z)', en: 'Additions / Lectures (Z)' },
              ] as Array<{ id: TextLayer; de: string; en: string }>
            ).map((layer) => (
              <label
                key={layer.id}
                style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', cursor: 'pointer' }}
              >
                <input
                  type="checkbox"
                  checked={opts.layers.includes(layer.id)}
                  onChange={() => toggleLayer(layer.id)}
                />
                <span>{t(layer.de, layer.en)}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>

      {/* CENTER COLUMN: Query Bar + 4 Display Modes + Results */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div className="atlas-card" style={{ padding: '1rem 1.15rem' }}>
          <div className="omnibox-input-row" style={{ borderRadius: 'var(--radius-md)' }}>
            <Search size={17} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              className="omnibox-input"
              value={opts.query}
              onChange={(e) => setOpts((p) => ({ ...p, query: e.target.value }))}
              placeholder={t(
                'Volltextsuche (z. B. Aufheben, Seyn, Anerkennung, Eule*, Vernunft)…',
                'Full-corpus search (e.g. Aufheben, Seyn, recognition, freedom)…'
              )}
              aria-label={t('Suchbegriff', 'Search query')}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginTop: '0.8rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {(
                [
                  { id: 'kwic', de: 'Konkordanz', en: 'Concordance' },
                  { id: 'sentence', de: 'Satz', en: 'Sentence' },
                  { id: 'paragraph', de: 'Absatz', en: 'Paragraph' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`btn btn-sm${opts.displayMode === m.id ? ' active-pill' : ''}`}
                  onClick={() => setOpts((p) => ({ ...p, displayMode: m.id }))}
                >
                  {t(m.de, m.en)}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              <span>
                <strong>{result.hits.length}</strong> {t('Stellen', 'passages')} ·{' '}
                <strong>{result.totalOccurrences}</strong> {t('Treffer', 'hits')}
              </span>
              <select
                value={opts.sortBy}
                onChange={(e) =>
                  setOpts((p) => ({ ...p, sortBy: e.target.value as SearchQueryOptions['sortBy'] }))
                }
                aria-label={t('Sortierung', 'Sort order')}
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.2rem 0.45rem',
                  fontSize: '0.8rem',
                }}
              >
                <option value="edition">{t('Werkfolge (GW/TWA)', 'Edition order')}</option>
                <option value="year">{t('Chronologisch (Jahr)', 'Year')}</option>
                <option value="relevance">{t('Relevanz', 'Relevance')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results List */}
        {result.hits.length === 0 ? (
          <div className="atlas-card" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
            {t('Keine Treffer für diese Filterkombination.', 'No matching passages for these filters.')}
          </div>
        ) : (
          result.hits.map((hit) => (
            <article
              key={hit.passage.id}
              className="atlas-card"
              style={{ padding: '1rem 1.15rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="work-siglum">{hit.workSiglum}</span>
                  <strong style={{ fontSize: '0.94rem' }}>
                    {t(hit.passage.titleDe, hit.passage.titleEn)}
                  </strong>
                  <span className="omnibox-item-sub">
                    {hit.passage.ref.gw} · {hit.passage.ref.twa} ({hit.year})
                  </span>
                </div>
                <span className="cite-pill">
                  {hit.matchCount}×
                </span>
              </div>

              {opts.displayMode === 'kwic' && hit.kwicMatch ? (
                <div className="kwic-row">
                  <span className="kwic-left">{hit.kwicLeft}</span>
                  <span className="kwic-match">{hit.kwicMatch}</span>
                  <span className="kwic-right">{hit.kwicRight}</span>
                </div>
              ) : opts.displayMode === 'sentence' ? (
                <p style={{ margin: 0, fontFamily: 'var(--font-reading)', fontSize: '0.96rem' }}>
                  {hit.matchedSentence}
                </p>
              ) : (
                <p style={{ margin: 0, fontFamily: 'var(--font-reading)', fontSize: '0.95rem', color: 'var(--ink-secondary)' }}>
                  {hit.matchedLang === 'en' ? hit.passage.textEn : hit.passage.textDe}
                </p>
              )}

              <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.2rem' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => openPassage(hit.passage.id)}
                >
                  <BookOpen size={13} />
                  {t('Im Text lesen ›', 'Read in text ›')}
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openInSplitPane(hit.passage.id)}
                >
                  <Columns2 size={13} />
                  {t('Daneben öffnen', 'Open beside')}
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      {/* RIGHT RAIL: Erweitert (Boolean, Proximity, Historical Orthography, Discovered Forms) */}
      <aside className="atlas-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <strong style={{ fontSize: '0.92rem' }}>{t('Erweitert', 'Advanced')}</strong>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--ink-secondary)' }}>{t('Genau diese Wortfolge', 'Exact phrase')}</span>
          <input
            type="text"
            value={opts.exactPhrase ?? ''}
            onChange={(e) => setOpts((p) => ({ ...p, exactPhrase: e.target.value }))}
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.32rem 0.5rem',
            }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--ink-secondary)' }}>{t('Nahe bei (Wortabstand ≤ 12)', 'Near term (≤ 12 words)')}</span>
          <input
            type="text"
            value={opts.nearTerm ?? ''}
            onChange={(e) => setOpts((p) => ({ ...p, nearTerm: e.target.value, nearDistance: 12 }))}
            placeholder={t('z. B. wirklich', 'e.g. actual')}
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.32rem 0.5rem',
            }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem' }}>
          <span style={{ color: 'var(--ink-secondary)' }}>{t('Keines davon (Ausschluß)', 'Exclude words')}</span>
          <input
            type="text"
            value={opts.exclude ?? ''}
            onChange={(e) => setOpts((p) => ({ ...p, exclude: e.target.value }))}
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.32rem 0.5rem',
            }}
          />
        </label>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', paddingTop: '0.3rem', borderTop: '1px solid var(--border-subtle)' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={opts.normalizeSpelling}
              onChange={(e) => setOpts((p) => ({ ...p, normalizeSpelling: e.target.checked }))}
            />
            <span>{t('Alle Schreibweisen (Seyn · Sein)', 'Normalize spelling (Seyn · Sein)')}</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={opts.caseSensitive}
              onChange={(e) => setOpts((p) => ({ ...p, caseSensitive: e.target.checked }))}
            />
            <span>{t('Groß-/Kleinschreibung beachten', 'Case sensitive')}</span>
          </label>
        </div>

        {result.discoveredForms.length > 0 && (
          <div style={{ paddingTop: '0.4rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div className="division-label" style={{ marginBottom: '0.35rem' }}>
              {t('Gefundene Wortformen', 'Matched forms')}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {result.discoveredForms.map((f) => (
                <span key={f} className="cite-pill">
                  {f}
                </span>
              ))}
            </div>
          </div>
        )}
      </aside>
    </main>
  );
};
