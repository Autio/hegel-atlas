import { PASSAGES, WORKS, WORKS_BY_ID } from '../data/corpus';
import type { Passage, SearchQueryOptions } from '../types/hegel';

export interface SearchHit {
  passage: Passage;
  workSiglum: string;
  workTitleDe: string;
  workTitleEn: string;
  year: number;
  score: number;
  matchCount: number;
  kwicLeft: string;
  kwicMatch: string;
  kwicRight: string;
  matchedSentence: string;
  matchedLang: 'de' | 'en';
}

export interface SearchResponse {
  hits: SearchHit[];
  totalOccurrences: number;
  countsByWork: Record<string, number>;
  discoveredForms: string[];
}

export function normalizeHegelianSpelling(text: string): string {
  return text
    .replace(/ſ/g, 's')
    .replace(/seyn/gi, (m) => (m[0] === 'S' ? 'Sein' : 'sein'))
    .replace(/th([aeiour])/gi, 't$1')
    .replace(/ß/g, 'ss');
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function wildcardToRegex(term: string, flags: string): RegExp {
  const escaped = escapeRegExp(term).replace(/\\\*/g, '\\w*').replace(/\\\?/g, '\\w');
  return new RegExp(escaped, flags);
}

export function defaultSearchOptions(query = ''): SearchQueryOptions {
  return {
    query,
    workIds: [],
    layers: [],
    periods: [],
    yearMin: 1800,
    yearMax: 1835,
    langScope: 'both',
    normalizeSpelling: true,
    caseSensitive: false,
    displayMode: 'kwic',
    sortBy: 'edition',
  };
}

export function searchCorpus(options: SearchQueryOptions): SearchResponse {
  const countsByWork: Record<string, number> = Object.fromEntries(WORKS.map((w) => [w.id, 0]));
  const formsSet = new Set<string>();
  const hits: SearchHit[] = [];
  let totalOccurrences = 0;

  const rawQuery = options.query.trim();
  const normQuery = options.normalizeSpelling ? normalizeHegelianSpelling(rawQuery) : rawQuery;
  const flags = options.caseSensitive ? 'g' : 'gi';

  const terms = normQuery
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);

  for (const passage of PASSAGES) {
    const work = WORKS_BY_ID[passage.workId];
    if (!work) continue;

    // Filter by year, period, layer, work
    if (passage.ref.year < options.yearMin || passage.ref.year > options.yearMax) continue;
    if (options.periods.length > 0 && !options.periods.includes(work.period)) continue;
    if (options.layers.length > 0 && !options.layers.includes(passage.layer)) continue;

    const candidateDe = options.normalizeSpelling
      ? normalizeHegelianSpelling(`${passage.titleDe} ${passage.textDe}`)
      : `${passage.titleDe} ${passage.textDe}`;
    const candidateEn = `${passage.titleEn} ${passage.textEn}`;

    const searchPool: Array<{ lang: 'de' | 'en'; raw: string; norm: string }> = [];
    if (options.langScope === 'de' || options.langScope === 'both') {
      searchPool.push({ lang: 'de', raw: passage.textDe, norm: candidateDe });
    }
    if (options.langScope === 'en' || options.langScope === 'both') {
      searchPool.push({ lang: 'en', raw: passage.textEn, norm: candidateEn });
    }

    const combined = searchPool.map((s) => s.norm).join(' \n ');
    const combinedCmp = options.caseSensitive ? combined : combined.toLowerCase();

    // Boolean constraints
    if (options.exclude?.trim()) {
      const exTerms = options.exclude.trim().split(/\s+/);
      if (exTerms.some((t) => combinedCmp.includes(options.caseSensitive ? t : t.toLowerCase()))) {
        continue;
      }
    }
    if (options.exactPhrase?.trim()) {
      const phrase = options.normalizeSpelling
        ? normalizeHegelianSpelling(options.exactPhrase.trim())
        : options.exactPhrase.trim();
      if (!combinedCmp.includes(options.caseSensitive ? phrase : phrase.toLowerCase())) {
        continue;
      }
    }
    if (options.mustInclude?.trim()) {
      const reqs = options.mustInclude.trim().split(/\s+/);
      const ok = reqs.every((t) => combinedCmp.includes(options.caseSensitive ? t : t.toLowerCase()));
      if (!ok) continue;
    }
    if (options.anyOf?.trim()) {
      const anys = options.anyOf.trim().split(/\s+/);
      const ok = anys.some((t) => combinedCmp.includes(options.caseSensitive ? t : t.toLowerCase()));
      if (!ok) continue;
    }

    // Proximity ("Nahe bei") check
    if (options.nearTerm?.trim() && terms.length > 0) {
      const dist = options.nearDistance ?? 10;
      const words = combinedCmp.split(/[^a-zäöüß0-9]+/i).filter(Boolean);
      const anchor = options.caseSensitive ? terms[0] : terms[0].toLowerCase();
      const target = options.caseSensitive ? options.nearTerm.trim() : options.nearTerm.trim().toLowerCase();
      let foundNear = false;
      for (let i = 0; i < words.length; i++) {
        if (words[i].includes(anchor)) {
          const start = Math.max(0, i - dist);
          const end = Math.min(words.length - 1, i + dist);
          for (let j = start; j <= end; j++) {
            if (j !== i && words[j].includes(target)) {
              foundNear = true;
              break;
            }
          }
        }
        if (foundNear) break;
      }
      if (!foundNear) continue;
    }

    // Match main query terms
    let bestLang: 'de' | 'en' = 'de';
    let firstMatchIndex = -1;
    let firstMatchText = '';
    let matchCount = 0;

    if (terms.length === 0) {
      matchCount = 1;
      firstMatchIndex = 0;
      firstMatchText = '';
    } else {
      for (const poolItem of searchPool) {
        let localCount = 0;
        let allTermsPresent = true;
        for (const term of terms) {
          const rx = wildcardToRegex(term, flags);
          const matches = Array.from(poolItem.norm.matchAll(rx));
          if (matches.length === 0) {
            allTermsPresent = false;
            break;
          }
          localCount += matches.length;
          for (const m of matches) {
            if (m[0]) formsSet.add(m[0]);
          }
          if (firstMatchIndex === -1 && matches[0]?.index !== undefined) {
            firstMatchIndex = matches[0].index;
            firstMatchText = matches[0][0];
            bestLang = poolItem.lang;
          }
        }
        if (allTermsPresent) {
          matchCount += localCount;
        }
      }
    }

    if (matchCount === 0) continue;

    // Count in heatmap BEFORE workId filter so user sees distribution across all works!
    countsByWork[passage.workId] = (countsByWork[passage.workId] ?? 0) + matchCount;

    if (options.workIds.length > 0 && !options.workIds.includes(passage.workId)) {
      continue;
    }

    totalOccurrences += matchCount;

    // Build KWIC & sentence excerpt
    const sourceText = bestLang === 'de' ? passage.textDe : passage.textEn;
    let kwicLeft = '';
    let kwicMatch = firstMatchText;
    let kwicRight = '';
    let matchedSentence = sourceText;

    if (terms.length > 0) {
      const rx = wildcardToRegex(terms[0], options.caseSensitive ? '' : 'i');
      const m = sourceText.match(rx);
      if (m && m.index !== undefined) {
        const idx = m.index;
        kwicMatch = m[0];
        const leftStart = Math.max(0, idx - 54);
        kwicLeft = (leftStart > 0 ? '…' : '') + sourceText.slice(leftStart, idx);
        const rightEnd = Math.min(sourceText.length, idx + kwicMatch.length + 64);
        kwicRight = sourceText.slice(idx + kwicMatch.length, rightEnd) + (rightEnd < sourceText.length ? '…' : '');

        // Extract enclosing sentence
        const sentences = sourceText.match(/[^.!?]+[.!?]+/g) ?? [sourceText];
        const foundSent = sentences.find((s) => rx.test(s));
        if (foundSent) matchedSentence = foundSent.trim();
      } else {
        kwicRight = sourceText.slice(0, 110) + (sourceText.length > 110 ? '…' : '');
      }
    } else {
      kwicRight = sourceText.slice(0, 120) + (sourceText.length > 120 ? '…' : '');
    }

    hits.push({
      passage,
      workSiglum: work.siglum,
      workTitleDe: work.titleDe,
      workTitleEn: work.titleEn,
      year: passage.ref.year,
      score: matchCount * 10 + (passage.titleDe.toLowerCase().includes(normQuery.toLowerCase()) ? 15 : 0),
      matchCount,
      kwicLeft,
      kwicMatch,
      kwicRight,
      matchedSentence,
      matchedLang: bestLang,
    });
  }

  if (options.sortBy === 'year') {
    hits.sort((a, b) => a.year - b.year);
  } else if (options.sortBy === 'relevance') {
    hits.sort((a, b) => b.score - a.score);
  }

  return {
    hits,
    totalOccurrences,
    countsByWork,
    discoveredForms: Array.from(formsSet).slice(0, 16),
  };
}

export interface WordFrequencyReport {
  word: string;
  totalHits: number;
  byWork: Array<{ workId: string; siglum: string; count: number }>;
  firstOccurrence?: { passageId: string; citation: string; year: number };
  inflections: Array<{ form: string; count: number }>;
}

/**
 * Computes corpus-wide frequency stats and volume bar chart data for the Nachschlagen panel.
 */
export function computeWordFrequency(rawWord: string): WordFrequencyReport {
  const clean = rawWord.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
  if (!clean) {
    return { word: rawWord, totalHits: 0, byWork: [], inflections: [] };
  }

  const stem = clean.length > 5 ? clean.slice(0, Math.max(4, clean.length - 2)) : clean;
  const rx = new RegExp(`\\b${escapeRegExp(normalizeHegelianSpelling(stem))}[\\p{L}]*`, 'giu');

  const workCounts: Record<string, number> = {};
  const formCounts: Record<string, number> = {};
  let totalHits = 0;
  let firstOccurrence: WordFrequencyReport['firstOccurrence'];

  for (const p of PASSAGES) {
    const text = normalizeHegelianSpelling(`${p.textDe} ${p.textEn}`);
    const matches = Array.from(text.matchAll(rx));
    if (matches.length > 0) {
      totalHits += matches.length;
      workCounts[p.workId] = (workCounts[p.workId] ?? 0) + matches.length;
      for (const m of matches) {
        const f = m[0];
        formCounts[f] = (formCounts[f] ?? 0) + 1;
      }
      if (!firstOccurrence || p.ref.year < firstOccurrence.year) {
        firstOccurrence = {
          passageId: p.id,
          citation: `${WORKS_BY_ID[p.workId]?.siglum ?? ''} · ${p.ref.gw}`,
          year: p.ref.year,
        };
      }
    }
  }

  const byWork = WORKS.map((w) => ({
    workId: w.id,
    siglum: w.siglum,
    count: workCounts[w.id] ?? 0,
  }));

  const inflections = Object.entries(formCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([form, count]) => ({ form, count }));

  return {
    word: clean,
    totalHits,
    byWork,
    firstOccurrence,
    inflections,
  };
}
