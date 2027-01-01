import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, ScrollViewInstance, Text, TextInput, View } from 'react-native';
import { fmt, pick } from './i18n';
import { copyText } from './clipboard';
import { CARDS, CardDef } from './data/cards';
import { QUIZ } from './data/quiz';
import { SCENES, getScene, SceneId, Verdict } from './data/scenes';
import { SearchResult, searchAll, Snippet } from './data/search';
import { getTopic, TOPICS } from './data/topics';
import { buildQueue } from './practice';
import { CardMark, dayKey, Prefs } from './storage';
import { cardOfDay } from './stats';
import { dueCardIds } from './leitner';
import { Button, Card, Progress, Screen, SectionLabel, TopBar, useUI } from './ui';

export type ScreenName =
  | { name: 'home' }
  | { name: 'scene'; id: SceneId }
  | { name: 'cheat'; id: SceneId }
  | { name: 'quiz' }
  | { name: 'topic'; id: string }
  | { name: 'saved' }
  | { name: 'settings' }
  | { name: 'practice'; topic?: string }
  | { name: 'night'; mode: 'daily' | 'evening' }
  | { name: 'progress' }
  | { name: 'review' }
  | { name: 'exam' };

type Go = (s: ScreenName) => void;

// Kept in App so a scene resumes after a look at the cheat sheet and after a reload.
export type ScenePlay = { id: SceneId; started: boolean; index: number; picked: number | null; done: boolean };
export const freshPlay = (id: SceneId): ScenePlay => ({ id, started: false, index: 0, picked: null, done: false });

export type QuizPlay = { index: number; picked: number | null; score: number; done: boolean; startedAt: number };
export const freshQuiz = (): QuizPlay => ({ index: 0, picked: null, score: 0, done: false, startedAt: Date.now() });

// A practice or review round lives in App, so a reload restores the same card, score and order.
// due marks a "Heute wiederholen" round. answered counts cards marked so far, also when a round ends early.
export type PracticePlay = {
  topicId: string | null;
  due: boolean;
  queue: string[];
  pos: number;
  shown: boolean;
  knownCount: number;
  answered: number;
  startedAt: number;
  done: boolean;
};
export const freshPractice = (topicId: string | null, queue: string[], due = false): PracticePlay => ({
  topicId,
  due,
  queue,
  pos: 0,
  shown: false,
  knownCount: 0,
  answered: 0,
  startedAt: Date.now(),
  done: false,
});

const CARD_BY_ID: Record<string, CardDef> = Object.fromEntries(CARDS.map(c => [c.id, c]));

const scrollToEndSoon = (ref: React.RefObject<ScrollViewInstance | null>) => {
  setTimeout(() => ref.current?.scrollToEnd({ animated: true }), 80);
};

function SaveButton({
  saved,
  onPress,
  testID,
  labels,
}: {
  saved: boolean;
  onPress: () => void;
  testID: string;
  labels?: { on: string; off: string };
}) {
  const { colors, f, t } = useUI();
  const label = saved ? (labels ? labels.on : t('isSaved')) : labels ? labels.off : t('save');
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: saved }}
      onPress={onPress}
      style={({ pressed }) => [
        {
          minHeight: 48,
          paddingHorizontal: 14,
          borderRadius: 12,
          borderWidth: 1,
          alignItems: 'center',
          justifyContent: 'center',
          borderColor: saved ? 'transparent' : colors.border,
          backgroundColor: saved ? colors.goodBg : 'transparent',
        },
        pressed && { opacity: 0.6 },
      ]}
    >
      <Text style={{ color: saved ? colors.good : colors.accent, fontSize: f(16), fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

function FeedbackBlock({ tone, title, text, testID }: { tone: Verdict; title: string; text: string; testID: string }) {
  const { colors, f } = useUI();
  const fg = tone === 'good' ? colors.good : tone === 'mixed' ? colors.mixed : colors.bad;
  const bg = tone === 'good' ? colors.goodBg : tone === 'mixed' ? colors.mixedBg : colors.badBg;
  return (
    <View testID={testID} style={{ backgroundColor: bg, borderRadius: 16, borderLeftWidth: 4, borderLeftColor: fg, padding: 18, gap: 6 }}>
      <Text style={{ color: fg, fontSize: f(16), fontWeight: '700' }}>{title}</Text>
      <Text style={{ color: colors.text, fontSize: f(17), lineHeight: f(25) }}>{text}</Text>
    </View>
  );
}

function SnippetLine({ snippet }: { snippet: Snippet }) {
  const { colors, f } = useUI();
  return (
    <Text testID="search-snippet" style={{ color: colors.muted, fontSize: f(15), lineHeight: f(22) }}>
      {snippet.before}
      <Text testID="search-hit" style={{ color: colors.text, fontWeight: '700', backgroundColor: colors.markBg }}>
        {snippet.hit}
      </Text>
      {snippet.after}
    </Text>
  );
}

function rowStyle(colors: { card: string; border: string }) {
  return {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 60,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 12,
  };
}

/* ---------- Home ---------- */

export function HomeScreen({ go, prefs }: { go: Go; prefs: Prefs }) {
  const { lang, colors, f, t } = useUI();
  const [query, setQuery] = useState('');
  const results = searchAll(query, lang);
  const searching = query.trim().length > 0;

  const knownAll = CARDS.filter(c => prefs.cards[c.id] === 'known').length;
  const dueCount = dueCardIds(CARDS, prefs.boxes, dayKey()).length;
  const scenesDone = SCENES.filter(sc => (prefs.scenes[sc.id]?.count ?? 0) > 0).length;
  const favIds = prefs.saved
    .filter(k => k.startsWith('cheat:'))
    .map(k => k.slice(6))
    .filter(id => SCENES.some(s => s.id === id));

  const openResult = (r: SearchResult) => {
    if (r.type === 'scene') go({ name: 'scene', id: r.id as SceneId });
    else if (r.type === 'cheat') go({ name: 'cheat', id: r.id as SceneId });
    else go({ name: 'topic', id: r.id });
  };

  return (
    <Screen>
      <TopBar
        title="Knigge"
        right={
          <Pressable
            testID="home-settings"
            accessibilityRole="button"
            accessibilityLabel={t('settings')}
            onPress={() => go({ name: 'settings' })}
            style={({ pressed }) => [
              { minHeight: 48, paddingHorizontal: 14, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: -8 },
              pressed && { opacity: 0.6 },
            ]}
          >
            <Text style={{ color: colors.accent, fontSize: f(16), fontWeight: '600' }}>{t('settings')}</Text>
          </Pressable>
        }
      />
      <ScrollView
        contentContainerStyle={{ paddingTop: 4, paddingBottom: 56, gap: 18 }}
        keyboardShouldPersistTaps="handled"
        testID="home-scroll"
      >
        <Text style={{ color: colors.muted, fontSize: f(17), lineHeight: f(24) }}>{t('tagline')}</Text>

        <View>
          <Text style={{ color: colors.muted, fontSize: f(13), fontWeight: '600', marginBottom: 6, marginLeft: 4 }}>
            {t('searchLabel')}
          </Text>
          <TextInput
            testID="home-search"
            accessibilityLabel={t('searchLabel')}
            value={query}
            onChangeText={setQuery}
            placeholder={t('searchPlaceholder')}
            placeholderTextColor={colors.muted}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            style={{
              minHeight: 52,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.card,
              paddingHorizontal: 16,
              fontSize: f(17),
              color: colors.text,
            }}
          />
        </View>

        {searching ? (
          <View style={{ gap: 10 }}>
            <SectionLabel>{t('results')}</SectionLabel>
            {results.length === 0 ? (
              <Text testID="search-empty" style={{ color: colors.muted, fontSize: f(17), lineHeight: f(24) }}>
                {t('noResults')}
              </Text>
            ) : (
              results.map(r => (
                <Pressable
                  key={r.key}
                  testID={`result-${r.key}`}
                  accessibilityRole="button"
                  accessibilityLabel={pick(r.title, lang)}
                  onPress={() => openResult(r)}
                  style={({ pressed }) => [
                    { backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 4, minHeight: 56 },
                    pressed && { opacity: 0.75 },
                  ]}
                >
                  <Text style={{ color: colors.muted, fontSize: f(12), fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                    {r.type === 'scene' ? t('sScene') : r.type === 'cheat' ? t('sCheat') : t('sTopic')}
                  </Text>
                  <Text style={{ color: colors.text, fontSize: f(17), fontWeight: '600' }}>{pick(r.title, lang)}</Text>
                  <SnippetLine snippet={r.snippet} />
                </Pressable>
              ))
            )}
          </View>
        ) : (
          <>
            {favIds.length > 0 ? (
              <View style={{ gap: 10 }}>
                <SectionLabel>{t('favorites')}</SectionLabel>
                {favIds.map(id => {
                  const sc = getScene(id as SceneId);
                  return (
                    <Pressable
                      key={id}
                      testID={`fav-${id}`}
                      accessibilityRole="button"
                      accessibilityLabel={`${t('sCheat')}: ${pick(sc.title, lang)}`}
                      onPress={() => go({ name: 'cheat', id: sc.id })}
                      style={({ pressed }) => [rowStyle(colors), pressed && { opacity: 0.75 }]}
                    >
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={{ color: colors.muted, fontSize: f(12), fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                          {t('sCheat')}
                        </Text>
                        <Text style={{ color: colors.text, fontSize: f(17), fontWeight: '600', lineHeight: f(23) }}>{pick(sc.title, lang)}</Text>
                      </View>
                      <Text style={{ color: colors.accent, fontSize: f(15), fontWeight: '600' }}>{t('open')}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ) : null}

            {prefs.nightRead ? (
              <Card testID="home-night" style={{ gap: 10 }}>
                <Text style={{ color: colors.text, fontSize: f(21), fontWeight: '700', letterSpacing: -0.2 }}>{t('nightRead')}</Text>
                <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('nightSub')}</Text>
                <View style={{ gap: 4, marginTop: 4 }}>
                  <SectionLabel>{t('cardOfDay')}</SectionLabel>
                  <Text testID="home-night-front" style={{ color: colors.text, fontSize: f(19), lineHeight: f(27), fontWeight: '500' }}>
                    {pick(cardOfDay(CARDS, dayKey()).front, lang)}
                  </Text>
                </View>
                <View style={{ gap: 10, marginTop: 6 }}>
                  <Button label={t('readDaily')} onPress={() => go({ name: 'night', mode: 'daily' })} testID="night-daily" />
                  <Button label={t('readEvening')} variant="secondary" onPress={() => go({ name: 'night', mode: 'evening' })} testID="night-evening" />
                </View>
              </Card>
            ) : null}

            <Card style={{ gap: 6 }}>
              <Text style={{ color: colors.text, fontSize: f(21), fontWeight: '700', letterSpacing: -0.2 }}>{t('practice')}</Text>
              <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('practiceSub')}</Text>
              <Text testID="home-cards" style={{ color: colors.text, fontSize: f(15), fontWeight: '600', marginTop: 2 }}>
                {fmt.known(lang, knownAll, CARDS.length)}
              </Text>
              <Button label={t('startPractice')} onPress={() => go({ name: 'practice' })} testID="open-practice" style={{ marginTop: 8 }} />
              <Button
                label={fmt.reviewButton(lang, dueCount)}
                variant="secondary"
                onPress={() => go({ name: 'review' })}
                testID="open-review"
                style={{ marginTop: 2 }}
              />
            </Card>

            <View style={{ gap: 10 }}>
              <SectionLabel>{t('scenes')}</SectionLabel>
              {SCENES.map(sc => (
                <Card key={sc.id} style={{ gap: 6 }}>
                  <Text style={{ color: colors.text, fontSize: f(21), fontWeight: '700', letterSpacing: -0.2 }}>
                    {pick(sc.title, lang)}
                  </Text>
                  <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23), marginBottom: 10 }}>
                    {pick(sc.subtitle, lang)}
                  </Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                    <Button
                      label={t('play')}
                      onPress={() => go({ name: 'scene', id: sc.id })}
                      testID={`play-${sc.id}`}
                      style={{ flexGrow: 1 }}
                    />
                    <Button
                      label={t('cheat')}
                      variant="secondary"
                      onPress={() => go({ name: 'cheat', id: sc.id })}
                      testID={`cheat-${sc.id}`}
                      style={{ flexGrow: 1 }}
                    />
                  </View>
                </Card>
              ))}
            </View>

            <View style={{ gap: 10 }}>
              <SectionLabel>{t('topics')}</SectionLabel>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {TOPICS.map(tp => (
                  <Pressable
                    key={tp.id}
                    testID={`topic-${tp.id}`}
                    accessibilityRole="button"
                    accessibilityLabel={pick(tp.title, lang)}
                    onPress={() => go({ name: 'topic', id: tp.id })}
                    style={({ pressed }) => [
                      {
                        minHeight: 48,
                        justifyContent: 'center',
                        paddingHorizontal: 16,
                        paddingVertical: 6,
                        borderRadius: 24,
                        borderWidth: 1,
                        borderColor: colors.border,
                        backgroundColor: colors.card,
                      },
                      pressed && { opacity: 0.7 },
                    ]}
                  >
                    <Text style={{ color: colors.text, fontSize: f(16), fontWeight: '500' }}>{pick(tp.title, lang)}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={{ gap: 10 }}>
              <Pressable
                testID="open-progress"
                accessibilityRole="button"
                accessibilityLabel={t('progress')}
                onPress={() => go({ name: 'progress' })}
                style={({ pressed }) => [rowStyle(colors), pressed && { opacity: 0.75 }]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ color: colors.text, fontSize: f(18), fontWeight: '600' }}>{t('progress')}</Text>
                  <Text style={{ color: colors.muted, fontSize: f(15), lineHeight: f(21) }}>
                    {fmt.scenesDone(lang, scenesDone, SCENES.length)}
                  </Text>
                </View>
                <Text style={{ color: colors.accent, fontSize: f(15), fontWeight: '600' }}>
                  {prefs.streak.count > 0 ? fmt.streak(lang, prefs.streak.count) : t('open')}
                </Text>
              </Pressable>

              <Card style={{ gap: 6 }}>
                <Text style={{ color: colors.text, fontSize: f(21), fontWeight: '700', letterSpacing: -0.2 }}>{t('quiz')}</Text>
                <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }} testID="quiz-best">
                  {fmt.quizSub(lang, prefs.quizBest)}
                </Text>
                <Button label={t('startQuiz')} onPress={() => go({ name: 'quiz' })} testID="open-quiz" style={{ marginTop: 8 }} />
              </Card>

              <Card style={{ gap: 6 }}>
                <Text style={{ color: colors.text, fontSize: f(21), fontWeight: '700', letterSpacing: -0.2 }}>{t('exam')}</Text>
                <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }} testID="exam-sub">
                  {t('examSub')}
                </Text>
                <Button label={t('startExam')} onPress={() => go({ name: 'exam' })} testID="open-exam" style={{ marginTop: 8 }} />
              </Card>

              <Pressable
                testID="open-saved"
                accessibilityRole="button"
                accessibilityLabel={t('saved')}
                onPress={() => go({ name: 'saved' })}
                style={({ pressed }) => [
                  {
                    backgroundColor: colors.card,
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: colors.border,
                    paddingHorizontal: 20,
                    paddingVertical: 16,
                    minHeight: 64,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  },
                  pressed && { opacity: 0.75 },
                ]}
              >
                <Text style={{ color: colors.text, fontSize: f(18), fontWeight: '600' }}>{t('saved')}</Text>
                <Text style={{ color: colors.muted, fontSize: f(15) }}>{fmt.savedCount(lang, prefs.saved.length)}</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

/* ---------- Scene player ---------- */

export function SceneScreen({
  id,
  play,
  setPlay,
  saved,
  onToggleSave,
  onBack,
  onOpenCheat,
  onHome,
  onComplete,
}: {
  id: SceneId;
  play: ScenePlay;
  setPlay: (fn: (p: ScenePlay) => ScenePlay) => void;
  saved: boolean;
  onToggleSave: () => void;
  onBack: () => void;
  onOpenCheat: () => void;
  onHome: () => void;
  onComplete: (id: SceneId) => void;
}) {
  const { lang, colors, f, t } = useUI();
  const scene = getScene(id);
  const total = scene.steps.length;
  const { index, picked, done, started } = play;
  const scroll = useRef<ScrollViewInstance>(null);

  const step = scene.steps[index];

  // Returning from the cheat sheet lands mid-step. Bring the feedback back into view.
  useEffect(() => {
    if (play.picked != null && !play.done) scrollToEndSoon(scroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = () => {
    setPlay(p => ({ ...p, started: true }));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const choose = (i: number) => {
    if (picked != null) return;
    setPlay(p => ({ ...p, picked: i }));
    scrollToEndSoon(scroll);
  };

  const next = () => {
    if (index === total - 1) {
      setPlay(p => ({ ...p, done: true }));
      onComplete(id);
      scroll.current?.scrollTo({ y: 0, animated: true });
    } else {
      setPlay(p => ({ ...p, index: p.index + 1, picked: null }));
      scroll.current?.scrollTo({ y: 0, animated: false });
    }
  };

  const restart = () => {
    setPlay(p => ({ ...p, started: true, index: 0, picked: null, done: false }));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const verdictTitle = (v: Verdict) => (v === 'good' ? t('verdictGood') : v === 'mixed' ? t('verdictMixed') : t('verdictPoor'));

  return (
    <Screen>
      <TopBar
        title={pick(scene.title, lang)}
        onBack={onBack}
        right={<SaveButton saved={saved} onPress={onToggleSave} testID="scene-save" />}
      />
      {!started && !done ? (
        <ScrollView ref={scroll} testID="scene-intro" contentContainerStyle={{ paddingTop: 16, paddingBottom: 56, gap: 16 }}>
          <Text style={{ color: colors.muted, fontSize: f(18), lineHeight: f(26) }}>{pick(scene.subtitle, lang)}</Text>
          <Card style={{ gap: 14 }}>
            <View style={{ gap: 4 }}>
              <SectionLabel>{t('cast')}</SectionLabel>
              <Text testID="scene-cast" style={{ color: colors.text, fontSize: f(18), lineHeight: f(26), fontWeight: '500' }}>
                {pick(scene.cast, lang)}
              </Text>
            </View>
            <View style={{ height: 1, backgroundColor: colors.border }} />
            <View style={{ gap: 4 }}>
              <SectionLabel>{t('goal')}</SectionLabel>
              <Text testID="scene-goal" style={{ color: colors.text, fontSize: f(18), lineHeight: f(26), fontWeight: '500' }}>
                {pick(scene.goal, lang)}
              </Text>
            </View>
          </Card>
          <Text style={{ color: colors.muted, fontSize: f(15), lineHeight: f(22) }}>
            {fmt.step(lang, total, total)} · {t('introHint')}
          </Text>
          <Button label={t('startScene')} onPress={start} testID="scene-start" />
          <Button label={t('cheat')} variant="secondary" onPress={onOpenCheat} testID="scene-intro-cheat" />
        </ScrollView>
      ) : done ? (
        <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: 28, paddingBottom: 56, gap: 14 }}>
          <Text testID="scene-done" style={{ color: colors.text, fontSize: f(28), fontWeight: '700', letterSpacing: -0.4, lineHeight: f(35) }}>
            {t('doneTitle')}
          </Text>
          <Text style={{ color: colors.muted, fontSize: f(17), lineHeight: f(25), marginBottom: 6 }}>{t('doneBody')}</Text>
          <Button label={t('again')} onPress={restart} testID="scene-again" />
          <Button label={t('cheat')} variant="secondary" onPress={onOpenCheat} testID="scene-done-cheat" />
          <Button label={t('home')} variant="ghost" onPress={onHome} testID="home-link" />
        </ScrollView>
      ) : (
        <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 16 }}>
          <View style={{ gap: 8 }}>
            <Text testID="scene-progress" style={{ color: colors.muted, fontSize: f(14), fontWeight: '600' }}>
              {fmt.step(lang, index + 1, total)}
            </Text>
            <Progress value={(index + (picked != null ? 1 : 0)) / total} />
          </View>

          <Text testID="scene-situation" style={{ color: colors.text, fontSize: f(22), fontWeight: '600', lineHeight: f(30), letterSpacing: -0.3 }}>
            {pick(step.situation, lang)}
          </Text>

          <View style={{ gap: 10 }}>
            {step.options.map((o, i) => {
              const selected = picked === i;
              const locked = picked != null && !selected;
              return (
                <Pressable
                  key={i}
                  testID={`scene-option-${i}`}
                  accessibilityRole="button"
                  accessibilityLabel={pick(o.text, lang)}
                  accessibilityState={{ selected, disabled: picked != null }}
                  disabled={picked != null}
                  onPress={() => choose(i)}
                  style={({ pressed }) => [
                    {
                      minHeight: 56,
                      paddingVertical: 16,
                      paddingHorizontal: 18,
                      borderRadius: 16,
                      borderWidth: selected ? 2 : 1.5,
                      borderColor: selected ? colors.accent : colors.border,
                      backgroundColor: colors.card,
                      justifyContent: 'center',
                    },
                    pressed && { opacity: 0.75, transform: [{ scale: 0.99 }] },
                    locked && { opacity: 0.72 },
                  ]}
                >
                  <Text style={{ color: colors.text, fontSize: f(17), lineHeight: f(24), fontWeight: '500' }}>{pick(o.text, lang)}</Text>
                </Pressable>
              );
            })}
          </View>

          {picked != null ? (
            <>
              <FeedbackBlock
                tone={step.options[picked].verdict}
                title={verdictTitle(step.options[picked].verdict)}
                text={pick(step.options[picked].feedback, lang)}
                testID="scene-feedback"
              />
              <Button
                label={index === total - 1 ? t('finish') : t('next')}
                onPress={next}
                testID="scene-next"
              />
            </>
          ) : null}
        </ScrollView>
      )}
    </Screen>
  );
}

/* ---------- Cheat sheet ---------- */

export function CheatScreen({
  id,
  saved,
  onToggleSave,
  onBack,
  onPlay,
}: {
  id: SceneId;
  saved: boolean;
  onToggleSave: () => void;
  onBack: () => void;
  onPlay: () => void;
}) {
  const { lang, colors, f, t } = useUI();
  const scene = getScene(id);
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onCopy = async (key: string, text: string) => {
    const ok = await copyText(text);
    setCopied(ok ? key : `fail:${key}`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 1800);
  };

  return (
    <Screen>
      <TopBar
        title={pick(scene.title, lang)}
        onBack={onBack}
        right={<SaveButton saved={saved} onPress={onToggleSave} testID="cheat-save" labels={{ on: t('fav'), off: t('save') }} />}
      />
      <ScrollView testID="cheat-scroll" contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 14 }}>
        <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('favHint')}</Text>
        {scene.cheat.map((sec, i) => (
          <Card key={i} style={{ paddingVertical: 16, gap: 6 }}>
            <SectionLabel>{pick(sec.title, lang)}</SectionLabel>
            {sec.items.map((it, j) => {
              const key = `${i}-${j}`;
              const state = copied === key ? 'ok' : copied === `fail:${key}` ? 'fail' : 'idle';
              return (
                <View key={j} style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
                  <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: colors.accent, marginTop: f(9) }} />
                  <Text style={{ flex: 1, color: colors.text, fontSize: f(17), lineHeight: f(24), paddingTop: 4 }}>
                    {pick(it, lang)}
                  </Text>
                  <Pressable
                    testID={`cheat-copy-${i}-${j}`}
                    accessibilityRole="button"
                    accessibilityLabel={`${t('copy')}: ${pick(it, lang)}`}
                    onPress={() => onCopy(key, pick(it, lang))}
                    style={({ pressed }) => [
                      { minHeight: 48, minWidth: 48, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
                      pressed && { opacity: 0.6 },
                    ]}
                  >
                    <Text
                      style={{
                        color: state === 'ok' ? colors.good : state === 'fail' ? colors.bad : colors.accent,
                        fontSize: f(14),
                        fontWeight: '600',
                      }}
                    >
                      {state === 'ok' ? t('copied') : state === 'fail' ? t('copyFailed') : t('copy')}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </Card>
        ))}
        <Button label={t('play')} onPress={onPlay} testID="cheat-play" style={{ marginTop: 4 }} />
      </ScrollView>
    </Screen>
  );
}

/* ---------- Topic ---------- */

export function TopicScreen({
  id,
  saved,
  onToggleSave,
  onBack,
}: {
  id: string;
  saved: boolean;
  onToggleSave: () => void;
  onBack: () => void;
}) {
  const { lang, colors, f, t } = useUI();
  const topic = getTopic(id);
  return (
    <Screen>
      <TopBar title={pick(topic.title, lang)} onBack={onBack} right={<SaveButton saved={saved} onPress={onToggleSave} testID="topic-save" />} />
      <ScrollView contentContainerStyle={{ paddingTop: 12, paddingBottom: 56, gap: 16 }}>
        <Text style={{ color: colors.muted, fontSize: f(19), lineHeight: f(27) }}>{pick(topic.summary, lang)}</Text>
        <Card style={{ gap: 12 }}>
          {topic.tips.map((tip, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: colors.accent, marginTop: f(9) }} />
              <Text style={{ flex: 1, color: colors.text, fontSize: f(17), lineHeight: f(24) }}>{pick(tip, lang)}</Text>
            </View>
          ))}
        </Card>
        <Text style={{ color: colors.muted, fontSize: f(14) }}>{t('sTopic')}</Text>
      </ScrollView>
    </Screen>
  );
}

/* ---------- Quiz ---------- */

export function QuizScreen({
  play,
  setPlay,
  onFinish,
  onBack,
  onHome,
}: {
  play: QuizPlay;
  setPlay: (fn: (p: QuizPlay) => QuizPlay) => void;
  onFinish: (score: number, startedAt: number) => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const { lang, colors, f, t } = useUI();
  const total = QUIZ.length;
  const { index, picked, score, done } = play;
  const scroll = useRef<ScrollViewInstance>(null);

  const q = QUIZ[Math.min(index, total - 1)];

  useEffect(() => {
    if (play.picked != null && !play.done) scrollToEndSoon(scroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (i: number) => {
    if (picked != null) return;
    setPlay(p => ({ ...p, picked: i, score: p.score + (i === q.correct ? 1 : 0) }));
    scrollToEndSoon(scroll);
  };

  const next = () => {
    if (index === total - 1) {
      setPlay(p => ({ ...p, done: true }));
      onFinish(score, play.startedAt);
    } else {
      setPlay(p => ({ ...p, index: p.index + 1, picked: null }));
    }
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const restart = () => {
    setPlay(() => freshQuiz());
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  if (done) {
    const message = score >= 9 ? t('resultHigh') : score >= 6 ? t('resultMid') : t('resultLow');
    return (
      <Screen>
        <TopBar title={t('result')} onBack={onBack} />
        <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: 28, paddingBottom: 56, gap: 12 }}>
          <Text testID="quiz-result-score" style={{ color: colors.text, fontSize: f(44), fontWeight: '700', letterSpacing: -1 }}>
            {score} / {total}
          </Text>
          <Text style={{ color: colors.muted, fontSize: f(17), fontWeight: '600' }}>{fmt.score(lang, score, total)}</Text>
          <Text style={{ color: colors.text, fontSize: f(19), lineHeight: f(28), marginTop: 8, marginBottom: 12 }}>{message}</Text>
          <Button label={t('again')} onPress={restart} testID="quiz-again" />
          <Button label={t('home')} variant="ghost" onPress={onHome} testID="home-link" />
        </ScrollView>
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar title={t('quiz')} onBack={onBack} />
      <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 16 }}>
        <View style={{ gap: 8 }}>
          <Text testID="quiz-progress" style={{ color: colors.muted, fontSize: f(14), fontWeight: '600' }}>
            {fmt.question(lang, index + 1, total)}
          </Text>
          <Progress value={(index + (picked != null ? 1 : 0)) / total} />
        </View>

        <Text testID="quiz-question" style={{ color: colors.text, fontSize: f(22), fontWeight: '600', lineHeight: f(30), letterSpacing: -0.3 }}>
          {pick(q.question, lang)}
        </Text>

        <View style={{ gap: 10 }}>
          {q.options.map((o, i) => {
            const selected = picked === i;
            const locked = picked != null && !selected;
            return (
              <Pressable
                key={i}
                testID={`quiz-option-${i}`}
                accessibilityRole="button"
                accessibilityLabel={pick(o, lang)}
                accessibilityState={{ selected, disabled: picked != null }}
                disabled={picked != null}
                onPress={() => choose(i)}
                style={({ pressed }) => [
                  {
                    minHeight: 56,
                    paddingVertical: 16,
                    paddingHorizontal: 18,
                    borderRadius: 16,
                    borderWidth: selected ? 2 : 1.5,
                    borderColor: selected ? colors.accent : colors.border,
                    backgroundColor: colors.card,
                    justifyContent: 'center',
                  },
                  pressed && { opacity: 0.75, transform: [{ scale: 0.99 }] },
                  locked && { opacity: 0.72 },
                ]}
              >
                <Text style={{ color: colors.text, fontSize: f(17), lineHeight: f(24), fontWeight: '500' }}>{pick(o, lang)}</Text>
              </Pressable>
            );
          })}
        </View>

        {picked != null ? (
          <>
            <FeedbackBlock
              tone={picked === q.correct ? 'good' : 'poor'}
              title={picked === q.correct ? t('correct') : t('wrong')}
              text={pick(q.feedback, lang)}
              testID="quiz-feedback"
            />
            <Button label={index === total - 1 ? t('finish') : t('next')} onPress={next} testID="quiz-next" />
          </>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

/* ---------- Practice (flashcards) ---------- */

export function PracticeScreen({
  topic,
  play,
  setPlay,
  prefs,
  onMark,
  onPracticeDone,
  onMoreDue,
  onBack,
  onHome,
}: {
  topic: string | null;
  play: PracticePlay | null;
  setPlay: (p: PracticePlay | null) => void;
  prefs: Prefs;
  onMark: (cardId: string, mark: CardMark) => void;
  onPracticeDone: (topics: string[], known: number, total: number, startedAt: number) => void;
  onMoreDue: () => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const { lang, colors, f, t } = useUI();
  const scroll = useRef<ScrollViewInstance>(null);

  // Opening practice from a topic starts that round right away and keeps it on disk.
  const derived = topic && !play ? freshPractice(topic, buildQueue(topic, prefs.cards)) : null;
  const active = play ?? derived;

  useEffect(() => {
    if (derived && derived.queue.length > 0) setPlay(derived);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startRound = (id: string | null) => {
    const next = buildQueue(id, prefs.cards);
    if (next.length === 0) return;
    setPlay(freshPractice(id, next));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const mark = (value: CardMark) => {
    if (!active) return;
    const card = CARD_BY_ID[active.queue[active.pos]];
    if (!card) return;
    onMark(card.id, value);
    const known = active.knownCount + (value === 'known' ? 1 : 0);
    if (active.pos + 1 >= active.queue.length) {
      setPlay({ ...active, knownCount: known, answered: active.pos + 1, shown: false, done: true });
      onPracticeDone(
        Array.from(new Set(active.queue.map(cid => CARD_BY_ID[cid].topic))),
        known,
        active.queue.length,
        active.startedAt,
      );
      scroll.current?.scrollTo({ y: 0, animated: false });
    } else {
      setPlay({ ...active, pos: active.pos + 1, shown: false, knownCount: known, answered: active.pos + 1 });
      scroll.current?.scrollTo({ y: 0, animated: false });
    }
  };

  // Ends a round early. The cards answered so far keep their marks and stay saved.
  const endRound = () => {
    if (!active) return;
    setPlay({ ...active, shown: false, done: true, answered: active.pos });
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const knownAll = CARDS.filter(c => prefs.cards[c.id] === 'known').length;

  // 1. Topic picker
  if (!active || active.queue.length === 0) {
    return (
      <Screen>
        <TopBar title={t('practice')} onBack={onBack} />
        <ScrollView testID="practice-list" contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 14 }}>
          <Text style={{ color: colors.muted, fontSize: f(17), lineHeight: f(25) }}>{t('practiceSub')}</Text>
          <Card style={{ gap: 6 }}>
            <Text style={{ color: colors.text, fontSize: f(21), fontWeight: '700', letterSpacing: -0.2 }}>{t('allTopics')}</Text>
            <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('allTopicsSub')}</Text>
            <Text testID="practice-all-known" style={{ color: colors.text, fontSize: f(15), fontWeight: '600', marginTop: 2 }}>
              {fmt.known(lang, knownAll, CARDS.length)}
            </Text>
            <Button label={t('startPractice')} onPress={() => startRound(null)} testID="practice-start-all" style={{ marginTop: 8 }} />
          </Card>
          <SectionLabel>{t('topics')}</SectionLabel>
          {TOPICS.map(tp => {
            const cards = CARDS.filter(c => c.topic === tp.id);
            const known = cards.filter(c => prefs.cards[c.id] === 'known').length;
            const last = prefs.practice[tp.id];
            return (
              <Pressable
                key={tp.id}
                testID={`practice-topic-${tp.id}`}
                accessibilityRole="button"
                accessibilityLabel={`${pick(tp.title, lang)}. ${fmt.known(lang, known, cards.length)}`}
                onPress={() => startRound(tp.id)}
                style={({ pressed }) => [rowStyle(colors), pressed && { opacity: 0.75 }]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ color: colors.text, fontSize: f(17), fontWeight: '600', lineHeight: f(23) }}>{pick(tp.title, lang)}</Text>
                  <Text style={{ color: colors.muted, fontSize: f(14), lineHeight: f(20) }}>
                    {fmt.known(lang, known, cards.length)} · {last ? fmt.until(lang, fmt.dateShort(lang, last)) : t('notYet')}
                  </Text>
                </View>
                <Text style={{ color: colors.accent, fontSize: f(15), fontWeight: '600' }}>{t('practice')}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </Screen>
    );
  }

  // 2. Round summary
  if (active.done) {
    const answeredCount = Math.min(active.answered, active.queue.length);
    const endedEarly = answeredCount < active.queue.length;
    return (
      <Screen>
        <TopBar title={active.due ? t('review') : t('practice')} onBack={onBack} />
        <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: 28, paddingBottom: 56, gap: 14 }}>
          <Text testID="practice-done" style={{ color: colors.text, fontSize: f(28), fontWeight: '700', letterSpacing: -0.4, lineHeight: f(35) }}>
            {endedEarly ? t('roundEndedTitle') : t('practiceDoneTitle')}
          </Text>
          <Text testID="practice-done-line" style={{ color: colors.text, fontSize: f(19), lineHeight: f(28) }}>
            {answeredCount === 0 ? t('roundEndedNone') : fmt.sessionDone(lang, active.knownCount, answeredCount)}
          </Text>
          <Text style={{ color: colors.muted, fontSize: f(17), lineHeight: f(25), marginBottom: 6 }}>{t('practiceDoneBody')}</Text>
          <Button label={t('anotherRound')} onPress={active.due ? onMoreDue : () => startRound(active.topicId)} testID="practice-again" />
          {active.topicId ? (
            <Button label={t('toTopics')} variant="secondary" onPress={() => setPlay(null)} testID="practice-topics" />
          ) : null}
          {active.due ? (
            <Button label={t('review')} variant="secondary" onPress={onBack} testID="practice-review" />
          ) : null}
          <Button label={t('home')} variant="ghost" onPress={onHome} testID="practice-home" />
        </ScrollView>
      </Screen>
    );
  }

  // 3. One card
  const card = CARD_BY_ID[active.queue[active.pos]];
  if (!card) return null;
  const { pos, shown, queue } = active;
  const topicTitle = active.topicId ? pick(getTopic(active.topicId).title, lang) : t('allTopics');

  return (
    <Screen>
      <TopBar title={active.due ? t('review') : topicTitle} onBack={onBack} />
      <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 16 }}>
        <View style={{ gap: 8 }}>
          <Text testID="card-progress" style={{ color: colors.muted, fontSize: f(14), fontWeight: '600' }}>
            {fmt.card(lang, pos + 1, queue.length)}
          </Text>
          <Progress value={(pos + (shown ? 1 : 0)) / queue.length} />
        </View>

        <Card style={{ gap: 14, paddingVertical: 24 }}>
          <SectionLabel>{pick(getTopic(card.topic).title, lang)}</SectionLabel>
          <Text testID="card-front" style={{ color: colors.text, fontSize: f(21), fontWeight: '600', lineHeight: f(29), letterSpacing: -0.2 }}>
            {pick(card.front, lang)}
          </Text>
          {shown ? (
            <View style={{ gap: 8, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 14 }}>
              <Text style={{ color: colors.muted, fontSize: f(13), fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' }}>
                {t('phrasing')}
              </Text>
              <Text testID="card-back" style={{ color: colors.text, fontSize: f(20), lineHeight: f(28) }}>
                {pick(card.back, lang)}
              </Text>
              <Text style={{ color: colors.muted, fontSize: f(13), fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase', marginTop: 6 }}>
                {t('whyTitle')}
              </Text>
              <Text testID="card-why" style={{ color: colors.text, fontSize: f(17), lineHeight: f(25) }}>
                {pick(card.why, lang)}
              </Text>
              <Text testID="card-source" style={{ color: colors.muted, fontSize: f(14), lineHeight: f(20) }}>
                {t('sourceTitle')}: {pick(card.source, lang)}
              </Text>
            </View>
          ) : null}
        </Card>

        {!shown ? (
          <Button label={t('showAnswer')} onPress={() => setPlay({ ...active, shown: true })} testID="card-show" />
        ) : (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Button label={t('againCard')} variant="secondary" onPress={() => mark('again')} testID="card-again" style={{ flexGrow: 1 }} />
            <Button label={t('knewIt')} onPress={() => mark('known')} testID="card-known" style={{ flexGrow: 1 }} />
          </View>
        )}
        {active.due ? (
          <Button label={t('endRound')} variant="ghost" onPress={endRound} testID="card-end" />
        ) : null}
      </ScrollView>
    </Screen>
  );
}

// Review, exam, night reading, progress, saved and settings live in a second file to keep modules small.
export { ExamScreen, NightScreen, ProgressScreen, ReviewScreen, SavedScreen, SettingsScreen, freshExam } from './screensMore';
export type { ExamPlay } from './screensMore';
