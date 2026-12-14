import { normalizeHegelianSpelling } from './searchEngine';

export interface FullVolumeMeta {
  id: string;
  siglum: string;
  titleDe: string;
  titleEn: string;
  year: number;
  lang: 'de' | 'en';
  editionRef: string;
  pageCount: number;
  wordCount: number;
  chapterCount: number;
}

export interface FullCorpusManifest {
  generatedAt: string;
  totalVolumes: number;
  totalPages: number;
  totalWords: number;
  volumes: FullVolumeMeta[];
}

export interface FullCorpusParagraph {
  kind: 'heading' | 'p';
  text: string;
  startLine: number;
  lines: number;
}

export interface FullCorpusPage {
  page: number;
  chapter: string;
  lineCount: number;
  paragraphs: FullCorpusParagraph[];
}

export interface FullCorpusVolume extends FullVolumeMeta {
  chapters: Array<{ title: string; page: number }>;
  pages: FullCorpusPage[];
}

export interface FullCorpusSearchHit {
  volumeId: string;
  siglum: string;
  volumeTitle: string;
  page: number;
  chapter: string;
  startLine: number;
  kwicLeft: string;
  kwicMatch: string;
  kwicRight: string;
  paragraph: string;
}

export interface FullCorpusSearchResult {
  hits: FullCorpusSearchHit[];
  totalOccurrences: number;
  countsByVolume: Record<string, number>;
  truncated: boolean;
}

const BASE_URL = import.meta.env.BASE_URL || '/';
let cachedManifest: FullCorpusManifest | null = null;
const volumeCache = new Map<string, FullCorpusVolume>();

export async function loadCorpusManifest(): Promise<FullCorpusManifest> {
  if (cachedManifest) return cachedManifest;
  const res = await fetch(`${BASE_URL}corpus/manifest.json`);
  if (!res.ok) throw new Error(`Failed to load corpus manifest (${res.status})`);
  cachedManifest = (await res.json()) as FullCorpusManifest;
  return cachedManifest;
}

export async function loadFullVolume(volumeId: string): Promise<FullCorpusVolume> {
  const existing = volumeCache.get(volumeId);
  if (existing) return existing;
  const res = await fetch(`${BASE_URL}corpus/${volumeId}.json`);
  if (!res.ok) throw new Error(`Failed to load volume ${volumeId} (${res.status})`);
  const data = (await res.json()) as FullCorpusVolume;
  volumeCache.set(volumeId, data);
  return data;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildSpellingTolerantRegex(query: string, normalize: boolean, caseSensitive: boolean): RegExp {
  const flags = caseSensitive ? 'g' : 'gi';
  if (!normalize) {
    return new RegExp(escapeRegExp(query), flags);
  }
  // Build regex directly against original text so match indices are 100% exact
  // even when ß (1 char) <-> ss (2 chars) or Seyn <-> Sein appear earlier in the paragraph!
  const norm = normalizeHegelianSpelling(query);
  let pattern = escapeRegExp(norm);
  pattern = pattern.replace(/ss/gi, '(?:ß|ss)');
  pattern = pattern.replace(/sein/gi, 's(?:ei|ey)n');
  return new RegExp(pattern, flags);
}

/**
 * Searches across ALL 7 unabridged volumes (3,243 pages / 912,421 words)
 * with historical German spelling normalization (Seyn <-> Sein, ß <-> ss).
 */
export async function searchFullCorpus(
  rawQuery: string,
  options: {
    volumeIds?: string[];
    normalizeSpelling?: boolean;
    caseSensitive?: boolean;
    maxHits?: number;
  } = {}
): Promise<FullCorpusSearchResult> {
  const manifest = await loadCorpusManifest();
  const countsByVolume: Record<string, number> = Object.fromEntries(
    manifest.volumes.map((v) => [v.id, 0])
  );

  const q = rawQuery.trim();
  if (!q || q.length < 2) {
    return { hits: [], totalOccurrences: 0, countsByVolume, truncated: false };
  }

  const normalize = options.normalizeSpelling ?? true;
  const rx = buildSpellingTolerantRegex(q, normalize, Boolean(options.caseSensitive));

  const maxHits = options.maxHits ?? 120;
  const filterSet = options.volumeIds && options.volumeIds.length > 0 ? new Set(options.volumeIds) : null;

  // Load all volumes in parallel (browser caches after first load!)
  const volumes = await Promise.all(manifest.volumes.map((v) => loadFullVolume(v.id)));

  const hits: FullCorpusSearchHit[] = [];
  let totalOccurrences = 0;
  let truncated = false;

  for (const vol of volumes) {
    for (const pg of vol.pages) {
      for (const para of pg.paragraphs) {
        const matches = Array.from(para.text.matchAll(rx));
        if (matches.length === 0) continue;

        countsByVolume[vol.id] = (countsByVolume[vol.id] ?? 0) + matches.length;
        if (filterSet && !filterSet.has(vol.id)) continue;

        totalOccurrences += matches.length;

        if (hits.length < maxHits) {
          const first = matches[0];
          const idx = first.index ?? 0;
          const actualMatch = first[0];
          const leftStart = Math.max(0, idx - 56);
          const rightEnd = Math.min(para.text.length, idx + actualMatch.length + 66);

          hits.push({
            volumeId: vol.id,
            siglum: vol.siglum,
            volumeTitle: vol.titleDe,
            page: pg.page,
            chapter: pg.chapter,
            startLine: para.startLine,
            kwicLeft:
              ((leftStart > 0 ? '…' : '') + para.text.slice(leftStart, idx)).replace(/_/g, ''),
            kwicMatch: actualMatch.replace(/_/g, ''),
            kwicRight: (
              para.text.slice(idx + actualMatch.length, rightEnd) +
              (rightEnd < para.text.length ? '…' : '')
            ).replace(/_/g, ''),
            paragraph: para.text,
          });
        } else {
          truncated = true;
        }
      }
    }
  }

  return { hits, totalOccurrences, countsByVolume, truncated };
}
