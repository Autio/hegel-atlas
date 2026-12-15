import React, { useMemo, useState } from 'react';
import { BookOpen, Database, Search } from 'lucide-react';
import { LEXICON, LEXICON_BY_ID } from '../data/lexicon';
import { PASSAGES_BY_ID, WORKS_BY_ID } from '../data/corpus';
import { computeWordFrequency } from '../engines/searchEngine';
import { loadCorpusManifest, searchFullCorpus } from '../engines/fullCorpusEngine';
import { useAtlas } from '../context/AtlasContext';
import type { LexiconEntry } from '../types/hegel';

export const LexiconView: React.FC = () => {
  const { selectedLexiconId, setSelectedLexiconId, openPassage, navigate, t } = useAtlas();
  const [filter, setFilter] = useState('');
  const [category, setCategory] = useState<'all' | LexiconEntry['category']>('all');
  const [fullScan, setFullScan] = useState<{
    termId: string;
    total: number;
    rows: Array<{ id: string; siglum: string; count: number }>;
  } | null>(null);
  const [scanning, setScanning] = useState(false);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return LEXICON.filter((e) => {
      if (category !== 'all' && e.category !== category) return false;
      if (!q) return true;
      return (
        e.termDe.toLowerCase().includes(q) ||
        e.termEn.toLowerCase().includes(q) ||
        e.shortDefDe.toLowerCase().includes(q) ||
        e.shortDefEn.toLowerCase().includes(q)
      );
    });
  }, [filter, category]);

  const active =
    (selectedLexiconId && LEXICON_BY_ID[selectedLexiconId]) || filtered[0] || LEXICON[0];

  const freq = useMemo(
    () => computeWordFrequency(active.variants[0] ?? active.termDe.split(/\s+/)[0]),
    [active]
  );
  const maxFreq = Math.max(1, ...freq.byWork.map((b) => b.count));

  const runFullCorpusScan = async () => {
    setScanning(true);
    try {
      const term = active.variants[0] ?? active.termDe.split(/[\s/]+/)[0];
      const [manifest, res] = await Promise.all([
        loadCorpusManifest(),
        searchFullCorpus(term, { maxHits: 1 }),
      ]);
      const rows = manifest.volumes
        .map((v) => ({ id: v.id, siglum: v.siglum, count: res.countsByVolume[v.id] ?? 0 }))
        .filter((r) => r.count > 0)
        .sort((a, b) => b.count - a.count);
      setFullScan({ termId: active.id, total: res.totalOccurrences, rows });
    } finally {
      setScanning(false);
    }
  };

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1rem 1.3rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>
          {t('Spekulatives Lexikon', 'Speculative Lexicon')}
        </h1>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
          {t(
            '24 Grundbegriffe · Übersetzer-Matrix (Miller, Pinkard, di Giovanni, Nisbet) · Korpus-Häufigkeit.',
            '24 core terms · translator matrix (Miller, Pinkard, di Giovanni, Nisbet) · corpus frequency.'
          )}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(16rem, 20rem) minmax(0, 1fr)', gap: '1.2rem', alignItems: 'start' }}>
        {/* Left Concept List */}
        <aside className="atlas-card" style={{ padding: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="omnibox-input-row" style={{ borderRadius: 'var(--radius-sm)', padding: '0.32rem 0.65rem' }}>
            <Search size={14} style={{ color: 'var(--ink-muted)' }} />
            <input
              type="search"
              className="omnibox-input"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={t('Begriff filtern…', 'Filter terms…')}
              style={{ fontSize: '0.86rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
            {(
              [
                { id: 'all', de: 'Alle', en: 'All' },
                { id: 'methode', de: 'Methode', en: 'Method' },
                { id: 'logik', de: 'Logik', en: 'Logic' },
                { id: 'geist', de: 'Geist', en: 'Spirit' },
                { id: 'recht', de: 'Recht', en: 'Right' },
                { id: 'aesthetik', de: 'Ästhetik', en: 'Aesthetics' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`btn btn-sm${category === cat.id ? ' active-pill' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {t(cat.de, cat.en)}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', maxHeight: '34rem', overflowY: 'auto' }}>
            {filtered.map((entry) => {
              const isSelected = entry.id === active.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  className="work-row-btn"
                  style={
                    isSelected
                      ? { borderColor: 'var(--accent-gold)', background: 'var(--accent-gold-soft)' }
                      : undefined
                  }
                  onClick={() => setSelectedLexiconId(entry.id)}
                >
                  <span className="work-title">{entry.termDe}</span>
                  <span className="work-meta">{entry.termEn}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Entry Detail */}
        <article className="atlas-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div>
            <span className="work-siglum">{active.category.toUpperCase()}</span>
            <h2 style={{ fontSize: '1.75rem', margin: '0.4rem 0 0.2rem' }}>{active.termDe}</h2>
            <div style={{ fontFamily: 'var(--font-reading)', fontStyle: 'italic', color: 'var(--accent-gold)', fontSize: '1.05rem' }}>
              {active.termEn}
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '1.02rem', fontWeight: 600 }}>
            {t(active.shortDefDe, active.shortDefEn)}
          </p>

          <p style={{ margin: 0, fontFamily: 'var(--font-reading)', fontSize: '1rem', lineHeight: 1.7, maxWidth: '65ch' }}>
            {t(active.speculativeDe, active.speculativeEn)}
          </p>

          <div
            style={{
              background: 'var(--bg-panel)',
              borderInlineStart: '3px solid var(--accent-prussian)',
              padding: '0.75rem 1rem',
              borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
              fontSize: '0.9rem',
            }}
          >
            <strong>{t('Wichtige Abgrenzung: ', 'Crucial Distinction: ')}</strong>
            {t(active.distinctionDe, active.distinctionEn)}
          </div>

          {/* Translator Matrix + Corpus Frequency side by side */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-panel)', borderRadius: 'var(--radius-sm)', padding: '0.9rem', border: '1px solid var(--border-subtle)' }}>
              <div className="division-label" style={{ marginBottom: '0.55rem' }}>
                {t('Englische Übersetzungs-Matrix', 'English Translator Comparison')}
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'start', color: 'var(--ink-muted)' }}>
                    <th style={{ padding: '0.3rem 0.2rem' }}>{t('Übersetzer', 'Translator')}</th>
                    <th style={{ padding: '0.3rem 0.2rem' }}>{t('Werk', 'Work')}</th>
                    <th style={{ padding: '0.3rem 0.2rem' }}>{t('Wiedergabe', 'Rendering')}</th>
                  </tr>
                </thead>
                <tbody>
                  {active.translations.map((tr) => (
                    <tr key={`${tr.translator}-${tr.work}`} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '0.38rem 0.2rem', fontWeight: 600 }}>{tr.translator}</td>
                      <td style={{ padding: '0.38rem 0.2rem', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>{tr.work}</td>
                      <td style={{ padding: '0.38rem 0.2rem', fontStyle: 'italic' }}>{tr.rendering}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ background: 'var(--bg-panel)', borderRadius: 'var(--radius-sm)', padding: '0.9rem', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem', gap: '0.4rem' }}>
                <span className="division-label">
                  {fullScan?.termId === active.id
                    ? t('Volltext-Häufigkeit (1,93M)', 'Full-Corpus Frequency (1.93M)')
                    : t('Häufigkeit nach Werk', 'Corpus Frequency by Work')}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => void runFullCorpusScan()}
                  disabled={scanning}
                >
                  <Database size={12} />
                  {scanning ? '…' : t('1,93M scannen', 'Scan 1.93M')}
                </button>
              </div>
              {fullScan?.termId === active.id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
                  <div className="omnibox-item-sub" style={{ marginBottom: '0.2rem' }}>
                    {fullScan.total.toLocaleString()} {t('Treffer im Gesamtkorpus', 'hits across 13 volumes')}
                  </div>
                  {fullScan.rows.map((row) => {
                    const maxFull = Math.max(1, fullScan.rows[0]?.count ?? 1);
                    return (
                      <button
                        key={row.id}
                        type="button"
                        className="freq-bar-row"
                        style={{ background: 'none', border: 'none', padding: 0, textAlign: 'start' }}
                        onClick={() => navigate('search', active.variants[0] ?? active.termDe.split(/[\s/]+/)[0])}
                        title={t('Im Gesamtkorpus suchen', 'Search in full corpus')}
                      >
                        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)', fontSize: '0.7rem' }}>
                          {row.siglum}
                        </span>
                        <div className="freq-bar-track">
                          <div className="freq-bar-fill" style={{ width: `${(row.count / maxFull) * 100}%` }} />
                        </div>
                        <span style={{ fontFamily: 'var(--font-mono)', textAlign: 'end', color: 'var(--ink-muted)' }}>
                          {row.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {freq.byWork.map((row) => (
                    <div key={row.workId} className="freq-bar-row">
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-secondary)' }}>
                        {row.siglum}
                      </span>
                      <div className="freq-bar-track">
                        <div className="freq-bar-fill" style={{ width: `${(row.count / maxFreq) * 100}%` }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', textAlign: 'end', color: 'var(--ink-muted)' }}>
                        {row.count}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Key Passages & Related Concepts */}
          <div>
            <div className="division-label" style={{ marginBottom: '0.45rem' }}>
              {t('Zentrale Primärstellen', 'Key Primary Passages')}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {active.keyPassageIds.map((pid) => {
                const p = PASSAGES_BY_ID[pid];
                const w = p ? WORKS_BY_ID[p.workId] : null;
                if (!p) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    className="btn btn-sm"
                    onClick={() => openPassage(pid)}
                  >
                    <BookOpen size={13} />
                    {w?.siglum} · {p.ref.paragraph ?? p.ref.gw} — {t(p.titleDe, p.titleEn)}
                  </button>
                );
              })}
            </div>
          </div>

          {active.relatedIds.length > 0 && (
            <div>
              <div className="division-label" style={{ marginBottom: '0.45rem' }}>
                {t('Verwandte Begriffe', 'Related Dialectical Terms')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {active.relatedIds.map((rid) => {
                  const rel = LEXICON_BY_ID[rid];
                  if (!rel) return null;
                  return (
                    <button
                      key={rid}
                      type="button"
                      className="chip-btn"
                      onClick={() => setSelectedLexiconId(rid)}
                    >
                      {rel.termDe}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </article>
      </div>
    </main>
  );
};
