import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Columns2, Printer, Search } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';

interface AGAnnotation {
  marker: string;
  germanTerm: string;
  rendering2026: string;
  rationale: string;
}

interface AGPage {
  page: number;
  title: string;
  paragraphs: Array<{ startLine: number; kind: string; en: string }>;
  annotations?: AGAnnotation[];
}

interface AGBundle {
  volumeId: string;
  edition: string;
  translators: string;
  year: number;
  pages: Record<string, AGPage>;
}

const VOLUME_META: Record<string, { siglum: string; labelDe: string; labelEn: string }> = {
  'wdl-1-de': {
    siglum: 'WdL I',
    labelDe: 'Wissenschaft der Logik · Band 1 (Sein & Wesen)',
    labelEn: 'Science of Logic · Vol. 1 (Being & Essence)',
  },
  'wdl-2-de': {
    siglum: 'WdL II',
    labelDe: 'Wissenschaft der Logik · Band 2 (Begriff & Idee)',
    labelEn: 'Science of Logic · Vol. 2 (Concept & Idea)',
  },
  'phg-1807-de': {
    siglum: 'PhG',
    labelDe: 'Phänomenologie des Geistes (1807)',
    labelEn: 'Phenomenology of Spirit (1807)',
  },
};

const CONSTITUTION_TERMS = [
  { de: 'Aufheben / Aufhebung', en: 'sublate / sublation', avoid: 'mere "abolish" or "supersede"' },
  { de: 'Begriff', en: 'Concept', avoid: 'archaic "Notion"' },
  { de: 'Dasein / Daseyn', en: 'Determinate Being (Dasein)', avoid: 'conflating with Book II Existenz' },
  { de: 'Vorstellung', en: 'representation', avoid: '"imagination" (Einbildungskraft)' },
  { de: 'Wirklichkeit', en: 'actuality', avoid: 'bare empirical "reality"' },
  { de: 'Bestimmtheit', en: 'determinacy', avoid: 'archaic "determinateness"' },
  { de: 'Moment', en: 'moment (active factor / lever torque)', avoid: 'temporal "instant"' },
  { de: 'Entäußerung', en: 'externalization / relinquishment', avoid: 'reducing to mere "loss"' },
  { de: 'Er-Innerung', en: 'inwardizing recollection', avoid: 'flat "memory"' },
  { de: 'Trieb', en: 'drive', avoid: 'passive "impulse"' },
  { de: 'eigner Sinn / Eigensinn', en: 'mind of one’s own / stubbornness', avoid: 'losing the wordplay' },
];

const BASE_URL = import.meta.env.BASE_URL || '/';

export const AutioGeminiView: React.FC = () => {
  const { openFullVolumePage, navigate, t } = useAtlas();
  const [bundles, setBundles] = useState<AGBundle[]>([]);
  const [tab, setTab] = useState<'pages' | 'annotations' | 'constitution'>('pages');
  const [volFilter, setVolFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    Promise.all(
      ['wdl-1-de', 'wdl-2-de', 'phg-1807-de'].map((id) =>
        fetch(`${BASE_URL}corpus/autio-gemini-2026/${id}.json`)
          .then((r) => (r.ok ? (r.json() as Promise<AGBundle>) : null))
          .catch(() => null)
      )
    ).then((res) => {
      setBundles(res.filter((b): b is AGBundle => Boolean(b)));
    });
  }, []);

  const allPages = useMemo(() => {
    const out: Array<{ volumeId: string; siglum: string; page: AGPage }> = [];
    for (const b of bundles) {
      if (volFilter !== 'all' && b.volumeId !== volFilter) continue;
      const meta = VOLUME_META[b.volumeId];
      const sorted = Object.values(b.pages).sort((a, b2) => a.page - b2.page);
      for (const pg of sorted) {
        out.push({ volumeId: b.volumeId, siglum: meta?.siglum ?? b.volumeId, page: pg });
      }
    }
    const q = query.trim().toLowerCase();
    if (!q) return out;
    return out.filter(
      (item) =>
        item.page.title.toLowerCase().includes(q) ||
        item.siglum.toLowerCase().includes(q) ||
        String(item.page.page).includes(q) ||
        item.page.paragraphs.some((p) => p.en.toLowerCase().includes(q))
    );
  }, [bundles, volFilter, query]);

  const allAnnotations = useMemo(() => {
    const out: Array<{ volumeId: string; siglum: string; pageNum: number; ann: AGAnnotation }> = [];
    for (const b of bundles) {
      if (volFilter !== 'all' && b.volumeId !== volFilter) continue;
      const meta = VOLUME_META[b.volumeId];
      const sorted = Object.values(b.pages).sort((a, b2) => a.page - b2.page);
      for (const pg of sorted) {
        for (const ann of pg.annotations ?? []) {
          out.push({ volumeId: b.volumeId, siglum: meta?.siglum ?? b.volumeId, pageNum: pg.page, ann });
        }
      }
    }
    const q = query.trim().toLowerCase();
    if (!q) return out;
    return out.filter(
      (x) =>
        x.ann.germanTerm.toLowerCase().includes(q) ||
        x.ann.rendering2026.toLowerCase().includes(q) ||
        x.ann.rationale.toLowerCase().includes(q) ||
        x.ann.marker.toLowerCase().includes(q)
    );
  }, [bundles, volFilter, query]);

  const totalPages = bundles.reduce((sum, b) => sum + Object.keys(b.pages).length, 0);
  const totalNotes = bundles.reduce(
    (sum, b) =>
      sum + Object.values(b.pages).reduce((s2, pg) => s2 + (pg.annotations?.length ?? 0), 0),
    0
  );

  return (
    <main className="synoptic-view">
      <div className="atlas-card" style={{ padding: '1.1rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div className="card-meta-mono">
              {totalPages} {t('Seiten', 'Pages')} · {totalNotes} {t('Anmerkungen', 'Translator Notes')} · DE ↔ EN
            </div>
            <h1 style={{ fontSize: '1.55rem', margin: '0.2rem 0' }}>
              The Autio–Gemini Translation (2026)
            </h1>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              {t(
                'Neue, quellentreue englische Übersetzung mit philologischen Anmerkungen und textkritischen Korrekturen.',
                'Fresh open-licensed English translation of Hegel with philological notes and critical OCR emendations.'
              )}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => navigate('synoptic', 'autio-gemini-2026')}
            >
              <Columns2 size={14} />
              {t('1929 vs. 2026 Synoptik', '1929 vs. 2026 Synoptic')}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => window.print()}>
              <Printer size={14} />
              {t('Drucken / PDF', 'Print / PDF')}
            </button>
          </div>
        </div>

        {/* Tabs & Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm${tab === 'pages' ? ' active-pill' : ''}`}
              onClick={() => setTab('pages')}
            >
              {t(`Übersetzte Seiten (${totalPages})`, `Translated Pages (${totalPages})`)}
            </button>
            <button
              type="button"
              className={`btn btn-sm${tab === 'annotations' ? ' active-pill' : ''}`}
              onClick={() => setTab('annotations')}
            >
              {t(`Übersetzer-Notizen (${totalNotes})`, `Translator Notes (${totalNotes})`)}
            </button>
            <button
              type="button"
              className={`btn btn-sm${tab === 'constitution' ? ' active-pill' : ''}`}
              onClick={() => setTab('constitution')}
            >
              {t('Terminologie-Konstitution', 'Terminology Constitution')}
            </button>
          </div>

          {tab !== 'constitution' && (
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {(['all', 'wdl-1-de', 'wdl-2-de', 'phg-1807-de'] as const).map((vid) => (
                <button
                  key={vid}
                  type="button"
                  className={`btn btn-sm${volFilter === vid ? ' active-pill' : ''}`}
                  onClick={() => setVolFilter(vid)}
                >
                  {vid === 'all' ? t('Alle', 'All') : VOLUME_META[vid].siglum}
                </button>
              ))}
              <div className="omnibox-input-row" style={{ borderRadius: 'var(--radius-sm)', padding: '0.2rem 0.55rem', width: '13rem' }}>
                <Search size={13} style={{ color: 'var(--ink-muted)' }} />
                <input
                  type="search"
                  className="omnibox-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('Filtern…', 'Filter…')}
                  style={{ fontSize: '0.82rem' }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {tab === 'pages' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(22rem, 1fr))', gap: '0.8rem' }}>
          {allPages.map(({ volumeId, siglum, page }) => (
            <article
              key={`${volumeId}-${page.page}`}
              className="atlas-card"
              style={{ padding: '0.95rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                <span className="work-siglum">
                  {siglum} · p. {page.page}
                </span>
                <span className="omnibox-item-sub">
                  {page.annotations?.length ?? 0} {t('Anm.', 'notes')}
                </span>
              </div>
              <h2 style={{ fontSize: '1.02rem', margin: 0 }}>{page.title}</h2>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-reading)',
                  fontSize: '0.86rem',
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.5,
                }}
              >
                {(page.paragraphs.find((p) => p.kind === 'p')?.en ?? '').slice(0, 155)}…
              </p>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
                onClick={() => openFullVolumePage(volumeId, page.page)}
              >
                <BookOpen size={13} />
                {t('DE ↔ EN lesen ›', 'Read DE ↔ EN ›')}
              </button>
            </article>
          ))}
        </div>
      )}

      {tab === 'annotations' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(21rem, 1fr))', gap: '0.75rem' }}>
          {allAnnotations.map(({ volumeId, siglum, pageNum, ann }) => (
            <article
              key={`${volumeId}-${pageNum}-${ann.marker}`}
              className="atlas-card"
              style={{
                padding: '0.85rem 1rem',
                borderInlineStart: '3px solid var(--accent-gold)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                <span className="work-siglum">{ann.marker}</span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => openFullVolumePage(volumeId, pageNum)}
                >
                  {siglum} p. {pageNum} ›
                </button>
              </div>
              <div style={{ fontSize: '0.9rem' }}>
                <strong>{ann.germanTerm}</strong> → <em style={{ color: 'var(--accent-gold)' }}>{ann.rendering2026}</em>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                {ann.rationale}
              </p>
            </article>
          ))}
        </div>
      )}

      {tab === 'constitution' && (
        <section className="atlas-card">
          <h2 style={{ fontSize: '1.18rem', marginBottom: '0.75rem' }}>
            {t('Terminologie-Konstitution (Autio–Gemini 2026)', 'Terminology Constitution (Autio–Gemini 2026)')}
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'start', color: 'var(--ink-muted)' }}>
                  <th style={{ padding: '0.5rem 0.4rem' }}>{t('Deutscher Terminus', 'German Term')}</th>
                  <th style={{ padding: '0.5rem 0.4rem' }}>Autio–Gemini (2026)</th>
                  <th style={{ padding: '0.5rem 0.4rem' }}>{t('Vermieden', 'Avoided')}</th>
                </tr>
              </thead>
              <tbody>
                {CONSTITUTION_TERMS.map((row) => (
                  <tr key={row.de} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.55rem 0.4rem', fontWeight: 600 }}>{row.de}</td>
                    <td style={{ padding: '0.55rem 0.4rem', fontStyle: 'italic', color: 'var(--accent-gold)' }}>
                      {row.en}
                    </td>
                    <td style={{ padding: '0.55rem 0.4rem', color: 'var(--ink-secondary)' }}>{row.avoid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
};
