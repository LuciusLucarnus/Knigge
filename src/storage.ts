import { Lang } from './i18n';
import { ScalePref, ThemePref } from './theme';

export type CardMark = 'known' | 'again';
export type SceneStat = { count: number; last: string };
export type Streak = { last: string | null; count: number };
// One card answer, for the hit rate over time.
export type AnswerLog = { t: number; s: string; ok: boolean };
// One finished round (practice, quiz or exam), for the recent rounds list.
export type RoundKind = 'practice' | 'quiz' | 'exam';
export type Round = { at: number; kind: RoundKind; known: number; total: number; seconds: number };
// Leitner box of one card: 1 to 5, plus the day it was last answered.
export type LeitnerEntry = { box: number; day: string };

export type Prefs = {
  lang: Lang;
  theme: ThemePref;
  scale: ScalePref;
  saved: string[];
  quizBest: number | null;
  cards: Record<string, CardMark>;
  boxes: Record<string, LeitnerEntry>;
  scenes: Record<string, SceneStat>;
  practice: Record<string, string>;
  streak: Streak;
  nightRead: boolean;
  answers: AnswerLog[];
  rounds: Round[];
};

// Schema 2 adds Leitner boxes and exam rounds. Schema 1 data under knigge.v1 is migrated on load.
export const SCHEMA_VERSION = 2;
const KEY = 'knigge.v2';
const LEGACY_KEY = 'knigge.v1';
export const MAX_ANSWERS = 1500;
export const MAX_ROUNDS = 50;

export const DEFAULT_PREFS: Prefs = {
  lang: 'de',
  theme: 'system',
  scale: 1,
  saved: [],
  quizBest: null,
  cards: {},
  boxes: {},
  scenes: {},
  practice: {},
  streak: { last: null, count: 0 },
  nightRead: true,
  answers: [],
  rounds: [],
};

// Local calendar day as YYYY-MM-DD, so "days with practice" matches the user's clock.
export function dayKey(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function shiftDay(key: string, delta: number): string {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + delta));
}

// A new day continues the streak. A missed day starts again at one, without a scolding.
export function bumpStreak(streak: Streak, today: string): Streak {
  if (streak.last === today) return streak;
  const next = streak.last && shiftDay(streak.last, 1) === today ? streak.count + 1 : 1;
  return { last: today, count: next };
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

// Turns any stored or imported object into valid prefs. Missing or broken fields fall back to defaults,
// so old states and old backups load without losing what they have.
export function sanitizePrefs(input: unknown): Prefs {
  const data: Record<string, unknown> = isRecord(input) ? input : {};
  const cards: Record<string, CardMark> = {};
  if (isRecord(data.cards)) {
    for (const [k, v] of Object.entries(data.cards)) {
      if (v === 'known' || v === 'again') cards[k] = v;
    }
  }
  const boxes: Record<string, LeitnerEntry> = {};
  if (isRecord(data.boxes)) {
    for (const [k, v] of Object.entries(data.boxes)) {
      if (isRecord(v) && typeof v.box === 'number' && v.box >= 1 && v.box <= 5 && isDay(v.day)) {
        boxes[k] = { box: Math.floor(v.box), day: v.day };
      }
    }
  }
  const scenes: Record<string, SceneStat> = {};
  if (isRecord(data.scenes)) {
    for (const [k, v] of Object.entries(data.scenes)) {
      if (isRecord(v) && typeof v.count === 'number' && v.count > 0 && typeof v.last === 'string') {
        scenes[k] = { count: Math.floor(v.count), last: v.last };
      }
    }
  }
  const practice: Record<string, string> = {};
  if (isRecord(data.practice)) {
    for (const [k, v] of Object.entries(data.practice)) {
      if (typeof v === 'string') practice[k] = v;
    }
  }
  const rawStreak: Record<string, unknown> = isRecord(data.streak) ? data.streak : {};
  const streak: Streak = {
    last: typeof rawStreak.last === 'string' ? rawStreak.last : null,
    count: typeof rawStreak.count === 'number' && rawStreak.count > 0 ? Math.floor(rawStreak.count) : 0,
  };
  const answers: AnswerLog[] = [];
  if (Array.isArray(data.answers)) {
    for (const v of data.answers) {
      if (isRecord(v) && typeof v.t === 'number' && typeof v.s === 'string' && typeof v.ok === 'boolean') {
        answers.push({ t: v.t, s: v.s, ok: v.ok });
      }
    }
  }
  const rounds: Round[] = [];
  if (Array.isArray(data.rounds)) {
    for (const v of data.rounds) {
      if (
        isRecord(v) &&
        typeof v.at === 'number' &&
        (v.kind === 'practice' || v.kind === 'quiz' || v.kind === 'exam') &&
        typeof v.known === 'number' &&
        typeof v.total === 'number' &&
        typeof v.seconds === 'number'
      ) {
        rounds.push({
          at: v.at,
          kind: v.kind,
          known: Math.max(0, Math.floor(v.known)),
          total: Math.max(1, Math.floor(v.total)),
          seconds: Math.max(0, Math.floor(v.seconds)),
        });
      }
    }
  }
  return {
    lang: data.lang === 'en' ? 'en' : 'de',
    theme: data.theme === 'light' || data.theme === 'dark' ? data.theme : 'system',
    scale: data.scale === 1.5 ? 1.5 : 1,
    saved: Array.isArray(data.saved) ? data.saved.filter((x): x is string => typeof x === 'string') : [],
    quizBest: typeof data.quizBest === 'number' && data.quizBest >= 0 && data.quizBest <= 10 ? data.quizBest : null,
    cards,
    boxes,
    scenes,
    practice,
    streak,
    nightRead: data.nightRead !== false,
    answers: answers.slice(-MAX_ANSWERS),
    rounds: rounds.slice(-MAX_ROUNDS),
  };
}

// shortcut: web only (localStorage). Add AsyncStorage if native persistence is needed.
export function loadPrefs(): Prefs {
  try {
    if (typeof localStorage === 'undefined') return DEFAULT_PREFS;
    const raw = localStorage.getItem(KEY) ?? localStorage.getItem(LEGACY_KEY);
    if (!raw) return DEFAULT_PREFS;
    return sanitizePrefs(JSON.parse(raw));
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: Prefs) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, JSON.stringify({ schema: SCHEMA_VERSION, ...prefs }));
  } catch {
    // Storage can be full or blocked. The app keeps working for this session.
  }
}

/* ---------- Running scene, practice, exam or quiz, kept across a reload ---------- */

export type SavedPlay = {
  kind: 'scene';
  id: string;
  started: boolean;
  index: number;
  picked: number | null;
  done: boolean;
};

export type SavedQuiz = {
  kind: 'quiz';
  index: number;
  picked: number | null;
  score: number;
  done: boolean;
  startedAt?: number;
};

// A practice or review round in flight: queue, position, shown answer, score and start time.
// A finished round stays on disk with done: true, so a reload still shows the summary.
export type SavedPractice = {
  kind: 'practice';
  topicId: string | null;
  due?: boolean;
  queue: string[];
  pos: number;
  shown: boolean;
  knownCount: number;
  answered?: number;
  startedAt: number;
  done?: boolean;
};

export type SavedExamQuestion = { id: string; opts: string[]; correct: number };
export type SavedExam = {
  kind: 'exam';
  qs: SavedExamQuestion[];
  picks: (number | null)[];
  index: number;
  done: boolean;
  startedAt: number;
};

export type Session = SavedPlay | SavedQuiz | SavedPractice | SavedExam;

const SESSION_KEY = 'knigge.session.v1';

export function loadSession(): Session | null {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(SESSION_KEY) : null;
    if (!raw) return null;
    const d = JSON.parse(raw) as Record<string, unknown>;
    if (!isRecord(d)) return null;
    const num = (v: unknown, fallback: number) => (typeof v === 'number' && v >= 0 ? Math.floor(v) : fallback);
    const picked = (v: unknown) => (typeof v === 'number' && v >= 0 && v < 4 ? Math.floor(v) : null);
    if (d.kind === 'scene' && typeof d.id === 'string') {
      return {
        kind: 'scene',
        id: d.id,
        started: d.started === true,
        index: num(d.index, 0),
        picked: picked(d.picked),
        done: d.done === true,
      };
    }
    if (d.kind === 'quiz') {
      return {
        kind: 'quiz',
        index: Math.min(num(d.index, 0), 9),
        picked: picked(d.picked),
        score: Math.min(num(d.score, 0), 10),
        done: d.done === true,
        startedAt: typeof d.startedAt === 'number' && d.startedAt > 0 ? Math.floor(d.startedAt) : undefined,
      };
    }
    if (d.kind === 'practice' && Array.isArray(d.queue)) {
      const queue = d.queue.filter((x): x is string => typeof x === 'string');
      if (queue.length === 0 || queue.length > 96) return null;
      return {
        kind: 'practice',
        topicId: typeof d.topicId === 'string' ? d.topicId : null,
        due: d.due === true,
        queue,
        pos: Math.min(num(d.pos, 0), queue.length - 1),
        shown: d.shown === true,
        knownCount: Math.min(num(d.knownCount, 0), queue.length),
        answered: Math.min(num(d.answered, 0), queue.length),
        startedAt: typeof d.startedAt === 'number' && d.startedAt > 0 ? Math.floor(d.startedAt) : 0,
        done: d.done === true,
      };
    }
    if (d.kind === 'exam' && Array.isArray(d.qs)) {
      const qs: SavedExamQuestion[] = [];
      for (const q of d.qs) {
        if (!isRecord(q) || typeof q.id !== 'string' || !Array.isArray(q.opts)) return null;
        if (q.opts.length < 2 || q.opts.length > 6) return null;
        const opts = q.opts.filter((x): x is string => typeof x === 'string');
        if (opts.length !== q.opts.length) return null;
        const correct = typeof q.correct === 'number' ? Math.floor(q.correct) : -1;
        if (correct < 0 || correct >= opts.length) return null;
        qs.push({ id: q.id, opts, correct });
      }
      if (qs.length === 0 || qs.length > 30) return null;
      const rawPicks = Array.isArray(d.picks) ? d.picks : [];
      const picks = qs.map((q, i) => {
        const v = rawPicks[i];
        return typeof v === 'number' && v >= 0 && v < q.opts.length ? Math.floor(v) : null;
      });
      return {
        kind: 'exam',
        qs,
        picks,
        index: Math.min(num(d.index, 0), qs.length - 1),
        done: d.done === true,
        startedAt: typeof d.startedAt === 'number' && d.startedAt > 0 ? Math.floor(d.startedAt) : 0,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session | null) {
  try {
    if (typeof localStorage === 'undefined') return;
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage blocked. A reload starts fresh, nothing else breaks.
  }
}
