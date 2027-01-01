import { CARDS, CardDef } from './data/cards';
import { CardMark } from './storage';

export const ALL_SESSION = 20;
export const TOPIC_SESSION = 8;

// Cards marked "again" come up most often, new ones next, safe ones least often.
export function weightOf(mark: CardMark | undefined): number {
  return mark === 'again' ? 4 : mark === 'known' ? 1 : 2;
}

function shuffle<T>(list: T[], rng: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pickWeighted(pool: CardDef[], marks: Record<string, CardMark>, rng: () => number, avoidId?: string): CardDef {
  let candidates = avoidId && pool.length > 1 ? pool.filter(c => c.id !== avoidId) : pool;
  if (candidates.length === 0) candidates = pool;
  const total = candidates.reduce((sum, c) => sum + weightOf(marks[c.id]), 0);
  let r = rng() * total;
  for (const c of candidates) {
    r -= weightOf(marks[c.id]);
    if (r < 0) return c;
  }
  return candidates[candidates.length - 1];
}

// Builds the card queue for one practice round.
// A topic round shows every card of the topic once, then fills up with the harder ones.
// The mixed round weighs all cards and asks the harder ones more often.
export function buildQueue(
  topic: string | null,
  marks: Record<string, CardMark>,
  rng: () => number = Math.random,
): string[] {
  const pool = topic ? CARDS.filter(c => c.topic === topic) : CARDS;
  if (pool.length === 0) return [];
  const size = topic ? TOPIC_SESSION : ALL_SESSION;

  if (pool.length > size) {
    // Weighted draw without replacement (Efraimidis and Spirakis).
    const keys = pool.map(c => ({ id: c.id, key: Math.pow(rng(), 1 / weightOf(marks[c.id])) }));
    keys.sort((a, b) => b.key - a.key);
    return keys.slice(0, size).map(k => k.id);
  }

  const queue = shuffle(pool, rng).map(c => c.id);
  let last = queue[queue.length - 1];
  while (queue.length < size) {
    const next = pickWeighted(pool, marks, rng, last);
    queue.push(next.id);
    last = next.id;
  }
  return queue;
}
