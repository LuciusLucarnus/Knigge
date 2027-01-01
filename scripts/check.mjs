// Full check for Knigge: typecheck, lint, web export, content rules and build output.
// Usage: npm run check
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const failures = [];
const fail = msg => {
  failures.push(msg);
  console.error(`  FAIL  ${msg}`);
};
const pass = msg => console.log(`  ok    ${msg}`);

function run(label, cmd) {
  console.log(`\n== ${label}`);
  try {
    execSync(cmd, { cwd: root, stdio: 'inherit', env: { ...process.env, CI: '1' } });
    pass(label);
  } catch {
    fail(`${label} failed`);
  }
}

/* ---------- 1. Compile, lint, export ---------- */

run('typecheck', 'npm run typecheck');
run('lint', 'npm run lint');
run('web export', 'npm run export:web');

/* ---------- 2. Load the data files through the TypeScript compiler ---------- */

const cache = new Map();
function loadTs(file) {
  const full = resolve(file);
  if (cache.has(full)) return cache.get(full).exports;
  const source = readFileSync(full, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  });
  const mod = { exports: {} };
  cache.set(full, mod);
  const localRequire = spec => {
    if (!spec.startsWith('.')) return {};
    let target = resolve(dirname(full), spec);
    if (!target.endsWith('.ts') && !target.endsWith('.tsx')) target = existsSync(`${target}.ts`) ? `${target}.ts` : join(target, 'index.ts');
    return loadTs(target);
  };
  new Function('require', 'module', 'exports', outputText)(localRequire, mod, mod.exports);
  return mod.exports;
}

console.log('\n== content');
let data = null;
try {
  const scenes = loadTs(join(root, 'src/data/scenes.ts'));
  const cards = loadTs(join(root, 'src/data/cards.ts'));
  const topics = loadTs(join(root, 'src/data/topics.ts'));
  const quiz = loadTs(join(root, 'src/data/quiz.ts'));
  const practice = loadTs(join(root, 'src/practice.ts'));
  const storage = loadTs(join(root, 'src/storage.ts'));
  const stats = loadTs(join(root, 'src/stats.ts'));
  const themes = loadTs(join(root, 'src/theme.ts'));
  const leitner = loadTs(join(root, 'src/leitner.ts'));
  const exam = loadTs(join(root, 'src/exam.ts'));
  const backup = loadTs(join(root, 'src/backup.ts'));
  const share = loadTs(join(root, 'src/share.ts'));
  data = { scenes: scenes.SCENES, cards: cards.CARDS, topics: topics.TOPICS, quiz: quiz.QUIZ, practice, storage, stats, themes, leitner, exam, backup, share };
} catch (err) {
  fail(`data files do not load: ${err.message}`);
}

const nonEmpty = (l, ...langs) => langs.every(lang => typeof l?.[lang] === 'string' && l[lang].trim().length > 0);

if (data) {
  const { scenes, cards, topics, quiz, practice, storage, stats, themes, leitner, exam, backup, share } = data;

  // Scenes
  const wantIds = ['date', 'parents', 'siblings', 'business', 'call', 'guest'];
  wantIds.forEach(id => {
    if (!scenes.some(s => s.id === id)) fail(`scene missing: ${id}`);
  });
  if (scenes.length !== wantIds.length) fail(`expected ${wantIds.length} scenes, found ${scenes.length}`);
  for (const sc of scenes) {
    if (!nonEmpty(sc.cast) || !nonEmpty(sc.goal)) fail(`${sc.id}: cast or goal missing`);
    if (sc.steps.length < 7 || sc.steps.length > 8) fail(`${sc.id}: ${sc.steps.length} steps, expected 7 or 8`);
    if (sc.cheat.length < 9) fail(`${sc.id}: only ${sc.cheat.length} cheat sections`);
    sc.steps.forEach((st, i) => {
      if (!nonEmpty(st.situation)) fail(`${sc.id} step ${i + 1}: situation missing`);
      if (st.options.length < 2 || st.options.length > 3) fail(`${sc.id} step ${i + 1}: ${st.options.length} options`);
      st.options.forEach((o, j) => {
        if (!nonEmpty(o.text) || !nonEmpty(o.feedback)) fail(`${sc.id} step ${i + 1} option ${j + 1}: text or feedback missing`);
        if (!['good', 'mixed', 'poor'].includes(o.verdict)) fail(`${sc.id} step ${i + 1} option ${j + 1}: bad verdict`);
      });
      if (!st.options.some(o => o.verdict === 'good')) fail(`${sc.id} step ${i + 1}: no good answer`);
    });
    for (const sec of sc.cheat) {
      if (!nonEmpty(sec.title) || sec.items.length === 0) fail(`${sc.id}: empty cheat section`);
      for (const it of sec.items) if (!nonEmpty(it)) fail(`${sc.id}: cheat item without both languages`);
    }
  }
  pass(`${scenes.length} scenes, steps ${scenes.map(s => s.steps.length).join('/')}, cast and goal on each`);

  // Cards and phrasings: at least 90 cards, each with front, back, why and source, spread over all scenes.
  const ids = new Set();
  const backs = new Set();
  const perScene = Object.fromEntries(wantIds.map(id => [id, 0]));
  for (const c of cards) {
    if (ids.has(c.id)) fail(`card id repeated: ${c.id}`);
    ids.add(c.id);
    if (!nonEmpty(c.front) || !nonEmpty(c.back)) fail(`card ${c.id}: front or back missing`);
    if (!nonEmpty(c.why)) fail(`card ${c.id}: why missing in one language`);
    if (!nonEmpty(c.source)) fail(`card ${c.id}: source missing in one language`);
    if (backs.has(c.back.de) || backs.has(c.back.en)) fail(`card ${c.id}: back phrasing repeated`);
    backs.add(c.back.de);
    backs.add(c.back.en);
    if (!topics.some(t => t.id === c.topic)) fail(`card ${c.id}: unknown topic ${c.topic}`);
    const sc = scenes.find(s => s.id === c.scene);
    if (!sc) fail(`card ${c.id}: unknown scene ${c.scene}`);
    else {
      perScene[c.scene] += 1;
      if (!sc.cheat.some(sec => sec.items.some(it => it.de === c.back.de && it.en === c.back.en))) {
        fail(`card ${c.id}: back phrasing is not in the cheat sheet of ${c.scene}`);
      }
    }
  }
  if (cards.length < 90) fail(`only ${cards.length} cards, expected at least 90`);
  for (const id of wantIds) {
    if (perScene[id] < 12) fail(`scene ${id}: only ${perScene[id]} cards, expected at least 12`);
  }
  for (const t of topics) {
    const n = cards.filter(c => c.topic === t.id).length;
    if (n < 2) fail(`topic ${t.id}: only ${n} cards`);
  }
  for (const id of ['ending', 'hostgift', 'conflict']) {
    if (!topics.some(t => t.id === id)) fail(`topic missing: ${id}`);
  }
  pass(`${cards.length} cards across ${topics.length} topics and ${wantIds.length} scenes (${wantIds.map(id => `${id} ${perScene[id]}`).join(', ')}), why and source everywhere, every phrasing sits in a cheat sheet`);

  // Topics and quiz
  if (topics.length < 12) fail(`expected at least 12 topics, found ${topics.length}`);
  for (const t of topics) {
    if (!nonEmpty(t.title) || !nonEmpty(t.summary) || t.tips.some(x => !nonEmpty(x))) fail(`topic ${t.id}: text missing`);
  }
  if (quiz.length !== 10) fail(`quiz has ${quiz.length} questions, expected 10`);
  for (const q of quiz) {
    if (!nonEmpty(q.question) || !nonEmpty(q.feedback) || q.options.some(o => !nonEmpty(o))) fail(`quiz ${q.id}: text missing`);
    if (q.correct < 0 || q.correct >= q.options.length) fail(`quiz ${q.id}: correct index out of range`);
  }
  pass(`${topics.length} topics, ${quiz.length} quiz questions`);

  // Practice queue: 20 cards mixed, 8 per topic, hard cards weighted up.
  const marks = Object.fromEntries(cards.map(c => [c.id, 'known']));
  marks['gift-1'] = 'again';
  const rng = () => 0.5;
  const mixed = practice.buildQueue(null, marks, rng);
  if (mixed.length !== 20 || new Set(mixed).size !== 20) fail(`mixed queue: expected 20 unique cards, got ${mixed.length} (${new Set(mixed).size} unique)`);
  for (const t of topics) {
    const q = practice.buildQueue(t.id, marks, rng);
    if (q.length !== 8) fail(`topic queue ${t.id}: expected 8 cards, got ${q.length}`);
    if (!q.every(id => cards.find(c => c.id === id)?.topic === t.id)) fail(`topic queue ${t.id}: foreign card`);
  }
  if (!(practice.weightOf('again') > practice.weightOf(undefined) && practice.weightOf(undefined) > practice.weightOf('known'))) {
    fail('card weights are not again > new > known');
  }
  pass('practice queues: 20 mixed cards, 8 per topic, weights again > new > known');

  // Streak and day keys
  const { dayKey, shiftDay, bumpStreak } = storage;
  const d = new Date(2026, 11, 28, 15, 0, 0);
  if (dayKey(d) !== '2026-12-28') fail(`dayKey returned ${dayKey(d)}`);
  if (shiftDay('2026-12-31', 1) !== '2027-01-01') fail('shiftDay crosses a year wrongly');
  const s1 = bumpStreak({ last: null, count: 0 }, '2026-12-28');
  const s2 = bumpStreak(s1, '2026-12-29');
  const s3 = bumpStreak(s2, '2026-12-29');
  const s4 = bumpStreak(s2, '2026-12-31');
  if (s1.count !== 1 || s2.count !== 2 || s3.count !== 2 || s4.count !== 1) fail('streak logic is off');
  pass('streak: same day holds, next day adds, gap restarts at 1');

  // Running practice round survives a reload: queue, position, shown answer, score and start time come back.
  {
    const mem = {};
    globalThis.localStorage = {
      getItem: k => (k in mem ? mem[k] : null),
      setItem: (k, v) => { mem[k] = String(v); },
      removeItem: k => { delete mem[k]; },
    };
    const round = { kind: 'practice', topicId: null, queue: ['gift-1', 'ending-2', 'table-3'], pos: 1, shown: true, knownCount: 1, startedAt: 1766920000000 };
    storage.saveSession(round);
    const back = storage.loadSession();
    if (!back || back.kind !== 'practice') fail('practice session does not load back');
    else {
      if (back.queue.join(',') !== round.queue.join(',')) fail('practice session queue changed');
      if (back.pos !== 1 || back.shown !== true || back.knownCount !== 1 || back.startedAt !== round.startedAt) fail('practice session fields changed');
    }
    storage.saveSession({ ...round, queue: [] });
    if (storage.loadSession() !== null) fail('empty practice queue is accepted');
    storage.saveSession({ ...round, pos: 99 });
    const clamped = storage.loadSession();
    if (!clamped || clamped.kind !== 'practice' || clamped.pos !== 2) fail('practice session position is not clamped');
    storage.saveSession(null);
    if (storage.loadSession() !== null) fail('saveSession(null) does not clear the session');
    const fresh = storage.loadPrefs();
    if (fresh.nightRead !== true) fail('default nightRead should be true');
    if (!Array.isArray(fresh.answers) || !Array.isArray(fresh.rounds)) fail('default answers or rounds missing');
    delete globalThis.localStorage;
  }
  pass('practice session: queue, pos, shown, score and start time survive save and load; cleared on abort or finish');

  // Over time: hit rate windows, totals, 7-day activity, last five rounds, card of the day and evening cards.
  {
    const now = new Date(2026, 11, 28, 15, 0, 0).getTime();
    const log = [
      { t: now - 1 * 86400000, s: 'date', ok: true },
      { t: now - 2 * 86400000, s: 'date', ok: false },
      { t: now - 6 * 86400000, s: 'date', ok: true },
      { t: now - 10 * 86400000, s: 'date', ok: true },
      { t: now - 20 * 86400000, s: 'date', ok: false },
      { t: now - 40 * 86400000, s: 'date', ok: true },
      { t: now - 1 * 86400000, s: 'call', ok: true },
    ];
    const r7 = stats.hitRate(log, 'date', 7, now);
    const r30 = stats.hitRate(log, 'date', 30, now);
    const none = stats.hitRate(log, 'guest', 7, now);
    if (r7.answered !== 3 || r7.known !== 2 || Math.abs(r7.rate - 2 / 3) > 1e-9) fail('hit rate for 7 days is off');
    if (r30.answered !== 5 || r30.known !== 3 || Math.abs(r30.rate - 3 / 5) > 1e-9) fail('hit rate for 30 days is off');
    if (none.answered !== 0 || none.rate !== null) fail('hit rate with no answers should be null');
    if (stats.answeredTotal(log) !== 7) fail('answered total is off');
    const counts = stats.dailyCounts(log, 7, now);
    if (counts.length !== 7 || counts[6].count !== 0 || counts[5].count !== 2 || counts[4].count !== 1 || counts[0].count !== 1 || counts[3].count !== 0) fail('daily counts are off');
    const rounds = [1, 2, 3, 4, 5, 6, 7].map(i => ({ at: i * 1000, kind: 'practice', known: 1, total: 2, seconds: 30 }));
    const recent = stats.recentRounds(rounds, 5);
    if (recent.length !== 5 || recent[0].at !== 7000 || recent[4].at !== 3000) fail('recent rounds are not the newest five first');
    const day = '2026-12-28';
    const a = stats.cardOfDay(cards, day);
    const b = stats.cardOfDay(cards, day);
    if (!a || a.id !== b.id) fail('card of the day is not stable within one day');
    const other = stats.cardOfDay(cards, '2026-12-29');
    if (!other || other.id === undefined) fail('card of the day failed for the next day');
    const eve = stats.eveningCards(cards, day);
    if (eve.length !== 3 || new Set(eve.map(c => c.id)).size !== 3) fail('evening cards are not three different cards');
    if (eve[0].id !== a.id) fail('evening cards should start with the card of the day');
  }
  pass('over time: 7 and 30 day hit rate, answered total, 7 day counts, last five rounds, stable card of the day, three evening cards');

  // Leitner boxes: intervals per box, box changes, due cards grouped by box, next due day.
  {
    if (JSON.stringify(leitner.LEITNER_DAYS) !== JSON.stringify([1, 2, 4, 8, 16])) fail(`Leitner intervals are ${JSON.stringify(leitner.LEITNER_DAYS)}`);
    const nb = leitner.nextBox;
    if (nb(0, true) !== 1 || nb(1, true) !== 2 || nb(4, true) !== 5 || nb(5, true) !== 5) fail('correct answer does not move the box up by one, capped at 5');
    if (nb(0, false) !== 1 || nb(3, false) !== 1 || nb(5, false) !== 1) fail('wrong answer does not send the box back to 1');
    const dueDay = leitner.dueDay;
    const base = '2026-12-28';
    const wantDue = ['2026-12-29', '2026-12-30', '2027-01-01', '2027-01-05', '2027-01-13'];
    for (let b = 1; b <= 5; b++) {
      if (dueDay(b, base) !== wantDue[b - 1]) fail(`box ${b}: due day is ${dueDay(b, base)}, expected ${wantDue[b - 1]}`);
    }
    if (leitner.isDue(undefined, base) !== true) fail('a new card should be due right away');
    if (leitner.isDue({ box: 1, day: base }, base) !== false) fail('box 1 answered today should not be due today');
    if (leitner.isDue({ box: 1, day: '2026-12-27' }, base) !== true) fail('box 1 answered yesterday should be due today');
    if (leitner.isDue({ box: 2, day: '2026-12-27' }, base) !== false) fail('box 2 answered yesterday should not be due today');
    if (leitner.isDue({ box: 2, day: '2026-12-26' }, base) !== true) fail('box 2 answered 2 days ago should be due today');
    const applied = leitner.applyAnswer({}, 'a', true, base);
    if (!applied.a || applied.a.box !== 1 || applied.a.day !== base) fail('first correct answer should put a new card in box 1');
    const up = leitner.applyAnswer({ a: { box: 2, day: '2026-12-20' } }, 'a', true, base);
    if (up.a.box !== 3 || up.a.day !== base) fail('correct answer should move box 2 to 3 with today as day');
    const down = leitner.applyAnswer({ a: { box: 4, day: '2026-12-20' } }, 'a', false, base);
    if (down.a.box !== 1 || down.a.day !== base) fail('wrong answer should reset box 4 to 1 with today as day');
    const lc = ['a', 'b', 'c', 'd'].map(id => ({ id }));
    const boxes = { b: { box: 1, day: '2026-12-27' }, c: { box: 2, day: '2026-12-27' }, d: { box: 2, day: '2026-12-26' } };
    const groups = leitner.dueGroups(lc, boxes, base);
    const shape = groups.map(g => `${g.box}:${g.cards.map(c => c.id).join('')}`).join(' ');
    if (shape !== '0:a 1:b 2:d') fail(`due groups are "${shape}", expected "0:a 1:b 2:d"`);
    const ids = leitner.dueCardIds(lc, boxes, base).join(',');
    if (ids !== 'a,b,d') fail(`due card ids are "${ids}", expected "a,b,d"`);
    if (leitner.nextDueDay(lc, boxes, base) !== '2026-12-29') fail(`next due day is ${leitner.nextDueDay(lc, boxes, base)}, expected 2026-12-29`);
    const allDone = { a: { box: 5, day: '2026-12-28' }, b: { box: 5, day: '2026-12-28' } };
    if (leitner.dueCardIds([{ id: 'a' }, { id: 'b' }], allDone, base).length !== 0) fail('cards in box 5 answered today should not be due');
    if (leitner.nextDueDay([{ id: 'a' }, { id: 'b' }], allDone, base) !== '2027-01-13') fail('next due day for box 5 is wrong');
  }
  pass('Leitner: boxes 1 to 5 with 1/2/4/8/16 days, right up one, wrong to 1, due cards grouped by box, next due day');

  // Exam: 20 random questions from all topics, right phrasing plus three from other topics, grading with wrong cards.
  {
    const seeded = () => {
      let s = 12345;
      return () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 4294967296;
      };
    };
    const ex = exam.buildExam(cards, seeded(), 20);
    if (ex.length !== 20) fail(`exam has ${ex.length} questions, expected 20`);
    if (new Set(ex.map(q => q.id)).size !== 20) fail('exam repeats a card');
    const byId = Object.fromEntries(cards.map(c => [c.id, c]));
    for (const q of ex) {
      if (q.opts.length !== 4) fail(`exam question ${q.id}: ${q.opts.length} options, expected 4`);
      if (new Set(q.opts).size !== q.opts.length) fail(`exam question ${q.id}: option repeated`);
      if (q.opts[q.correct] !== q.id) fail(`exam question ${q.id}: correct index does not point at the card`);
      for (const o of q.opts) {
        if (!byId[o]) fail(`exam question ${q.id}: unknown option ${o}`);
        else if (o !== q.id && byId[o].topic === byId[q.id].topic) fail(`exam question ${q.id}: distractor ${o} comes from the same topic`);
      }
    }
    const ex2 = exam.buildExam(cards, seeded(), 20);
    if (ex.map(q => q.id).join(',') !== ex2.map(q => q.id).join(',')) fail('exam is not stable for the same random source');
    const picks = ex.map((q, i) => (i < 12 ? q.correct : i === 19 ? null : (q.correct + 1) % q.opts.length));
    const res = exam.gradeExam(ex, picks);
    if (res.score !== 12 || res.total !== 20 || Math.abs(res.rate - 0.6) > 1e-9) fail(`exam grading is off: ${res.score}/${res.total}`);
    if (res.wrong.length !== 8 || res.wrong.join(',') !== ex.slice(12).map(q => q.id).join(',')) fail('exam wrong list does not match the wrong and missing answers');
    const perfect = exam.gradeExam(ex, ex.map(q => q.correct));
    if (perfect.score !== 20 || perfect.wrong.length !== 0 || perfect.rate !== 1) fail('exam with all correct answers is off');
  }
  pass('exam: 20 random cards from all topics, 4 options with distractors from other topics, grading counts right answers and lists wrong cards');

  // Backup: export and import round trip, old backups without boxes, broken files.
  {
    const sample = {
      ...storage.DEFAULT_PREFS,
      lang: 'en',
      theme: 'dark',
      scale: 1.5,
      saved: ['cheat:date', 'topic:gift'],
      cards: { 'gift-2': 'known' },
      boxes: { 'gift-1': { box: 3, day: '2026-12-20' } },
      answers: [{ t: 1000, s: 'date', ok: true }],
      rounds: [{ at: 2000, kind: 'exam', known: 14, total: 20, seconds: 75 }],
      streak: { last: '2026-12-27', count: 4 },
      nightRead: false,
    };
    const text = backup.makeBackup(sample, Date.UTC(2026, 11, 28, 12, 0, 0));
    if (!text.includes('"app": "knigge"') || !text.includes('"schema": 2')) fail('backup text misses app name or schema 2');
    const read = backup.parseBackup(text);
    if (!read.ok) fail('backup does not load back');
    else {
      const p = read.prefs;
      if (p.lang !== 'en' || p.theme !== 'dark' || p.scale !== 1.5) fail('backup lost settings');
      if (p.saved.join(',') !== 'cheat:date,topic:gift') fail('backup lost favourites');
      if (p.boxes['gift-1']?.box !== 3 || p.boxes['gift-1']?.day !== '2026-12-20') fail('backup lost Leitner boxes');
      if (p.answers.length !== 1 || p.answers[0].s !== 'date' || p.answers[0].ok !== true) fail('backup lost answer history');
      if (p.rounds.length !== 1 || p.rounds[0].kind !== 'exam' || p.rounds[0].known !== 14 || p.rounds[0].total !== 20) fail('backup lost rounds');
      if (p.cards['gift-2'] !== 'known' || p.streak.count !== 4 || p.nightRead !== false) fail('backup lost cards, streak or night reading');
    }
    const oldText = JSON.stringify({
      app: 'knigge',
      schema: 1,
      prefs: {
        lang: 'de',
        theme: 'light',
        saved: ['scene:date'],
        cards: { 'gift-1': 'known' },
        answers: [{ t: 5, s: 'call', ok: false }],
        rounds: [{ at: 9, kind: 'practice', known: 3, total: 8, seconds: 40 }],
        streak: { last: '2026-12-26', count: 2 },
      },
    });
    const old = backup.parseBackup(oldText);
    if (!old.ok) fail('old backup without boxes does not load');
    else {
      if (JSON.stringify(old.prefs.boxes) !== '{}') fail('old backup should give empty boxes');
      if (old.prefs.saved.join(',') !== 'scene:date' || old.prefs.cards['gift-1'] !== 'known') fail('old backup lost favourites or cards');
      if (old.prefs.answers.length !== 1 || old.prefs.rounds.length !== 1 || old.prefs.rounds[0].kind !== 'practice') fail('old backup lost history');
      if (old.prefs.theme !== 'light' || old.prefs.streak.count !== 2 || old.prefs.scale !== 1 || old.prefs.nightRead !== true) fail('old backup should fill missing fields with defaults');
    }
    if (backup.parseBackup('not json').ok) fail('broken JSON should not load as backup');
    if (backup.parseBackup('{"app":"other","prefs":{}}').ok) fail('foreign JSON should not load as backup');
    if (backup.parseBackup('{"app":"knigge","prefs":[]}').ok) fail('backup with a list as prefs should not load');
  }
  pass('backup: export and import keep boxes, history, favourites and settings; old backups without boxes load; broken files are rejected');

  // Storage schema: schema 1 data under knigge.v1 migrates to v2 without loss, boxes survive v2 save and load.
  {
    const mem = {};
    globalThis.localStorage = {
      getItem: k => (k in mem ? mem[k] : null),
      setItem: (k, v) => { mem[k] = String(v); },
      removeItem: k => { delete mem[k]; },
    };
    mem['knigge.v1'] = JSON.stringify({
      lang: 'en',
      theme: 'dark',
      scale: 1.5,
      saved: ['cheat:date'],
      quizBest: 8,
      cards: { 'gift-1': 'again' },
      scenes: { date: { count: 2, last: '2026-12-20' } },
      practice: { gift: '2026-12-21' },
      streak: { last: '2026-12-27', count: 3 },
      nightRead: false,
      answers: [{ t: 1, s: 'date', ok: true }],
      rounds: [{ at: 2, kind: 'quiz', known: 7, total: 10, seconds: 30 }],
    });
    const migrated = storage.loadPrefs();
    if (migrated.lang !== 'en' || migrated.theme !== 'dark' || migrated.scale !== 1.5 || migrated.quizBest !== 8) fail('schema 1 settings were lost on load');
    if (migrated.saved.join(',') !== 'cheat:date' || migrated.cards['gift-1'] !== 'again') fail('schema 1 favourites or cards were lost on load');
    if (migrated.scenes.date?.count !== 2 || migrated.practice.gift !== '2026-12-21' || migrated.streak.count !== 3) fail('schema 1 scene, practice or streak data was lost on load');
    if (migrated.answers.length !== 1 || migrated.rounds.length !== 1 || migrated.nightRead !== false) fail('schema 1 history or night reading was lost on load');
    if (JSON.stringify(migrated.boxes) !== '{}') fail('schema 1 data should start with empty boxes');
    migrated.boxes = { ...migrated.boxes, 'gift-1': { box: 2, day: '2026-12-28' } };
    storage.savePrefs(migrated);
    if (!('knigge.v2' in mem)) fail('prefs are not saved under knigge.v2');
    const again = storage.loadPrefs();
    if (again.boxes['gift-1']?.box !== 2 || again.boxes['gift-1']?.day !== '2026-12-28') fail('Leitner boxes do not survive save and load');
    if (again.saved.join(',') !== 'cheat:date' || again.answers.length !== 1 || again.rounds.length !== 1) fail('migrated data was lost after saving under v2');
    const savedShape = JSON.parse(mem['knigge.v2']);
    if (savedShape.schema !== 2) fail('saved prefs miss schema 2');
    delete globalThis.localStorage;
  }
  pass('schema: version 2 with knigge.v2, schema 1 data under knigge.v1 migrates without loss, boxes survive save and load');

  // Finished practice round stays on disk with done: true, an exam session survives save and load.
  {
    const mem = {};
    globalThis.localStorage = {
      getItem: k => (k in mem ? mem[k] : null),
      setItem: (k, v) => { mem[k] = String(v); },
      removeItem: k => { delete mem[k]; },
    };
    storage.saveSession({ kind: 'practice', topicId: null, due: true, queue: ['gift-1', 'ending-2'], pos: 1, shown: false, knownCount: 2, answered: 2, startedAt: 100, done: true });
    const doneRound = storage.loadSession();
    if (!doneRound || doneRound.kind !== 'practice' || doneRound.done !== true || doneRound.due !== true || doneRound.answered !== 2) fail('finished practice round does not come back after a reload');
    storage.saveSession({ kind: 'practice', topicId: null, due: true, queue: ['gift-1', 'ending-2'], pos: 0, shown: true, knownCount: 0, answered: 0, startedAt: 100, done: false });
    const early = storage.loadSession();
    if (!early || early.kind !== 'practice' || early.due !== true || early.shown !== true || early.done !== false) fail('review round fields do not survive save and load');
    const ex = exam.buildExam(cards, () => 0.42, 20);
    storage.saveSession({ kind: 'exam', qs: ex, picks: ex.map((q, i) => (i === 0 ? q.correct : null)), index: 3, done: false, startedAt: 500 });
    const loadedExam = storage.loadSession();
    if (!loadedExam || loadedExam.kind !== 'exam') fail('exam session does not load back');
    else {
      if (loadedExam.qs.length !== 20 || loadedExam.index !== 3 || loadedExam.picks.length !== 20) fail('exam session fields changed');
      if (loadedExam.picks[0] !== ex[0].correct || loadedExam.picks[1] !== null) fail('exam picks changed');
      if (loadedExam.qs[5].opts.join(',') !== ex[5].opts.join(',') || loadedExam.qs[5].correct !== ex[5].correct) fail('exam questions changed');
    }
    storage.saveSession({ kind: 'exam', qs: [], picks: [], index: 0, done: false, startedAt: 1 });
    if (storage.loadSession() !== null) fail('empty exam session is accepted');
    storage.saveSession(null);
    delete globalThis.localStorage;
  }
  pass('sessions: finished and early ended review rounds come back with due and done, exam questions and picks survive a reload');

  // Share image: text wrapping for the PNG card.
  {
    const lines = share.wrapLines('aaa bbb ccc ddd', 70, s => s.length * 10);
    if (lines.join('|') !== 'aaa bbb|ccc ddd') fail(`wrapLines gave "${lines.join('|')}"`);
    if (share.wrapLines('', 100, s => s.length).length !== 0) fail('wrapLines should return no lines for empty text');
    if (share.SHARE_W !== 1080 || share.SHARE_H !== 1350) fail('share image size changed');
  }
  pass('share: card image is 1080x1350, text wraps into lines that fit');

  // Text contrast on background: at least 4.5:1 for both palettes.
  {
    const lum = hex => {
      const c = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const ratio = (a, b) => {
      const x = lum(a), y = lum(b);
      return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    };
    const pairs = [
      ['text', 'bg'], ['text', 'card'], ['muted', 'bg'], ['muted', 'card'], ['accent', 'bg'], ['accent', 'card'],
      ['good', 'goodBg'], ['mixed', 'mixedBg'], ['bad', 'badBg'], ['text', 'goodBg'], ['text', 'mixedBg'], ['text', 'badBg'],
      ['onAccent', 'accent'], ['onAccent', 'bad'], ['text', 'markBg'],
    ];
    let min = 99;
    for (const [name, p] of Object.entries({ light: themes.light, dark: themes.dark })) {
      for (const [fg, bg] of pairs) {
        const r = ratio(p[fg], p[bg]);
        min = Math.min(min, r);
        if (r < 4.5) fail(`${name}: ${fg} on ${bg} is ${r.toFixed(2)}:1, below 4.5:1`);
      }
    }
    pass(`contrast: all ${pairs.length * 2} text/background pairs at or above 4.5:1 (lowest ${min.toFixed(2)}:1)`);
  }
}

/* ---------- 3. Writing rules: no emoji, no dash punctuation ---------- */

function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const srcFiles = walk(join(root, 'src')).filter(p => p.endsWith('.ts') || p.endsWith('.tsx')).concat([join(root, 'App.tsx')]);
const emoji = /\p{Extended_Pictographic}/u;
for (const file of srcFiles) {
  const text = readFileSync(file, 'utf8');
  const rel = file.slice(root.length + 1);
  if (emoji.test(text)) fail(`${rel}: contains an emoji`);
  if (/[—–]/.test(text)) fail(`${rel}: contains an em dash or en dash`);
}
if (!failures.length) pass('no emoji and no dash punctuation in src');

/* ---------- 4. Build output ---------- */

console.log('\n== build output');
const dist = join(root, 'dist');
if (!existsSync(join(dist, 'index.html'))) {
  fail('dist/index.html missing');
} else {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  const js = readdirSync(join(dist, '_expo/static/js/web')).filter(f => f.endsWith('.js'));
  if (!html.includes('id="root"')) fail('index.html has no root element');
  if (js.length === 0) fail('no JS bundle in dist/_expo/static/js/web');
  else pass(`index.html and JS bundle present (${js.length} file, ${(statSync(join(dist, '_expo/static/js/web', js[0])).size / 1024).toFixed(0)} kB)`);
}

console.log('');
if (failures.length) {
  console.error(`Check failed: ${failures.length} problem(s).`);
  process.exit(1);
}
console.log('Check passed.');
