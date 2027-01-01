import React, { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, ScrollViewInstance, Text, View } from 'react-native';
import { fmt, pick } from './i18n';
import { CARDS, CardDef } from './data/cards';
import { SCENES } from './data/scenes';
import { getTopic, TOPICS } from './data/topics';
import { dayKey, Prefs } from './storage';
import { answeredTotal, cardOfDay, dailyCounts, eveningCards, hitRate, recentRounds } from './stats';
import { LEITNER_DAYS, dueGroups, nextDueDay } from './leitner';
import { ExamQuestion, buildExam, gradeExam } from './exam';
import { exportBackup, parseBackup } from './backup';
import { ShareOutcome, shareCardImage } from './share';
import { ScalePref, ThemePref } from './theme';
import { Button, Card, Progress, Screen, SectionLabel, TopBar, useUI } from './ui';
import type { ScreenName } from './screens';

type Go = (s: ScreenName) => void;

// An exam lives in App as well, so a reload brings back the same 20 questions and picks.
export type ExamPlay = {
  qs: ExamQuestion[];
  picks: (number | null)[];
  index: number;
  done: boolean;
  startedAt: number;
};
export const freshExam = (cards: CardDef[]): ExamPlay => {
  const qs = buildExam(cards);
  return { qs, picks: qs.map(() => null), index: 0, done: false, startedAt: Date.now() };
};

const CARD_BY_ID: Record<string, CardDef> = Object.fromEntries(CARDS.map(c => [c.id, c]));

const mutedNote = (colors: { muted: string }, f: (px: number) => number) => ({
  color: colors.muted,
  fontSize: f(15),
  lineHeight: f(21),
});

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

/* ---------- Review today (Leitner) ---------- */

export function ReviewScreen({
  prefs,
  onStart,
  onLearnNew,
  onBack,
}: {
  prefs: Prefs;
  onStart: () => void;
  onLearnNew: () => void;
  onBack: () => void;
}) {
  const { lang, colors, f, t } = useUI();
  const today = dayKey();
  const groups = dueGroups(CARDS, prefs.boxes, today);
  const due = groups.reduce((n, g) => n + g.cards.length, 0);
  const next = nextDueDay(CARDS, prefs.boxes, today);

  return (
    <Screen>
      <TopBar title={t('review')} onBack={onBack} />
      <ScrollView testID="review-scroll" contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 14 }}>
        {due === 0 ? (
          <>
            <Text testID="review-empty" style={{ color: colors.text, fontSize: f(26), fontWeight: '700', lineHeight: f(34), letterSpacing: -0.3 }}>
              {t('reviewEmptyTitle')}
            </Text>
            {next ? (
              <Text testID="review-next" style={{ color: colors.muted, fontSize: f(17), lineHeight: f(25) }}>
                {fmt.nextDue(lang, fmt.dateShort(lang, next))}
              </Text>
            ) : null}
            <Button label={t('reviewLearn')} onPress={onLearnNew} testID="review-learn" style={{ marginTop: 8 }} />
          </>
        ) : (
          <>
            <Text style={{ color: colors.muted, fontSize: f(17), lineHeight: f(25) }}>{t('reviewSub')}</Text>
            <Text testID="review-count" style={{ color: colors.text, fontSize: f(17), fontWeight: '600' }}>
              {fmt.reviewButton(lang, due)}
            </Text>
            {groups.map(g => (
              <View key={g.box} testID={`review-group-${g.box}`} style={{ gap: 8 }}>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                  <SectionLabel>{g.box === 0 ? t('reviewGroupNew') : fmt.box(lang, g.box)}</SectionLabel>
                  <Text style={{ color: colors.muted, fontSize: f(14) }}>
                    {g.box === 0
                      ? fmt.cardsShort(lang, g.cards.length)
                      : `${fmt.cardsShort(lang, g.cards.length)} · ${fmt.everyDays(lang, LEITNER_DAYS[g.box - 1])}`}
                  </Text>
                </View>
                {g.cards.map(c => (
                  <Card key={c.id} style={{ paddingVertical: 12, paddingHorizontal: 16, gap: 3 }}>
                    <Text style={{ color: colors.muted, fontSize: f(12), fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                      {pick(getTopic(c.topic).title, lang)}
                    </Text>
                    <Text style={{ color: colors.text, fontSize: f(17), lineHeight: f(24) }}>{pick(c.front, lang)}</Text>
                  </Card>
                ))}
              </View>
            ))}
            <Button label={t('reviewStart')} onPress={onStart} testID="review-start" style={{ marginTop: 4 }} />
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

/* ---------- Exam ---------- */

export function ExamScreen({
  play,
  setPlay,
  onFinish,
  onBack,
  onHome,
}: {
  play: ExamPlay;
  setPlay: (fn: (p: ExamPlay) => ExamPlay) => void;
  onFinish: (qs: ExamQuestion[], picks: (number | null)[], startedAt: number) => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const { lang, colors, f, t } = useUI();
  const scroll = useRef<ScrollViewInstance>(null);
  const total = play.qs.length;
  const { done } = play;
  const at = Math.min(play.index, Math.max(0, total - 1));
  const q = play.qs[at];
  const picked = play.picks[at] ?? null;
  const card = q ? CARD_BY_ID[q.id] : undefined;

  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [at, done]);

  const choose = (i: number) => {
    if (done) return;
    setPlay(p => {
      const picks = [...p.picks];
      picks[at] = i;
      return { ...p, picks };
    });
  };

  const next = () => {
    if (picked == null) return;
    if (at === total - 1) {
      setPlay(p => ({ ...p, done: true }));
      onFinish(play.qs, play.picks, play.startedAt);
    } else {
      setPlay(p => ({ ...p, index: at + 1 }));
    }
  };

  const restart = () => {
    setPlay(() => freshExam(CARDS));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  if (done || !q || !card) {
    const result = gradeExam(play.qs, play.picks);
    const rate = result.rate ?? 0;
    const message = rate >= 0.9 ? t('examHigh') : rate >= 0.6 ? t('examMid') : t('examLow');
    return (
      <Screen>
        <TopBar title={t('examResult')} onBack={onBack} />
        <ScrollView ref={scroll} testID="exam-result-scroll" contentContainerStyle={{ paddingTop: 24, paddingBottom: 56, gap: 12 }}>
          <Text testID="exam-score" style={{ color: colors.text, fontSize: f(44), fontWeight: '700', letterSpacing: -1 }}>
            {result.score} / {result.total}
          </Text>
          <Text testID="exam-rate" style={{ color: colors.text, fontSize: f(18), fontWeight: '600', lineHeight: f(26) }}>
            {fmt.examScore(lang, result.score, result.total, rate)}
          </Text>
          <Text style={{ color: colors.muted, fontSize: f(17), lineHeight: f(25), marginBottom: 8 }}>{message}</Text>
          <Button label={t('examAgain')} onPress={restart} testID="exam-again" />
          <Button label={t('home')} variant="ghost" onPress={onHome} testID="home-link" />
          <SectionLabel>{t('examWrongTitle')}</SectionLabel>
          {result.wrong.length === 0 ? (
            <Text testID="exam-allright" style={{ color: colors.good, fontSize: f(17), fontWeight: '600' }}>
              {t('examAllRight')}
            </Text>
          ) : (
            result.wrong.map(id => {
              const c = CARD_BY_ID[id];
              if (!c) return null;
              return (
                <Card key={id} testID={`exam-wrong-${id}`} style={{ gap: 6, paddingVertical: 16 }}>
                  <SectionLabel>{pick(getTopic(c.topic).title, lang)}</SectionLabel>
                  <Text style={{ color: colors.text, fontSize: f(18), fontWeight: '600', lineHeight: f(26) }}>{pick(c.front, lang)}</Text>
                  <Text style={{ color: colors.text, fontSize: f(17), lineHeight: f(25) }}>{pick(c.back, lang)}</Text>
                  <Text style={{ color: colors.muted, fontSize: f(15), lineHeight: f(22) }}>{pick(c.why, lang)}</Text>
                </Card>
              );
            })
          )}
        </ScrollView>
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar title={t('exam')} onBack={onBack} />
      <ScrollView ref={scroll} contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 16 }}>
        <View style={{ gap: 8 }}>
          <Text testID="exam-progress" style={{ color: colors.muted, fontSize: f(14), fontWeight: '600' }}>
            {fmt.question(lang, at + 1, total)}
          </Text>
          <Progress value={(at + (picked != null ? 1 : 0)) / total} />
        </View>

        <Text testID="exam-question" style={{ color: colors.text, fontSize: f(22), fontWeight: '600', lineHeight: f(30), letterSpacing: -0.3 }}>
          {pick(card.front, lang)}
        </Text>
        <Text style={{ color: colors.muted, fontSize: f(15), lineHeight: f(22) }}>{t('examHint')}</Text>

        <View style={{ gap: 10 }}>
          {q.opts.map((optId, i) => {
            const opt = CARD_BY_ID[optId];
            if (!opt) return null;
            const selected = picked === i;
            return (
              <Pressable
                key={i}
                testID={`exam-option-${i}`}
                accessibilityRole="button"
                accessibilityLabel={pick(opt.back, lang)}
                accessibilityState={{ selected }}
                onPress={() => choose(i)}
                style={({ pressed }) => [
                  {
                    minHeight: 56,
                    paddingVertical: 16,
                    paddingHorizontal: 18,
                    borderRadius: 16,
                    borderWidth: selected ? 2 : 1.5,
                    borderColor: selected ? colors.accent : colors.border,
                    backgroundColor: selected ? colors.goodBg : colors.card,
                    justifyContent: 'center',
                  },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={{ color: colors.text, fontSize: f(17), lineHeight: f(24), fontWeight: '500' }}>{pick(opt.back, lang)}</Text>
              </Pressable>
            );
          })}
        </View>

        <Button label={at === total - 1 ? t('examFinish') : t('next')} onPress={next} disabled={picked == null} testID="exam-next" />
      </ScrollView>
    </Screen>
  );
}

/* ---------- Night reading ---------- */

export function NightScreen({ mode, onBack }: { mode: 'daily' | 'evening'; onBack: () => void }) {
  const { lang, colors, f, t } = useUI();
  const day = dayKey();
  const cards = mode === 'daily' ? [cardOfDay(CARDS, day)] : eveningCards(CARDS, day);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [shareState, setShareState] = useState<'idle' | 'busy' | ShareOutcome>('idle');
  const card = cards[Math.min(index, cards.length - 1)];
  const last = index >= cards.length - 1;
  const scroll = useRef<ScrollViewInstance>(null);

  const next = () => {
    setShown(false);
    setIndex(i => i + 1);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const onShare = async () => {
    setShareState('busy');
    const out = await shareCardImage(
      {
        topic: pick(getTopic(card.topic).title, lang),
        front: pick(card.front, lang),
        back: pick(card.back, lang),
        why: pick(card.why, lang),
        source: `${t('sourceTitle')}: ${pick(card.source, lang)}`,
        footer: 'Knigge',
      },
      colors,
      `knigge-karte-des-tages-${day}.png`,
    );
    setShareState(out === 'downloaded' ? 'downloaded' : out === 'shared' ? 'shared' : out === 'cancelled' ? 'idle' : 'failed');
  };

  return (
    <Screen>
      <TopBar title={t('nightRead')} onBack={onBack} />
      <ScrollView ref={scroll} testID="night-scroll" contentContainerStyle={{ paddingTop: 24, paddingBottom: 64, gap: 24 }}>
        <Text testID="night-step" style={{ color: colors.muted, fontSize: f(15), fontWeight: '600', letterSpacing: 0.4 }}>
          {mode === 'daily' ? t('cardOfDay') : fmt.eveningStep(lang, index + 1, cards.length)}
        </Text>
        <View style={{ gap: 10 }}>
          <SectionLabel>{pick(getTopic(card.topic).title, lang)}</SectionLabel>
          <Text testID="night-front" style={{ color: colors.text, fontSize: f(26), fontWeight: '500', lineHeight: f(37), letterSpacing: -0.3 }}>
            {pick(card.front, lang)}
          </Text>
        </View>
        {shown ? (
          <View testID="night-answer" style={{ gap: 18 }}>
            <Text testID="night-back" style={{ color: colors.text, fontSize: f(24), fontWeight: '500', lineHeight: f(35), letterSpacing: -0.2 }}>
              {pick(card.back, lang)}
            </Text>
            <View style={{ gap: 6, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 16 }}>
              <Text testID="night-why" style={{ color: colors.muted, fontSize: f(18), lineHeight: f(28) }}>
                {pick(card.why, lang)}
              </Text>
              <Text testID="night-source" style={{ color: colors.muted, fontSize: f(15), lineHeight: f(22) }}>
                {pick(card.source, lang)}
              </Text>
            </View>
          </View>
        ) : (
          <Button label={t('showAnswer')} onPress={() => setShown(true)} testID="night-show" />
        )}
        {mode === 'daily' && shown ? (
          <>
            <Button
              label={t('shareImage')}
              variant="secondary"
              onPress={onShare}
              disabled={shareState === 'busy'}
              testID="night-share"
            />
            {shareState !== 'idle' && shareState !== 'busy' ? (
              <Text
                testID="night-share-msg"
                style={{ color: shareState === 'failed' ? colors.bad : colors.good, fontSize: f(16), fontWeight: '600' }}
              >
                {shareState === 'shared' ? t('shareShared') : shareState === 'downloaded' ? t('shareSaved') : t('shareFailed')}
              </Text>
            ) : null}
          </>
        ) : null}
        {shown && !last ? <Button label={t('nextCard')} onPress={next} testID="night-next" /> : null}
        {shown && last ? <Button label={t('doneReading')} variant="secondary" onPress={onBack} testID="night-done" /> : null}
      </ScrollView>
    </Screen>
  );
}

/* ---------- Progress ---------- */

export function ProgressScreen({ prefs, go, onBack }: { prefs: Prefs; go: Go; onBack: () => void }) {
  const { lang, colors, f, t } = useUI();
  const scenesDone = SCENES.filter(sc => (prefs.scenes[sc.id]?.count ?? 0) > 0).length;
  const knownAll = CARDS.filter(c => prefs.cards[c.id] === 'known').length;
  const today = dayKey();
  const streak = prefs.streak;
  const [now] = useState(() => Date.now());
  const activity = dailyCounts(prefs.answers, 7, now);
  const maxActivity = Math.max(1, ...activity.map(d => d.count));
  const rounds = recentRounds(prefs.rounds, 5);

  return (
    <Screen>
      <TopBar title={t('progress')} onBack={onBack} />
      <ScrollView testID="progress-scroll" contentContainerStyle={{ paddingTop: 8, paddingBottom: 56, gap: 14 }}>
        <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('progressSub')}</Text>

        <Card style={{ gap: 8 }}>
          <SectionLabel>{t('streakTitle')}</SectionLabel>
          {streak.count > 0 ? (
            <>
              <Text testID="progress-streak" style={{ color: colors.text, fontSize: f(40), fontWeight: '700', letterSpacing: -1, lineHeight: f(46) }}>
                {streak.count}
              </Text>
              <Text testID="progress-streak-label" style={{ color: colors.text, fontSize: f(18), fontWeight: '600' }}>
                {fmt.streak(lang, streak.count)}
              </Text>
              <Text style={mutedNote(colors, f)}>{streak.last === today ? t('todaysPractice') : t('streakSub')}</Text>
            </>
          ) : (
            <>
              <Text testID="progress-streak" style={{ color: colors.text, fontSize: f(21), fontWeight: '600', lineHeight: f(29) }}>
                {t('streakZero')}
              </Text>
              <Text style={mutedNote(colors, f)}>{t('streakZeroSub')}</Text>
            </>
          )}
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 6 }} />
          <Text testID="progress-scenes-line" style={{ color: colors.text, fontSize: f(17), lineHeight: f(24) }}>
            {fmt.scenesDone(lang, scenesDone, SCENES.length)}
          </Text>
          <Text testID="progress-cards-line" style={{ color: colors.text, fontSize: f(17), lineHeight: f(24) }}>
            {fmt.known(lang, knownAll, CARDS.length)}
          </Text>
        </Card>

        <SectionLabel>{t('development')}</SectionLabel>
        <Card style={{ gap: 14 }}>
          <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('developmentSub')}</Text>
          <Text testID="dev-answered" style={{ color: colors.text, fontSize: f(17), fontWeight: '600', lineHeight: f(24) }}>
            {fmt.answered(lang, answeredTotal(prefs.answers))}
          </Text>
          <View style={{ gap: 8 }}>
            <Text style={{ color: colors.muted, fontSize: f(13), fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' }}>
              {t('activityTitle')}
            </Text>
            <View testID="dev-activity" style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6 }}>
              {activity.map(d => (
                <View key={d.day} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
                  <View
                    testID={`dev-day-${d.day}`}
                    style={{
                      width: '100%',
                      maxWidth: 24,
                      height: Math.max(3, Math.round((d.count / maxActivity) * 36)),
                      borderRadius: 4,
                      backgroundColor: d.count > 0 ? colors.accent : colors.border,
                    }}
                  />
                  <Text style={{ color: colors.muted, fontSize: f(12) }}>{fmt.weekday(lang, d.day)}</Text>
                </View>
              ))}
            </View>
          </View>
        </Card>

        <Card style={{ gap: 12 }}>
          <Text style={{ color: colors.muted, fontSize: f(13), fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' }}>
            {t('hitRateTitle')}
          </Text>
          {SCENES.map(sc => {
            const r7 = hitRate(prefs.answers, sc.id, 7, now);
            const r30 = hitRate(prefs.answers, sc.id, 30, now);
            const rows = [
              { key: '7', label: t('rate7'), r: r7 },
              { key: '30', label: t('rate30'), r: r30 },
            ];
            return (
              <View key={sc.id} testID={`dev-scene-${sc.id}`} style={{ gap: 5 }}>
                <Text style={{ color: colors.text, fontSize: f(16), fontWeight: '600', lineHeight: f(22) }}>{pick(sc.title, lang)}</Text>
                {rows.map(row => {
                  const rate = row.r.rate;
                  const fill = rate == null ? 0 : Math.round(rate * 100);
                  return (
                    <View key={row.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <Text style={{ color: colors.muted, fontSize: f(13), width: f(50) }}>{row.label}</Text>
                      <View style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: colors.border, overflow: 'hidden' }}>
                        <View
                          testID={`dev-bar-${row.key}-${sc.id}`}
                          style={{
                            height: 8,
                            width: `${fill}%`,
                            borderRadius: 4,
                            backgroundColor: rate == null ? 'transparent' : rate >= 0.8 ? colors.good : rate >= 0.5 ? colors.accent : colors.mixed,
                          }}
                        />
                      </View>
                      <Text testID={`dev-${row.key}-${sc.id}`} style={{ color: colors.text, fontSize: f(13), fontWeight: '600', width: f(48), textAlign: 'right' }}>
                        {fmt.percent(lang, rate)}
                      </Text>
                    </View>
                  );
                })}
              </View>
            );
          })}
        </Card>

        <Card style={{ gap: 10 }}>
          <Text style={{ color: colors.muted, fontSize: f(13), fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' }}>
            {t('recentRounds')}
          </Text>
          {rounds.length === 0 ? (
            <Text testID="dev-rounds-empty" style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>
              {t('noRounds')}
            </Text>
          ) : (
            rounds.map((r, i) => (
              <View key={`${r.at}-${i}`} style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
                <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: colors.accent, marginTop: f(9) }} />
                <Text testID={`dev-round-${i}`} style={{ flex: 1, color: colors.text, fontSize: f(15), lineHeight: f(22) }}>
                  {fmt.round(lang, r)}
                </Text>
              </View>
            ))
          )}
        </Card>

        <SectionLabel>{t('scenes')}</SectionLabel>
        {SCENES.map(sc => {
          const stat = prefs.scenes[sc.id];
          const done = (stat?.count ?? 0) > 0;
          return (
            <Pressable
              key={sc.id}
              testID={`progress-scene-${sc.id}`}
              accessibilityRole="button"
              accessibilityLabel={pick(sc.title, lang)}
              onPress={() => go({ name: 'scene', id: sc.id })}
              style={({ pressed }) => [rowStyle(colors), pressed && { opacity: 0.75 }]}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ color: colors.text, fontSize: f(17), fontWeight: '600', lineHeight: f(23) }}>{pick(sc.title, lang)}</Text>
                <Text style={{ color: done ? colors.good : colors.muted, fontSize: f(14), lineHeight: f(20), fontWeight: done ? '600' : '400' }}>
                  {done && stat ? fmt.sceneStat(lang, stat.count, fmt.dateShort(lang, stat.last)) : t('sceneOpen')}
                </Text>
              </View>
              <Text style={{ color: colors.accent, fontSize: f(15), fontWeight: '600' }}>{t('play')}</Text>
            </Pressable>
          );
        })}

        <SectionLabel>{t('topicProgress')}</SectionLabel>
        {TOPICS.map(tp => {
          const cards = CARDS.filter(c => c.topic === tp.id);
          const known = cards.filter(c => prefs.cards[c.id] === 'known').length;
          const last = prefs.practice[tp.id];
          return (
            <Pressable
              key={tp.id}
              testID={`progress-topic-${tp.id}`}
              accessibilityRole="button"
              accessibilityLabel={pick(tp.title, lang)}
              onPress={() => go({ name: 'practice', topic: tp.id })}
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

/* ---------- Saved ---------- */

export function SavedScreen({
  prefs,
  onToggleSave,
  go,
  onBack,
}: {
  prefs: Prefs;
  onToggleSave: (key: string) => void;
  go: Go;
  onBack: () => void;
}) {
  const { lang, colors, f, t } = useUI();

  const item = (key: string): { type: string; title: string; open: () => void } | null => {
    const [kind, id] = key.split(':');
    if (kind === 'scene') {
      const sc = SCENES.find(s => s.id === id);
      return sc ? { type: t('sScene'), title: pick(sc.title, lang), open: () => go({ name: 'scene', id: sc.id }) } : null;
    }
    if (kind === 'cheat') {
      const sc = SCENES.find(s => s.id === id);
      return sc ? { type: t('sCheat'), title: pick(sc.title, lang), open: () => go({ name: 'cheat', id: sc.id }) } : null;
    }
    if (kind === 'topic') {
      const tp = TOPICS.find(x => x.id === id);
      return tp ? { type: t('sTopic'), title: pick(tp.title, lang), open: () => go({ name: 'topic', id: tp.id }) } : null;
    }
    return null;
  };

  const entries = prefs.saved.map(k => ({ key: k, data: item(k) })).filter(e => e.data != null);

  return (
    <Screen>
      <TopBar title={t('saved')} onBack={onBack} />
      <ScrollView testID="saved-scroll" contentContainerStyle={{ paddingTop: 12, paddingBottom: 56, gap: 10 }}>
        {entries.length === 0 ? (
          <Text testID="saved-empty" style={{ color: colors.muted, fontSize: f(17), lineHeight: f(25) }}>
            {t('savedEmpty')}
          </Text>
        ) : (
          entries.map(({ key, data }) => (
            <View
              key={key}
              style={{
                backgroundColor: colors.card,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: colors.border,
                paddingLeft: 16,
                paddingRight: 8,
                paddingVertical: 8,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Pressable
                testID={`saved-open-${key}`}
                accessibilityRole="button"
                accessibilityLabel={data!.title}
                onPress={data!.open}
                style={({ pressed }) => [{ flex: 1, minHeight: 48, justifyContent: 'center', gap: 2, paddingVertical: 6 }, pressed && { opacity: 0.6 }]}
              >
                <Text style={{ color: colors.muted, fontSize: f(12), fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                  {data!.type}
                </Text>
                <Text style={{ color: colors.text, fontSize: f(17), fontWeight: '600', lineHeight: f(23) }}>{data!.title}</Text>
              </Pressable>
              <Pressable
                testID={`saved-remove-${key}`}
                accessibilityRole="button"
                accessibilityLabel={t('remove')}
                onPress={() => onToggleSave(key)}
                style={({ pressed }) => [
                  { minHeight: 48, paddingHorizontal: 12, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
                  pressed && { opacity: 0.6 },
                ]}
              >
                <Text style={{ color: colors.bad, fontSize: f(15), fontWeight: '600' }}>{t('remove')}</Text>
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

/* ---------- Settings ---------- */

function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  testPrefix,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  testPrefix: string;
}) {
  const { colors, f } = useUI();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {options.map(o => {
        const active = o.value === value;
        return (
          <Pressable
            key={String(o.value)}
            testID={`${testPrefix}-${o.value}`}
            accessibilityRole="button"
            accessibilityLabel={o.label}
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o.value)}
            style={({ pressed }) => [
              {
                flexGrow: 1,
                minHeight: 48,
                paddingHorizontal: 14,
                paddingVertical: 10,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: active ? colors.accent : colors.border,
                backgroundColor: active ? colors.accent : colors.bg,
                alignItems: 'center',
                justifyContent: 'center',
              },
              pressed && { opacity: 0.75 },
            ]}
          >
            <Text style={{ color: active ? colors.onAccent : colors.text, fontSize: f(16), fontWeight: '600', textAlign: 'center' }}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function SettingsScreen({
  prefs,
  setPrefs,
  onBack,
}: {
  prefs: Prefs;
  setPrefs: (fn: (p: Prefs) => Prefs) => void;
  onBack: () => void;
}) {
  const { colors, f, t } = useUI();
  const [confirmReset, setConfirmReset] = useState(false);
  const [justReset, setJustReset] = useState(false);
  const [backupMsg, setBackupMsg] = useState<'idle' | 'exported' | 'imported' | 'bad'>('idle');
  const fileRef = useRef<HTMLInputElement | null>(null);

  // Hidden file field for reading a backup on web.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.id = 'knigge-backup-input';
    input.style.position = 'fixed';
    input.style.left = '-9999px';
    input.setAttribute('aria-hidden', 'true');
    const onChange = () => {
      const file = input.files && input.files.length > 0 ? input.files[0] : null;
      input.value = '';
      if (!file) return;
      file
        .text()
        .then(text => {
          const res = parseBackup(text);
          if (res.ok) {
            setPrefs(() => res.prefs);
            setBackupMsg('imported');
          } else {
            setBackupMsg('bad');
          }
        })
        .catch(() => setBackupMsg('bad'));
    };
    input.addEventListener('change', onChange);
    document.body.appendChild(input);
    fileRef.current = input;
    return () => {
      input.removeEventListener('change', onChange);
      input.remove();
      fileRef.current = null;
    };
  }, [setPrefs]);

  const onExport = () => {
    const ok = exportBackup(prefs, Date.now(), `knigge-sicherung-${dayKey()}.json`);
    setBackupMsg(ok ? 'exported' : 'bad');
  };

  const resetProgress = () => {
    setPrefs(p => ({
      ...p,
      quizBest: null,
      cards: {},
      boxes: {},
      scenes: {},
      practice: {},
      streak: { last: null, count: 0 },
      answers: [],
      rounds: [],
    }));
    setConfirmReset(false);
    setJustReset(true);
  };

  return (
    <Screen>
      <TopBar title={t('settings')} onBack={onBack} />
      <ScrollView contentContainerStyle={{ paddingTop: 12, paddingBottom: 56, gap: 14 }}>
        <Card style={{ gap: 10 }}>
          <SectionLabel>{t('language')}</SectionLabel>
          <Segmented
            value={prefs.lang}
            onChange={v => setPrefs(p => ({ ...p, lang: v }))}
            testPrefix="set-lang"
            options={[
              { value: 'de', label: 'Deutsch' },
              { value: 'en', label: 'English' },
            ]}
          />
        </Card>

        <Card style={{ gap: 10 }}>
          <SectionLabel>{t('appearance')}</SectionLabel>
          <Segmented<ThemePref>
            value={prefs.theme}
            onChange={v => setPrefs(p => ({ ...p, theme: v }))}
            testPrefix="set-theme"
            options={[
              { value: 'light', label: t('light') },
              { value: 'dark', label: t('dark') },
              { value: 'system', label: t('system') },
            ]}
          />
        </Card>

        <Card style={{ gap: 10 }}>
          <SectionLabel>{t('textSize')}</SectionLabel>
          <Segmented<ScalePref>
            value={prefs.scale}
            onChange={v => setPrefs(p => ({ ...p, scale: v }))}
            testPrefix="set-scale"
            options={[
              { value: 1, label: '100 %' },
              { value: 1.5, label: '150 %' },
            ]}
          />
        </Card>

        <Card style={{ gap: 10 }}>
          <SectionLabel>{t('nightRead')}</SectionLabel>
          <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('nightSub')}</Text>
          <Segmented
            value={prefs.nightRead ? 'on' : 'off'}
            onChange={v => setPrefs(p => ({ ...p, nightRead: v === 'on' }))}
            testPrefix="set-nightread"
            options={[
              { value: 'on', label: t('nightOn') },
              { value: 'off', label: t('nightOff') },
            ]}
          />
        </Card>

        <Card style={{ gap: 10 }}>
          <SectionLabel>{t('backupTitle')}</SectionLabel>
          <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('backupSub')}</Text>
          <Button label={t('backupExport')} variant="secondary" onPress={onExport} testID="backup-export" />
          <Button
            label={t('backupImport')}
            variant="secondary"
            onPress={() => fileRef.current?.click()}
            testID="backup-import"
          />
          {backupMsg !== 'idle' ? (
            <Text
              testID="backup-msg"
              style={{ color: backupMsg === 'bad' ? colors.bad : colors.good, fontSize: f(16), fontWeight: '600', lineHeight: f(23) }}
            >
              {backupMsg === 'exported' ? t('backupSaved') : backupMsg === 'imported' ? t('backupLoaded') : t('backupBad')}
            </Text>
          ) : null}
        </Card>

        <Card style={{ gap: 8 }}>
          <SectionLabel>{t('progressReset')}</SectionLabel>
          <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('resetBody')}</Text>
          {justReset && !confirmReset ? (
            <Text testID="reset-done" style={{ color: colors.good, fontSize: f(16), fontWeight: '600' }}>
              {t('resetDone')}
            </Text>
          ) : null}
          {!confirmReset ? (
            <Button
              label={t('resetProgress')}
              variant="secondary"
              onPress={() => {
                setJustReset(false);
                setConfirmReset(true);
              }}
              testID="reset-progress"
              style={{ marginTop: 4 }}
            />
          ) : (
            <View testID="reset-confirm" style={{ gap: 10, marginTop: 4 }}>
              <Text style={{ color: colors.text, fontSize: f(17), fontWeight: '600', lineHeight: f(24) }}>{t('resetConfirmTitle')}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                <Button label={t('cancel')} variant="secondary" onPress={() => setConfirmReset(false)} testID="reset-cancel" style={{ flexGrow: 1 }} />
                <Button label={t('resetConfirm')} variant="danger" onPress={resetProgress} testID="reset-confirm-yes" style={{ flexGrow: 1 }} />
              </View>
            </View>
          )}
        </Card>

        <Card style={{ gap: 6 }}>
          <Text style={{ color: colors.text, fontSize: f(17), fontWeight: '700' }}>{t('offlineTitle')}</Text>
          <Text style={{ color: colors.muted, fontSize: f(16), lineHeight: f(23) }}>{t('offlineBody')}</Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}
