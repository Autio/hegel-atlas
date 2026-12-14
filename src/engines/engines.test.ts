import { describe, expect, it } from 'vitest';
import {
  formatCitation,
  resolveOmniboxQuery,
  splitSentences,
  toHistoricalFrakturText,
} from './citationEngine';
import { computeWordFrequency, defaultSearchOptions, searchCorpus } from './searchEngine';
import { computeWordDiff } from './diffEngine';
import { answerHegelQuestion, findDialecticalPath } from './askEngine';
import { PASSAGES_BY_ID } from '../data/corpus';

describe('citationEngine', () => {
  it('resolves GW, TWA, and paragraph jumps accurately', () => {
    const gwHits = resolveOmniboxQuery('GW 9:109');
    expect(gwHits[0]?.kind).toBe('passage');
    expect(gwHits[0]?.id).toBe('phg-hk-1');

    const enzHits = resolveOmniboxQuery('Enz § 88 Z');
    expect(enzHits[0]?.kind).toBe('passage');
    expect(enzHits[0]?.id).toBe('enz-88-z');

    const prHits = resolveOmniboxQuery('PR § 142');
    expect(prHits[0]?.kind).toBe('passage');
    expect(prHits[0]?.id).toBe('pr-142');
  });

  it('formats 4 scholarly citation styles', () => {
    const p = PASSAGES_BY_ID['pr-vor-2'];
    expect(formatCitation(p, 'intext')).toContain('GW 14,1:16');
    expect(formatCitation(p, 'footnote-de')).toContain('Grundlinien der Philosophie des Rechts');
    expect(formatCitation(p, 'footnote-en')).toContain('Elements of the Philosophy of Right');
    expect(formatCitation(p, 'bibtex')).toContain('@incollection{hegel_pr_1820');
  });

  it('applies historical Fraktur Seyn & long-s rules cleanly', () => {
    const out = toHistoricalFrakturText('Sein ist das Selbstbewußtsein.');
    expect(out).toContain('Seyn');
    expect(out).toContain('ſ');
  });

  it('splits grammatical sentences cleanly without breaking German abbreviations', () => {
    const sents = splitSentences('Es ist für ein anderes; d. h. es ist nur als ein Anerkanntes. Zweiter Satz!');
    expect(sents).toHaveLength(2);
    expect(sents[0]).toContain('d. h.');
  });
});

describe('searchEngine', () => {
  it('normalizes historical Seyn <-> Sein and returns volume heatmap counts', () => {
    const res = searchCorpus({ ...defaultSearchOptions('Seyn'), normalizeSpelling: true });
    expect(res.hits.length).toBeGreaterThan(0);
    expect(res.countsByWork['wdl']).toBeGreaterThan(0);
  });

  it('supports proximity search and boolean exclusions', () => {
    const res = searchCorpus({
      ...defaultSearchOptions('vernünftig'),
      nearTerm: 'wirklich',
      nearDistance: 10,
    });
    expect(res.hits.some((h) => h.passage.id === 'pr-vor-1')).toBe(true);

    const excluded = searchCorpus({
      ...defaultSearchOptions('vernünftig'),
      exclude: 'Rhodus',
    });
    expect(excluded.hits.some((h) => h.passage.id === 'pr-vor-1')).toBe(false);
  });

  it('computes word frequency distribution across works', () => {
    const report = computeWordFrequency('Freiheit');
    expect(report.totalHits).toBeGreaterThan(5);
    expect(report.byWork.length).toBe(9);
    expect(report.firstOccurrence).toBeDefined();
  });
});

describe('diffEngine', () => {
  it('detects word-level additions and removals between 1812 and 1832', () => {
    const diff = computeWordDiff(
      'Sein ohne irgend eine weitere Bestimmung',
      'Sein ohne alle weitere Bestimmung'
    );
    expect(diff.left.some((t) => t.kind === 'removed' && t.text === 'irgend')).toBe(true);
    expect(diff.right.some((t) => t.kind === 'added' && t.text === 'alle')).toBe(true);
  });
});

describe('pathfinder & askEngine', () => {
  it('finds shortest dialectical derivation path from Pure Being to Absolute Spirit', () => {
    const path = findDialecticalPath('sys-sein', 'sys-absolut');
    expect(path[0]).toBe('sys-sein');
    expect(path[path.length - 1]).toBe('sys-absolut');
    expect(path.length).toBeGreaterThan(4);
  });

  it('answers questions strictly grounded in corpus citations', () => {
    const res = answerHegelQuestion('What is Aufhebung in Hegel?', 'eroerterung', 'en');
    expect(res.citations.length).toBeGreaterThanOrEqual(3);
    expect(res.matchedConcepts).toContain('aufhebung');
    expect(res.answerMarkdown).toContain('[1]');
  });
});
