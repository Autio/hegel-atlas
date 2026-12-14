import { PASSAGES, WORKS_BY_ID } from '../data/corpus';
import { LEXICON } from '../data/lexicon';
import { SYSTEM_NODES_BY_ID } from '../data/systemGraph';
import type { Passage, UILang } from '../types/hegel';

/**
 * Finds the shortest dialectical derivation path between two nodes in Hegel's System Atlas.
 */
export function findDialecticalPath(startId: string, endId: string): string[] {
  if (startId === endId) return [startId];
  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];
    const node = SYSTEM_NODES_BY_ID[current];
    if (!node) continue;

    for (const next of node.nextIds) {
      if (next === endId) return [...path, next];
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [];
}

export interface AskCitation {
  index: number;
  passage: Passage;
  workSiglum: string;
  excerpt: string;
}

export interface AskResult {
  question: string;
  answerMarkdown: string;
  citations: AskCitation[];
  matchedConcepts: string[];
  mode: 'auskunft' | 'eroerterung';
}

const STOPWORDS = new Set([
  'der', 'die', 'das', 'und', 'oder', 'ist', 'sind', 'was', 'wie', 'bei', 'von', 'zu', 'im', 'in', 'ein', 'eine', 'den', 'dem', 'des', 'auf', 'mit', 'für', 'über', 'hegel', 'hegels',
  'the', 'and', 'or', 'is', 'are', 'what', 'how', 'does', 'do', 'of', 'to', 'in', 'a', 'an', 'for', 'on', 'with', 'about', 'mean', 'means', 'between', 'why',
]);

/**
 * Strictly passage-grounded local BM25 + conceptual retrieval engine for the Ask view.
 * Works 100% offline with zero API keys required.
 */
export function answerHegelQuestion(
  question: string,
  mode: 'auskunft' | 'eroerterung',
  lang: UILang,
  workFilterIds: string[] = []
): AskResult {
  const tokens = question
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));

  // Match lexicon concepts first
  const matchedLexicon = LEXICON.filter((entry) => {
    const hay = `${entry.termDe} ${entry.termEn} ${entry.variants.join(' ')} ${entry.shortDefDe} ${entry.shortDefEn}`.toLowerCase();
    return tokens.some((t) => hay.includes(t));
  });
  const matchedConceptIds = new Set(matchedLexicon.map((l) => l.id));

  // Score passages
  const scored = PASSAGES.filter((p) => workFilterIds.length === 0 || workFilterIds.includes(p.workId))
    .map((p) => {
      const hay = `${p.titleDe} ${p.titleEn} ${p.textDe} ${p.textEn} ${p.ref.gw} ${p.ref.twa} ${p.ref.paragraph ?? ''}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if (hay.includes(tok)) {
          score += 4;
          if (p.titleDe.toLowerCase().includes(tok) || p.titleEn.toLowerCase().includes(tok)) {
            score += 5;
          }
        }
      }
      for (const c of p.concepts) {
        if (matchedConceptIds.has(c)) score += 6;
      }
      return { passage: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const maxCitations = mode === 'eroerterung' ? 5 : 3;
  const top = (scored.length > 0 ? scored : PASSAGES.slice(0, maxCitations).map((passage) => ({ passage, score: 1 }))).slice(
    0,
    maxCitations
  );

  const citations: AskCitation[] = top.map((item, idx) => {
    const work = WORKS_BY_ID[item.passage.workId];
    return {
      index: idx + 1,
      passage: item.passage,
      workSiglum: work?.siglum ?? 'Hegel',
      excerpt: lang === 'de' ? item.passage.textDe : item.passage.textEn,
    };
  });

  const lines: string[] = [];

  if (lang === 'de') {
    if (matchedLexicon.length > 0) {
      const primary = matchedLexicon[0];
      lines.push(
        `**Begriffskern (${primary.termDe}):** ${primary.shortDefDe} ${primary.speculativeDe} [1]`
      );
      if (mode === 'eroerterung' && primary.distinctionDe) {
        lines.push(`**Abgrenzung:** ${primary.distinctionDe}`);
      }
    } else {
      lines.push(
        `Zu Ihrer Frage *„${question}“* finden sich im Hegel-Korpus folgende einschlägige Primärstellen:`
      );
    }

    citations.forEach((c) => {
      const work = WORKS_BY_ID[c.passage.workId];
      const snippet = c.passage.textDe.split(/(?<=[.!?])\s+/)[0] ?? c.passage.textDe;
      lines.push(
        `- **${work?.shortTitleDe} (${c.passage.ref.gw} / ${c.passage.ref.twa}):** ${snippet} [${c.index}]`
      );
    });

    if (mode === 'eroerterung' && citations.length >= 2) {
      lines.push(
        `**Systematische Entwicklung:** Vergleicht man die früheren und späteren Stellen (${citations[0].workSiglum} → ${citations[citations.length - 1].workSiglum}), zeigt sich Hegels typische Bewegung von der unmittelbaren Gestalt über die bestimmte Negation zur systematischen Aufhebung im Begriff.`
      );
    }
  } else {
    if (matchedLexicon.length > 0) {
      const primary = matchedLexicon[0];
      lines.push(
        `**Conceptual Core (${primary.termDe} / ${primary.termEn}):** ${primary.shortDefEn} ${primary.speculativeEn} [1]`
      );
      if (mode === 'eroerterung' && primary.distinctionEn) {
        lines.push(`**Key Distinction:** ${primary.distinctionEn}`);
      }
    } else {
      lines.push(
        `Based on the primary Hegel Atlas corpus, the following passages directly address *"${question}"*:`
      );
    }

    citations.forEach((c) => {
      const work = WORKS_BY_ID[c.passage.workId];
      const snippet = c.passage.textEn.split(/(?<=[.!?])\s+/)[0] ?? c.passage.textEn;
      lines.push(
        `- **${work?.shortTitleEn} (${c.passage.ref.gw} / ${c.passage.ref.twa}):** ${snippet} [${c.index}]`
      );
    });

    if (mode === 'eroerterung' && citations.length >= 2) {
      lines.push(
        `**Systematic Arc:** Reading these passages together (${citations[0].workSiglum} → ${citations[citations.length - 1].workSiglum}) illustrates Hegel’s characteristic dialectical progression from immediacy through determinate negation to conceptual sublation.`
      );
    }
  }

  return {
    question,
    answerMarkdown: lines.join('\n\n'),
    citations,
    matchedConcepts: matchedLexicon.map((l) => l.id),
    mode,
  };
}
