import { CardDef } from './data/cards';

// One exam question: a card front, answered by picking the right back phrasing.
export type ExamQuestion = { id: string; opts: string[]; correct: number };
export type ExamResult = { score: number; total: number; rate: number | null; wrong: string[] };

export const EXAM_SIZE = 20;
export const EXAM_OPTIONS = 4;

function shuffle<T>(list: T[], rng: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Picks `n` random cards from all topics. Each question offers the right phrasing
// and three phrasings from other topics.
export function buildExam(cards: CardDef[], rng: () => number = Math.random, n = EXAM_SIZE): ExamQuestion[] {
  const picked = shuffle(cards, rng).slice(0, Math.min(n, cards.length));
  return picked.map(card => {
    const otherTopic = shuffle(
      cards.filter(c => c.id !== card.id && c.topic !== card.topic),
      rng,
    );
    const sameTopic = shuffle(
      cards.filter(c => c.id !== card.id && c.topic === card.topic),
      rng,
    );
    const distractors = [...otherTopic, ...sameTopic].slice(0, EXAM_OPTIONS - 1);
    const opts = shuffle([card.id, ...distractors.map(c => c.id)], rng);
    return { id: card.id, opts, correct: opts.indexOf(card.id) };
  });
}

// A missing pick counts as wrong.
export function gradeExam(qs: ExamQuestion[], picks: (number | null)[]): ExamResult {
  let score = 0;
  const wrong: string[] = [];
  qs.forEach((q, i) => {
    if (picks[i] === q.correct) score += 1;
    else wrong.push(q.id);
  });
  return { score, total: qs.length, rate: qs.length > 0 ? score / qs.length : null, wrong };
}
