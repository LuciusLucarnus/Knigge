import React, { useEffect, useMemo, useState } from 'react';
import { Platform, useColorScheme, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { T } from './src/i18n';
import {
  bumpStreak,
  dayKey,
  loadPrefs,
  loadSession,
  MAX_ANSWERS,
  MAX_ROUNDS,
  Prefs,
  savePrefs,
  saveSession,
} from './src/storage';
import { dark, light } from './src/theme';
import { UIProvider } from './src/ui';
import { CARDS } from './src/data/cards';
import { QUIZ } from './src/data/quiz';
import { buildQueue } from './src/practice';
import { applyAnswer, dueCardIds } from './src/leitner';
import { ExamQuestion, gradeExam } from './src/exam';
import {
  CheatScreen,
  ExamPlay,
  ExamScreen,
  freshExam,
  freshPlay,
  freshPractice,
  freshQuiz,
  HomeScreen,
  NightScreen,
  PracticePlay,
  PracticeScreen,
  ProgressScreen,
  QuizPlay,
  QuizScreen,
  ReviewScreen,
  SavedScreen,
  ScenePlay,
  SceneScreen,
  ScreenName,
  SettingsScreen,
  TopicScreen,
} from './src/screens';
import { SCENES, SceneId } from './src/data/scenes';

type Boot = {
  stack: ScreenName[];
  play: ScenePlay | null;
  quiz: QuizPlay | null;
  practice: PracticePlay | null;
  exam: ExamPlay | null;
};

// A running or finished scene, quiz, exam or practice round comes back after a reload. Everything else starts at home.
function bootState(): Boot {
  const s = loadSession();
  const cardIds = new Set(CARDS.map(c => c.id));
  const empty = { play: null, quiz: null, practice: null, exam: null };
  if (s && s.kind === 'scene' && SCENES.some(sc => sc.id === s.id)) {
    return {
      ...empty,
      stack: [{ name: 'home' }, { name: 'scene', id: s.id as SceneId }],
      play: { id: s.id as SceneId, started: s.started, index: s.index, picked: s.picked, done: s.done },
    };
  }
  if (s && s.kind === 'quiz') {
    return {
      ...empty,
      stack: [{ name: 'home' }, { name: 'quiz' }],
      quiz: { index: s.index, picked: s.picked, score: s.score, done: s.done, startedAt: s.startedAt ?? Date.now() },
    };
  }
  if (s && s.kind === 'exam' && s.qs.length > 0 && s.qs.every(q => cardIds.has(q.id) && q.opts.every(id => cardIds.has(id)))) {
    return {
      ...empty,
      stack: [{ name: 'home' }, { name: 'exam' }],
      exam: { qs: s.qs, picks: s.picks, index: s.index, done: s.done, startedAt: s.startedAt || Date.now() },
    };
  }
  if (s && s.kind === 'practice' && s.queue.length > 0 && s.queue.every(id => cardIds.has(id))) {
    return {
      ...empty,
      stack: [{ name: 'home' }, { name: 'practice' }],
      practice: {
        topicId: s.topicId,
        due: s.due === true,
        queue: s.queue,
        pos: Math.min(s.pos, s.queue.length - 1),
        shown: s.shown,
        knownCount: s.knownCount,
        answered: Math.min(s.answered ?? (s.done ? s.queue.length : 0), s.queue.length),
        startedAt: s.startedAt || Date.now(),
        done: s.done === true,
      },
    };
  }
  return { ...empty, stack: [{ name: 'home' }] };
}

export default function App() {
  const systemScheme = useColorScheme();
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);
  const [boot] = useState<Boot>(bootState);
  const [stack, setStack] = useState<ScreenName[]>(boot.stack);
  const [play, setPlay] = useState<ScenePlay | null>(boot.play);
  const [quiz, setQuiz] = useState<QuizPlay | null>(boot.quiz);
  const [practice, setPractice] = useState<PracticePlay | null>(boot.practice);
  const [exam, setExam] = useState<ExamPlay | null>(boot.exam);

  useEffect(() => {
    savePrefs(prefs);
  }, [prefs]);

  // Keep one running or finished scene, practice round, exam or quiz on disk, so a reload does not lose it.
  useEffect(() => {
    if (play) saveSession({ kind: 'scene', ...play });
    else if (practice) saveSession({ kind: 'practice', ...practice });
    else if (exam) saveSession({ kind: 'exam', ...exam });
    else if (quiz) saveSession({ kind: 'quiz', ...quiz });
    else saveSession(null);
  }, [play, exam, quiz, practice]);

  const isDark = prefs.theme === 'dark' || (prefs.theme === 'system' && systemScheme === 'dark');
  const colors = isDark ? dark : light;

  // Phones get no visible scrollbar on web. Wider screens keep it.
  // Long German words break at 150 % text instead of pushing buttons off screen.
  // Keyboard focus gets a clear ring in the current accent colour.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const style = document.createElement('style');
    style.textContent =
      '@media (max-width: 600px) { ::-webkit-scrollbar { width: 0; height: 0; } } ' +
      'div, span { overflow-wrap: break-word; word-break: break-word; } ' +
      `[role="button"]:focus-visible, input:focus-visible, textarea:focus-visible, a:focus-visible { outline: 3px solid ${colors.accent} !important; outline-offset: 2px; border-radius: 8px; }`;
    document.head.appendChild(style);
    return () => style.remove();
  }, [colors.accent]);

  const cur = stack[stack.length - 1];

  const go = (s: ScreenName) => {
    if (s.name === 'scene') {
      setPlay(freshPlay(s.id));
      setQuiz(null);
      setPractice(null);
      setExam(null);
    }
    if (s.name === 'quiz') {
      setQuiz(freshQuiz());
      setPlay(null);
      setPractice(null);
      setExam(null);
    }
    if (s.name === 'exam') {
      setExam(freshExam(CARDS));
      setPlay(null);
      setQuiz(null);
      setPractice(null);
    }
    if (s.name === 'practice' || s.name === 'review') {
      setPractice(null);
      setPlay(null);
      setQuiz(null);
      setExam(null);
    }
    setStack(st => [...st, s]);
  };

  const back = () => {
    if (stack.length <= 1) return;
    const top = cur;
    const next = stack.slice(0, -1);
    const parent = next[next.length - 1];
    // A scene keeps its progress while the cheat sheet is open on top of it.
    if (next.length === 1 || (top.name === 'scene' && !(parent.name === 'cheat' && parent.id === top.id))) setPlay(null);
    if (top.name === 'quiz') setQuiz(null);
    if (top.name === 'exam') setExam(null);
    if (top.name === 'practice') setPractice(null);
    setStack(next);
  };

  const home = () => {
    setPlay(null);
    setQuiz(null);
    setPractice(null);
    setExam(null);
    setStack([{ name: 'home' }]);
  };

  // Opens a "Heute wiederholen" round with every due card. Without due cards it shows the review overview.
  const startDue = (ids?: string[]) => {
    const list = ids && ids.length > 0 ? ids : dueCardIds(CARDS, prefs.boxes, dayKey());
    setPlay(null);
    setQuiz(null);
    setExam(null);
    if (list.length === 0) {
      setPractice(null);
      setStack([{ name: 'home' }, { name: 'review' }]);
      return;
    }
    setPractice(freshPractice(null, list, true));
    setStack([{ name: 'home' }, { name: 'review' }, { name: 'practice' }]);
  };

  // From the empty review state: a mixed round, which also brings cards never seen before.
  const learnNew = () => {
    setPlay(null);
    setQuiz(null);
    setExam(null);
    setPractice(freshPractice(null, buildQueue(null, prefs.cards)));
    setStack([{ name: 'home' }, { name: 'practice' }]);
  };

  const toggleSave = (key: string) =>
    setPrefs(p => ({
      ...p,
      saved: p.saved.includes(key) ? p.saved.filter(k => k !== key) : [...p.saved, key],
    }));

  const isSaved = (key: string) => prefs.saved.includes(key);

  const finishQuiz = (score: number, startedAt: number) => {
    const now = Date.now();
    setPrefs(p => ({
      ...p,
      quizBest: p.quizBest == null ? score : Math.max(p.quizBest, score),
      streak: bumpStreak(p.streak, dayKey(new Date(now))),
      rounds: [
        ...p.rounds,
        { at: now, kind: 'quiz' as const, known: score, total: QUIZ.length, seconds: Math.max(0, Math.round((now - startedAt) / 1000)) },
      ].slice(-MAX_ROUNDS),
    }));
  };

  const completeScene = (id: SceneId) =>
    setPrefs(p => {
      const today = dayKey();
      const prev = p.scenes[id];
      return {
        ...p,
        scenes: { ...p.scenes, [id]: { count: (prev?.count ?? 0) + 1, last: today } },
        streak: bumpStreak(p.streak, today),
      };
    });

  const recordAnswer = (cardId: string, mark: 'known' | 'again') =>
    setPrefs(p => {
      const card = CARDS.find(c => c.id === cardId);
      if (!card) return p;
      const ok = mark === 'known';
      const today = dayKey();
      return {
        ...p,
        cards: { ...p.cards, [cardId]: mark },
        boxes: applyAnswer(p.boxes, cardId, ok, today),
        answers: [...p.answers, { t: Date.now(), s: card.scene, ok }].slice(-MAX_ANSWERS),
      };
    });

  const finishPractice = (topics: string[], known: number, total: number, startedAt: number) => {
    const now = Date.now();
    setPrefs(p => {
      const today = dayKey(new Date(now));
      const practiceDone = { ...p.practice };
      for (const tp of topics) practiceDone[tp] = today;
      return {
        ...p,
        practice: practiceDone,
        streak: bumpStreak(p.streak, today),
        rounds: [
          ...p.rounds,
          {
            at: now,
            kind: 'practice' as const,
            known,
            total,
            seconds: Math.max(0, Math.round((now - startedAt) / 1000)),
          },
        ].slice(-MAX_ROUNDS),
      };
    });
  };

  // The exam saves its score, answers and Leitner boxes in one step when the last question is sent.
  const finishExam = (qs: ExamQuestion[], picks: (number | null)[], startedAt: number) => {
    const now = Date.now();
    const today = dayKey(new Date(now));
    const result = gradeExam(qs, picks);
    setPrefs(p => {
      const cards = { ...p.cards };
      let boxes = p.boxes;
      const answers = [...p.answers];
      qs.forEach((q, i) => {
        const card = CARDS.find(c => c.id === q.id);
        if (!card) return;
        const ok = picks[i] === q.correct;
        cards[q.id] = ok ? 'known' : 'again';
        boxes = applyAnswer(boxes, q.id, ok, today);
        answers.push({ t: now, s: card.scene, ok });
      });
      return {
        ...p,
        cards,
        boxes,
        answers: answers.slice(-MAX_ANSWERS),
        streak: bumpStreak(p.streak, today),
        rounds: [
          ...p.rounds,
          {
            at: now,
            kind: 'exam' as const,
            known: result.score,
            total: result.total,
            seconds: Math.max(0, Math.round((now - startedAt) / 1000)),
          },
        ].slice(-MAX_ROUNDS),
      };
    });
  };

  const ctx = useMemo(
    () => ({
      lang: prefs.lang,
      colors,
      scale: prefs.scale,
      f: (px: number) => Math.round(px * prefs.scale * 10) / 10,
      t: (k: keyof typeof T) => T[k][prefs.lang],
    }),
    [prefs.lang, prefs.scale, colors],
  );

  return (
    <UIProvider value={ctx}>
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        {cur.name === 'home' ? <HomeScreen go={go} prefs={prefs} /> : null}
        {cur.name === 'scene' ? (
          <SceneScreen
            key={cur.id}
            id={cur.id}
            play={play && play.id === cur.id ? play : freshPlay(cur.id)}
            setPlay={fn => setPlay(p => fn(p ?? freshPlay(cur.id)))}
            saved={isSaved(`scene:${cur.id}`)}
            onToggleSave={() => toggleSave(`scene:${cur.id}`)}
            onBack={back}
            onOpenCheat={() => go({ name: 'cheat', id: cur.id })}
            onHome={home}
            onComplete={completeScene}
          />
        ) : null}
        {cur.name === 'cheat' ? (
          <CheatScreen
            key={cur.id}
            id={cur.id}
            saved={isSaved(`cheat:${cur.id}`)}
            onToggleSave={() => toggleSave(`cheat:${cur.id}`)}
            onBack={back}
            onPlay={() => go({ name: 'scene', id: cur.id })}
          />
        ) : null}
        {cur.name === 'topic' ? (
          <TopicScreen
            key={cur.id}
            id={cur.id}
            saved={isSaved(`topic:${cur.id}`)}
            onToggleSave={() => toggleSave(`topic:${cur.id}`)}
            onBack={back}
          />
        ) : null}
        {cur.name === 'quiz' ? (
          <QuizScreen
            play={quiz ?? freshQuiz()}
            setPlay={fn => setQuiz(p => fn(p ?? freshQuiz()))}
            onFinish={finishQuiz}
            onBack={back}
            onHome={home}
          />
        ) : null}
        {cur.name === 'practice' ? (
          <PracticeScreen
            key={cur.topic ?? (practice?.due ? 'due' : 'all')}
            topic={cur.topic ?? null}
            play={practice}
            setPlay={setPractice}
            prefs={prefs}
            onMark={recordAnswer}
            onPracticeDone={finishPractice}
            onMoreDue={() => startDue()}
            onBack={back}
            onHome={home}
          />
        ) : null}
        {cur.name === 'review' ? (
          <ReviewScreen prefs={prefs} onStart={() => startDue()} onLearnNew={learnNew} onBack={back} />
        ) : null}
        {cur.name === 'exam' ? (
          <ExamScreen
            play={exam ?? freshExam(CARDS)}
            setPlay={fn => setExam(p => fn(p ?? freshExam(CARDS)))}
            onFinish={finishExam}
            onBack={back}
            onHome={home}
          />
        ) : null}
        {cur.name === 'night' ? <NightScreen mode={cur.mode} onBack={back} /> : null}
        {cur.name === 'progress' ? <ProgressScreen prefs={prefs} go={go} onBack={back} /> : null}
        {cur.name === 'saved' ? <SavedScreen prefs={prefs} onToggleSave={toggleSave} go={go} onBack={back} /> : null}
        {cur.name === 'settings' ? <SettingsScreen prefs={prefs} setPrefs={setPrefs} onBack={back} /> : null}
      </View>
    </UIProvider>
  );
}
