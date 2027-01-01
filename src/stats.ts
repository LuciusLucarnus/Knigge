import { CardDef } from './data/cards';
import { AnswerLog, dayKey, Round, shiftDay } from './storage';

export const DAY_MS = 24 * 60 * 60 * 1000;

export type Rate = { answered: number; known: number; rate: number | null };

// Share of "I know it" answers for one scene in the last `days` days. null means no data.
export function hitRate(log: AnswerLog[], sceneId: string, days: number, now: number): Rate {
  const from = now - days * DAY_MS;
  let answered = 0;
  let known = 0;
  for (const a of log) {
    if (a.s !== sceneId || a.t < from || a.t > now) continue;
    answered += 1;
    if (a.ok) known += 1;
  }
  return { answered, known, rate: answered > 0 ? known / answered : null };
}

export function answeredTotal(log: AnswerLog[]): number {
  return log.length;
}

// Answers per local day for the last `days` days, oldest first, today last.
export function dailyCounts(log: AnswerLog[], days: number, now: number): { day: string; count: number }[] {
  const today = dayKey(new Date(now));
  const days_ = Array.from({ length: days }, (_, i) => shiftDay(today, i - days + 1));
  const index: Record<string, number> = {};
  days_.forEach((d, i) => (index[d] = i));
  const counts = days_.map(day => ({ day, count: 0 }));
  for (const a of log) {
    const d = dayKey(new Date(a.t));
    if (d in index) counts[index[d]].count += 1;
  }
  return counts;
}

// Newest first.
export function recentRounds(rounds: Round[], n = 5): Round[] {
  return [...rounds].sort((a, b) => b.at - a.at).slice(0, n);
}

function hashText(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededOrder<T>(list: T[], seed: number): T[] {
  const out = [...list];
  let s = seed || 1;
  const next = () => {
    // Small deterministic generator (mulberry32), so the same day gives the same cards.
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// One card per calendar day. The same day always gives the same card.
export function cardOfDay(cards: CardDef[], day: string): CardDef {
  return cards[hashText(`day:${day}`) % cards.length];
}

// Three cards for the evening: the card of the day first, then two more in a fixed order for that day.
export function eveningCards(cards: CardDef[], day: string): CardDef[] {
  const first = cardOfDay(cards, day);
  const rest = cards.filter(c => c.id !== first.id);
  const order = seededOrder(rest, hashText(`evening:${day}`));
  return [first, ...order.slice(0, 2)];
}
