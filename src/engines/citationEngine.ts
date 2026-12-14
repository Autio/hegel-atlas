import { PASSAGES, WORKS, WORKS_BY_ID } from '../data/corpus';
import { LEXICON } from '../data/lexicon';
import type { Passage } from '../types/hegel';

export interface JumpResult {
  kind: 'passage' | 'work' | 'lexicon' | 'synoptic' | 'system' | 'search';
  id: string;
  label: string;
  sublabel: string;
}

/**
 * Parse canonical Hegel citations (GW 9:109, TWA 3:145, PhG § 178, Enz § 88 Z,
 * PR § 142, WdL, etc.) or concept/work queries for the universal omnibox.
 */
export function resolveOmniboxQuery(rawInput: string): JumpResult[] {
  const q = rawInput.trim();
  if (!q) return [];
  const lower = q.toLowerCase();
  const normalized = lower.replace(/\s+/g, ' ');
  const results: JumpResult[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: JumpResult) => {
    const key = `${item.kind}:${item.id}`;
    if (!seen.has(key)) {
      seen.add(key);
      results.push(item);
    }
  };

  // 1. Direct GW / TWA / § / siglum matching on passages
  for (const p of PASSAGES) {
    const work = WORKS_BY_ID[p.workId];
    const siglum = work?.siglum.toLowerCase() ?? '';
    const gwLower = p.ref.gw.toLowerCase();
    const twaLower = p.ref.twa.toLowerCase();
    const paraLower = (p.ref.paragraph ?? '').toLowerCase();
    const titleDe = p.titleDe.toLowerCase();
    const titleEn = p.titleEn.toLowerCase();

    const paraNumMatch = normalized.match(/^(phg|enz|pr|wdl)?\s*§?\s*(\d+)\s*(z|a)?$/);
    let directParaHit = false;
    if (paraNumMatch) {
      const [, maybeSig, num, maybeLayer] = paraNumMatch;
      const matchesSig = !maybeSig || maybeSig === siglum;
      const matchesNum = paraLower.includes(`§ ${num}`) || paraLower.includes(`§${num}`);
      const matchesLayer =
        !maybeLayer ||
        (maybeLayer === 'z' && p.layer === 'zusatz') ||
        (maybeLayer === 'a' && p.layer === 'anmerkung');
      if (matchesSig && matchesNum && matchesLayer) {
        directParaHit = true;
      }
    }

    if (
      directParaHit ||
      gwLower.includes(normalized) ||
      twaLower.includes(normalized) ||
      (paraLower && paraLower.includes(normalized)) ||
      titleDe.includes(normalized) ||
      titleEn.includes(normalized) ||
      `${siglum} ${titleDe}`.includes(normalized)
    ) {
      pushUnique({
        kind: 'passage',
        id: p.id,
        label: `${work?.siglum ?? ''} · ${p.titleDe}`,
        sublabel: `${p.ref.gw} · ${p.ref.twa}${p.ref.paragraph ? ` · ${p.ref.paragraph}` : ''}`,
      });
    }
  }

  // 2. Works by siglum or title
  for (const w of WORKS) {
    if (
      w.siglum.toLowerCase() === normalized ||
      w.titleDe.toLowerCase().includes(normalized) ||
      w.titleEn.toLowerCase().includes(normalized) ||
      w.shortTitleDe.toLowerCase().includes(normalized) ||
      w.twaVol.toLowerCase().includes(normalized) ||
      w.gwVol.toLowerCase().includes(normalized)
    ) {
      const firstPassage = w.sections[0]?.passageIds[0];
      if (firstPassage) {
        pushUnique({
          kind: 'work',
          id: firstPassage,
          label: `${w.siglum} — ${w.titleDe}`,
          sublabel: `${w.twaVol} · ${w.gwVol} (${w.yearLabel})`,
        });
      }
    }
  }

  // 3. Lexicon concepts
  for (const entry of LEXICON) {
    if (
      entry.termDe.toLowerCase().includes(normalized) ||
      entry.termEn.toLowerCase().includes(normalized) ||
      entry.variants.some((v) => v.toLowerCase().includes(normalized))
    ) {
      pushUnique({
        kind: 'lexicon',
        id: entry.id,
        label: `${entry.termDe} (${entry.termEn})`,
        sublabel: 'Spekulatives Lexikon',
      });
    }
  }

  // 4. Special synoptic & system shortcuts
  if (/(1812|1832|synopt|1817|1827|vergleich|diff)/.test(normalized)) {
    pushUnique({
      kind: 'synoptic',
      id: 'wdl-1812-1832',
      label: 'Synoptischer Editionsvergleich (1812/1832 · 1817/1827/1830)',
      sublabel: 'Open-Book Doppelseite',
    });
  }
  if (/(system|atlas|triad|graph|pfad|path)/.test(normalized)) {
    pushUnique({
      kind: 'system',
      id: 'sys-sein',
      label: 'Dialektischer System-Atlas (Logik · Natur · Geist)',
      sublabel: 'Interaktiver Systemgraph',
    });
  }

  // Always offer full-corpus search at the bottom
  pushUnique({
    kind: 'search',
    id: q,
    label: `Im gesamten Korpus suchen: „${q}“`,
    sublabel: 'Volltextsuche (DE / EN · Konkordanz)',
  });

  return results.slice(0, 8);
}

export type CitationFormat = 'intext' | 'footnote-de' | 'footnote-en' | 'bibtex';

export function formatCitation(passage: Passage, format: CitationFormat, quote?: string): string {
  const work = WORKS_BY_ID[passage.workId];
  const siglum = work?.siglum ?? 'Hegel';
  const para = passage.ref.paragraph ? `, ${passage.ref.paragraph}` : '';
  const lineSuffix = passage.ref.lines
    ? `, Z. ${passage.ref.lines.includes('.') ? passage.ref.lines.split('.').slice(1).join('.') : passage.ref.lines}`
    : '';
  const snippet = quote ? `„${quote.trim()}“ ` : '';

  switch (format) {
    case 'intext':
      return `${snippet}(${siglum}${para}; ${passage.ref.gw}; ${passage.ref.twa})`;
    case 'footnote-de':
      return `${snippet}G. W. F. Hegel, ${work?.titleDe ?? ''}${para}, in: Gesammelte Werke (${passage.ref.gw}${lineSuffix}) / Theorie-Werkausgabe (${passage.ref.twa}), hg. v. Hegel Atlas.`;
    case 'footnote-en':
      return `${quote ? `"${quote.trim()}" ` : ''}G. W. F. Hegel, ${work?.titleEn ?? ''}${para}, in: Gesammelte Werke (${passage.ref.gw}) / Suhrkamp TWA (${passage.ref.twa}), Hegel Atlas Digital Edition.`;
    case 'bibtex':
      return `@incollection{hegel_${passage.workId}_${passage.ref.year},
  author    = {Hegel, Georg Wilhelm Friedrich},
  title     = {${work?.titleDe ?? ''}},
  booktitle = {Gesammelte Werke (${passage.ref.gw}) / Theorie-Werkausgabe (${passage.ref.twa})},
  year      = {${passage.ref.year}},
  note      = {${passage.titleDe}${para}, Hegel Atlas}
}`;
  }
}

/**
 * Splits a passage into clickable grammatical sentences while preserving punctuation.
 */
export function splitSentences(text: string): string[] {
  // Protect common German scholarly abbreviations (d. h., z. B., vgl., bzw., u. a.) from splitting
  const protectedText = text
    .replace(/\b(d|z|u|s|v)\.\s*([hBafv])\./g, '$1\u0000 $2\u0000')
    .replace(/\b(vgl|bzw|etc|ca|Nr|Bd|Aufl)\./gi, '$1\u0000');

  const matches = protectedText.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  if (!matches) return [text];
  return matches.map((s) => s.replace(/\u0000/g, '.').trim()).filter(Boolean);
}

/**
 * Applies authentic 19th-century German Fraktur long-s (ſ) rules and historical
 * 'Seyn' orthography for the 'Historisch' typography profile.
 */
export function toHistoricalFrakturText(text: string): string {
  // Replace modern Sein/Dasein/Bewußtsein with historical Seyn forms, then medial s -> ſ
  let out = text
    .replace(/\bSein\b/g, 'Seyn')
    .replace(/\bDasein\b/g, 'Daseyn')
    .replace(/bewußtsein\b/gi, (m) => m.slice(0, -4) + 'seyn');

  // Apply medial long-s (ſ) before lowercase letters (excluding round-s at word end or before punctuation)
  out = out.replace(/s(?=[a-zäöü])/g, 'ſ');
  // Fix common German prefixes where round-s is traditional before consonant (e.g. aus-, das, was, es)
  out = out.replace(/\b(au|da|wa|e)ſ(?=[bcdfghjklmnpqrstvwxz])/gi, '$1s');
  return out;
}
