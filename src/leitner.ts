import { CardDef } from './data/cards';
import { LeitnerEntry, shiftDay } from './storage';

// Days until a card comes back, by box 1 to 5.
export const LEITNER_DAYS = [1, 2, 4, 8, 16];
export const MAX_BOX = 5;

// Correct moves a card one box up (a new card starts at 1). Wrong sends it back to 1.
export function nextBox(prev: number, ok: boolean): number {
  if (!ok) return 1;
  const from = Number.isFinite(prev) ? Math.max(0, Math.floor(prev)) : 0;
  return Math.min(MAX_BOX, from + 1);
}

// Day on which a card in `box` returns after it was answered on `day`.
export function dueDay(box: number, day: string): string {
  const b = Math.min(MAX_BOX, Math.max(1, Math.floor(box)));
  return shiftDay(day, LEITNER_DAYS[b - 1]);
}

export function applyAnswer(
  boxes: Record<string, LeitnerEntry>,
  cardId: string,
  ok: boolean,
  today: string,
): Record<string, LeitnerEntry> {
  const prev = boxes[cardId]?.box ?? 0;
  return { ...boxes, [cardId]: { box: nextBox(prev, ok), day: today } };
}

// A card without a box is new and due right away.
export function isDue(entry: LeitnerEntry | undefined, today: string): boolean {
  if (!entry) return true;
  return dueDay(entry.box, entry.day) <= today;
}

export type DueGroup = { box: number; cards: CardDef[] };

// Due cards grouped by box. Box 0 holds cards that were never answered.
export function dueGroups(cards: CardDef[], boxes: Record<string, LeitnerEntry>, today: string): DueGroup[] {
  const groups: DueGroup[] = [];
  for (let box = 0; box <= MAX_BOX; box++) {
    const list = cards.filter(c => {
      const entry = boxes[c.id];
      return (entry ? entry.box : 0) === box && isDue(entry, today);
    });
    if (list.length > 0) groups.push({ box, cards: list });
  }
  return groups;
}

export function dueCardIds(cards: CardDef[], boxes: Record<string, LeitnerEntry>, today: string): string[] {
  return dueGroups(cards, boxes, today).flatMap(g => g.cards.map(c => c.id));
}

// Earliest day after today on which any card comes back. null means nothing is scheduled.
export function nextDueDay(cards: CardDef[], boxes: Record<string, LeitnerEntry>, today: string): string | null {
  let next: string | null = null;
  for (const c of cards) {
    const entry = boxes[c.id];
    if (!entry) continue;
    const day = dueDay(entry.box, entry.day);
    if (day <= today) continue;
    if (next == null || day < next) next = day;
  }
  return next;
}
