import React, { useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { MOTTOS, WORKS } from '../data/corpus';
import { useAtlas } from '../context/AtlasContext';
import { Omnibox } from '../components/Omnibox';

export const HomeView: React.FC = () => {
  const { navigate, openPassage, openFullVolumePage, t } = useAtlas();
  const [mottoIdx, setMottoIdx] = useState(0);
  const motto = MOTTOS[mottoIdx];

  const divI = WORKS.filter((w) => w.division === 'I');
  const divII = WORKS.filter((w) => w.division === 'II');
  const divIII = WORKS.filter((w) => w.division === 'III');

  return (
    <main className="home-view">
      {/* Subtle Minerva Dusk / Circle of Circles Backdrop */}
      <div className="home-backdrop" aria-hidden="true">
        <svg
          viewBox="0 0 1440 560"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: '100%', height: '100%' }}
        >
          <defs>
            <radialGradient id="minervaGlow" cx="50%" cy="28%" r="55%">
              <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.11" />
              <stop offset="65%" stopColor="var(--accent-prussian)" stopOpacity="0.04" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="560" fill="url(#minervaGlow)" />
          <g stroke="var(--accent-gold)" strokeOpacity="0.14" strokeWidth="1">
            <circle cx="720" cy="210" r="140" />
            <circle cx="720" cy="210" r="240" strokeDasharray="3 6" />
            <circle cx="720" cy="210" r="350" />
            <path d="M720 35 L872 298 L568 298 Z" strokeOpacity="0.12" />
            <line x1="120" y1="210" x2="1320" y2="210" strokeOpacity="0.07" />
            <line x1="720" y1="10" x2="720" y2="490" strokeOpacity="0.07" />
          </g>
        </svg>
      </div>

      <section className="home-hero">
        <div className="hero-coord-line">
          {t('52°31′ N · Berlin · 13 Bände (DE & EN) · 1,93 Mio. Wörter', '52°31′ N · Berlin · 13 Volumes (DE & EN) · 1.93M Words')}
        </div>

        <h1 className="hero-title">Hegel Atlas</h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            className="hero-motto-card"
            onClick={() => openPassage(motto.passageId)}
            title={t('Im Text öffnen', 'Open in reader')}
          >
            <p className="hero-motto-quote" lang={t('de', 'en')}>
              „{t(motto.quoteDe, motto.quoteEn)}“
            </p>
            <span className="hero-motto-cite">{motto.citation}</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMottoIdx((i) => (i + 1) % MOTTOS.length)}
            title={t(`Nächstes Motto (${mottoIdx + 1}/${MOTTOS.length})`, `Next quote (${mottoIdx + 1}/${MOTTOS.length})`)}
            aria-label={t('Nächstes Motto', 'Next quote')}
            style={{ gap: '0.25rem', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', padding: '0.3rem 0.45rem' }}
          >
            <RefreshCw size={13} />
            <span>
              {mottoIdx + 1}/{MOTTOS.length}
            </span>
          </button>
        </div>

        <Omnibox />

        <div className="hero-quick-chips">
          {[
            { label: 'GW 9:109', action: () => openPassage('phg-hk-1') },
            { label: 'Autio–Gemini 2026', action: () => navigate('synoptic', 'autio-gemini-2026') },
            { label: 'WdL 1812 / 1832', action: () => navigate('synoptic', 'wdl-1812-1832') },
            { label: 'Kant ↔ Hegel', action: () => navigate('synoptic', 'kant-hegel') },
            { label: 'Enz § 88 Z', action: () => openPassage('enz-88-z') },
            { label: 'Aufhebung', action: () => navigate('lexicon', 'aufhebung') },
          ].map((chip) => (
            <button key={chip.label} type="button" className="chip-btn" onClick={chip.action}>
              {chip.label}
            </button>
          ))}
        </div>
      </section>

      <div className="home-content">
        {/* Werkausgabe — flat, open 3-column index (no 3-level nested boxes) */}
        <section className="home-section" aria-labelledby="volumes-heading">
          <div className="section-heading-row">
            <h2 id="volumes-heading">{t('Bände', 'Volumes')}</h2>
            <span className="section-sub">GW · TWA 1–20 · §</span>
          </div>

          <div className="divisions-grid">
            <div className="division-col flat">
              <div className="division-label">{t('I · Frühe & Jenaer Schriften', 'I · Early & Jena')}</div>
              {divI.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className="work-row-btn"
                  onClick={() => openPassage(w.sections[0].passageIds[0])}
                >
                  <div className="work-row-top">
                    <span className="work-siglum">{w.siglum}</span>
                    <span className="work-vols">
                      {w.twaVol} · {w.gwVol}
                    </span>
                  </div>
                  <div className="work-title">{t(w.shortTitleDe, w.shortTitleEn)}</div>
                  <div className="work-meta">
                    {w.place}, {w.yearLabel}
                  </div>
                </button>
              ))}
            </div>

            <div className="division-col flat">
              <div className="division-label">{t('II · Hauptwerke', 'II · Major Works')}</div>
              {divII.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className="work-row-btn"
                  onClick={() => openPassage(w.sections[0].passageIds[0])}
                >
                  <div className="work-row-top">
                    <span className="work-siglum">{w.siglum}</span>
                    <span className="work-vols">
                      {w.twaVol} · {w.gwVol}
                    </span>
                  </div>
                  <div className="work-title">{t(w.shortTitleDe, w.shortTitleEn)}</div>
                  <div className="work-meta">
                    {w.place}, {w.yearLabel}
                  </div>
                </button>
              ))}
            </div>

            <div className="division-col flat">
              <div className="division-label">{t('III · Berliner Vorlesungen', 'III · Berlin Lectures')}</div>
              {divIII.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className="work-row-btn"
                  onClick={() => openPassage(w.sections[0].passageIds[0])}
                >
                  <div className="work-row-top">
                    <span className="work-siglum">{w.siglum}</span>
                    <span className="work-vols">
                      {w.twaVol} · {w.gwVol}
                    </span>
                  </div>
                  <div className="work-title">{t(w.shortTitleDe, w.shortTitleEn)}</div>
                  <div className="work-meta">
                    {w.place}, {w.yearLabel}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Instruments — restrained, crisp, zero pill-badge clutter */}
        <section className="home-section" aria-labelledby="instruments-heading">
          <div className="section-heading-row">
            <h2 id="instruments-heading">{t('Werkzeuge', 'Instruments')}</h2>
            <span className="section-sub">{t('Offen · ohne Konto', 'Open · no account')}</span>
          </div>

          <div className="feature-cards-grid">
            <button
              type="button"
              className="feature-card"
              onClick={() => openFullVolumePage('phg-1807-de', 1)}
            >
              <span className="card-meta-mono">{t('13 Bände · 6.643 S.', '13 Volumes · 6,643 pp.')}</span>
              <h3>{t('Volltext-Ausgabe', 'Complete Volumes')}</h3>
              <p>{t('DE: PhG, WdL I–II · EN: WdL (1929), Enz, Ästhetik, VGP I–III.', 'DE: PhG, WdL I–II · EN: Logic (1929), Enz, Aesthetics, VGP I–III.')}</p>
            </button>

            <button
              type="button"
              className="feature-card"
              onClick={() => openFullVolumePage('wdl-1-de', 71)}
            >
              <span className="card-meta-mono">{t('31 Seiten · 47 Anmerkungen', '31 Pages · 47 Translator Notes')}</span>
              <h3>Autio–Gemini (2026)</h3>
              <p>{t('Neue kommentierte Übersetzung: WdL I–II & PhG (DE ↔ EN).', 'New annotated translation: Logic I–II & Phenomenology (DE ↔ EN).')}</p>
            </button>

            <button
              type="button"
              className="feature-card"
              onClick={() => navigate('synoptic', 'wdl-1812-1832')}
            >
              <span className="card-meta-mono">1812/32 · 1817–30 · Kant</span>
              <h3>{t('Synoptik', 'Synoptic Diff')}</h3>
              <p>{t('Auflagenvergleich mit Wort-Diff.', 'Multi-edition spreads with word diff.')}</p>
            </button>

            <button type="button" className="feature-card" onClick={() => navigate('system')}>
              <span className="card-meta-mono">{t('Logik · Natur · Geist', 'Logic · Nature · Spirit')}</span>
              <h3>{t('System-Atlas', 'System Atlas')}</h3>
              <p>{t('Triaden-Graph und Herleitungspfad.', 'Triad graph and derivation pathfinder.')}</p>
            </button>

            <button type="button" className="feature-card" onClick={() => navigate('lexicon', 'aufhebung')}>
              <span className="card-meta-mono">{t('24 Grundbegriffe', '24 Core Terms')}</span>
              <h3>{t('Spekulatives Lexikon', 'Speculative Lexicon')}</h3>
              <p>{t('Übersetzer-Matrix & Korpus-Häufigkeit.', 'Translator matrix & corpus frequency.')}</p>
            </button>

            <button type="button" className="feature-card" onClick={() => navigate('ask')}>
              <span className="card-meta-mono">{t('Primärstellen', 'Primary Citations')}</span>
              <h3>{t('Fragen', 'Ask')}</h3>
              <p>{t('Stellengestützte Auskunft & Erörterung.', 'Passage-grounded answers, offline.')}</p>
            </button>

            <a
              className="feature-card"
              href="https://autio.github.io/projects/scienceoflogic/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <span className="card-meta-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                autio.github.io <ExternalLink size={11} />
              </span>
              <h3>Hegel Wheel</h3>
              <p>{t('Struktur der Wissenschaft der Logik (Kreisdiagramm).', 'Circular diagram of the Science of Logic.')}</p>
            </a>
          </div>
        </section>

        {/* Quiet Companion Footer */}
        <footer className="home-footer">
          <span>Hegel Atlas · {t('Offene digitale Ausgabe', 'Open digital edition')}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <a href="https://autio.github.io/projects/scienceoflogic/" target="_blank" rel="noopener noreferrer">
              Hegel Wheel (Logic) ↗
            </a>
            <a href="https://autio.github.io/projects/phenomenologyofspirit/" target="_blank" rel="noopener noreferrer">
              Phenomenology Diagram ↗
            </a>
            <a href="https://autio.github.io/projects/encyclopaediadiagram/" target="_blank" rel="noopener noreferrer">
              Encyclopedia Diagram ↗
            </a>
            <a href="https://github.com/Autio/hegel-atlas" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
};
