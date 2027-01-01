import { L, Lang } from '../i18n';
import { SCENES } from './scenes';
import { TOPICS } from './topics';

export type ResultType = 'scene' | 'cheat' | 'topic';
export type Snippet = { lang: Lang; before: string; hit: string; after: string };
export type SearchResult = { key: string; type: ResultType; id: string; title: L; snippet: Snippet };

const OTHER: Record<Lang, Lang> = { de: 'en', en: 'de' };
const BEFORE = 30;
const AFTER = 46;

// Cuts a short window around the hit, on word boundaries, so a result reads as a sentence piece.
function cut(text: string, index: number, length: number, lang: Lang): Snippet {
  let start = Math.max(0, index - BEFORE);
  if (start > 0) {
    const space = text.indexOf(' ', start);
    if (space >= 0 && space < index) start = space + 1;
  }
  let end = Math.min(text.length, index + length + AFTER);
  if (end < text.length) {
    const space = text.lastIndexOf(' ', end);
    if (space > index + length) end = space;
  }
  const rawBefore = text.slice(start, index);
  const rawAfter = text.slice(index + length, end);
  return {
    lang,
    before: (start > 0 ? '…' : '') + rawBefore,
    hit: text.slice(index, index + length),
    after: rawAfter + (end < text.length ? '…' : ''),
  };
}

// Looks in the current language first, then in the other one, so both languages are searchable.
function findSnippet(texts: L[], needle: string, lang: Lang): Snippet | null {
  for (const l of [lang, OTHER[lang]]) {
    for (const t of texts) {
      const i = t[l].toLowerCase().indexOf(needle);
      if (i >= 0) return cut(t[l], i, needle.length, l);
    }
  }
  return null;
}

export function searchAll(query: string, lang: Lang = 'de'): SearchResult[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const out: SearchResult[] = [];

  for (const sc of SCENES) {
    // Title, subtitle, situations and answers of a scene.
    const sceneTexts: L[] = [
      sc.title,
      sc.subtitle,
      ...sc.steps.map(st => st.situation),
      ...sc.steps.flatMap(st => st.options.map(o => o.text)),
    ];
    const sceneHit = findSnippet(sceneTexts, needle, lang);
    if (sceneHit) {
      out.push({ key: `scene:${sc.id}`, type: 'scene', id: sc.id, title: sc.title, snippet: sceneHit });
    }

    // Every line of the cheat sheet, including the phrasings.
    const cheatTexts: L[] = sc.cheat.flatMap(sec => [sec.title, ...sec.items]);
    const cheatHit = findSnippet(cheatTexts, needle, lang);
    if (cheatHit) {
      out.push({
        key: `cheat:${sc.id}`,
        type: 'cheat',
        id: sc.id,
        title: { de: `Spickzettel: ${sc.title.de}`, en: `Cheat sheet: ${sc.title.en}` },
        snippet: cheatHit,
      });
    }
  }

  for (const tp of TOPICS) {
    const topicHit = findSnippet([tp.title, tp.summary, ...tp.tips], needle, lang);
    if (topicHit) {
      out.push({ key: `topic:${tp.id}`, type: 'topic', id: tp.id, title: tp.title, snippet: topicHit });
    }
  }
  return out;
}
