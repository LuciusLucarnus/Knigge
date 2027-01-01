export type Lang = 'de' | 'en';
export type L = { de: string; en: string };

export const pick = (l: L, lang: Lang): string => l[lang];

export const T = {
  back: { de: 'Zurück', en: 'Back' },
  settings: { de: 'Einstellungen', en: 'Settings' },
  tagline: {
    de: 'Gute Manieren für die Momente, die zählen.',
    en: 'Good manners for the moments that matter.',
  },
  searchLabel: { de: 'Situationen suchen', en: 'Search situations' },
  searchPlaceholder: {
    de: 'Geschenk, bezahlen',
    en: 'Gift, paying',
  },
  scenes: { de: 'Szenen', en: 'Scenes' },
  play: { de: 'Szene spielen', en: 'Play scene' },
  cheat: { de: 'Spickzettel', en: 'Cheat sheet' },
  topics: { de: 'Themen', en: 'Topics' },
  quiz: { de: 'Quiz', en: 'Quiz' },
  startQuiz: { de: 'Quiz starten', en: 'Start quiz' },
  saved: { de: 'Gemerkt', en: 'Saved' },
  sScene: { de: 'Szene', en: 'Scene' },
  sCheat: { de: 'Spickzettel', en: 'Cheat sheet' },
  sTopic: { de: 'Thema', en: 'Topic' },
  next: { de: 'Weiter', en: 'Continue' },
  finish: { de: 'Abschließen', en: 'Finish' },
  save: { de: 'Merken', en: 'Save' },
  isSaved: { de: 'Gemerkt', en: 'Saved' },
  remove: { de: 'Entfernen', en: 'Remove' },
  cast: { de: 'Wer spricht', en: 'Who is talking' },
  goal: { de: 'Ziel', en: 'Goal' },
  startScene: { de: 'Los geht’s', en: 'Start' },
  introHint: {
    de: 'Du kannst jederzeit zurück oder in den Spickzettel schauen.',
    en: 'You can go back or open the cheat sheet at any time.',
  },
  doneTitle: { de: 'Szene abgeschlossen', en: 'Scene complete' },
  doneBody: {
    de: 'Alle Schritte gespielt. Beim zweiten Mal gehen die Antworten leichter.',
    en: 'All steps played. The answers come easier the second time.',
  },
  again: { de: 'Nochmal spielen', en: 'Play again' },
  home: { de: 'Zur Startseite', en: 'Back to home' },
  verdictGood: { de: 'Das passt gut.', en: 'This works well.' },
  verdictMixed: { de: 'Gemischt.', en: 'Mixed.' },
  verdictPoor: { de: 'Keine gute Idee.', en: 'Not a good idea.' },
  correct: { de: 'Richtig.', en: 'Correct.' },
  wrong: { de: 'Leider nicht.', en: 'Not quite.' },
  result: { de: 'Ergebnis', en: 'Result' },
  resultHigh: {
    de: 'Stark. Du hast ein gutes Gefühl für die Situationen.',
    en: 'Strong. You have a good feel for these situations.',
  },
  resultMid: {
    de: 'Solide. Lies die Spickzettel noch einmal, dann sitzt der Rest.',
    en: 'Solid. Read the cheat sheets once more and the rest will stick.',
  },
  resultLow: {
    de: 'Noch Luft nach oben. Die Szenen und Spickzettel helfen mehr als Auswendiglernen.',
    en: 'Room to grow. The scenes and cheat sheets help more than memorizing.',
  },
  language: { de: 'Sprache', en: 'Language' },
  appearance: { de: 'Darstellung', en: 'Appearance' },
  light: { de: 'Hell', en: 'Light' },
  dark: { de: 'Dunkel', en: 'Dark' },
  system: { de: 'System', en: 'System' },
  textSize: { de: 'Textgröße', en: 'Text size' },
  offlineTitle: { de: 'Offline', en: 'Offline' },
  offlineBody: {
    de: 'Alles bleibt auf diesem Gerät. Keine Konten, keine Werbung, keine Verbindung nötig.',
    en: 'Everything stays on this device. No accounts, no ads, no connection needed.',
  },
  savedEmpty: {
    de: 'Noch nichts gemerkt. Tippe in einer Szene, einem Spickzettel oder Thema auf Merken.',
    en: 'Nothing saved yet. Tap Save in a scene, a cheat sheet or a topic.',
  },
  noResults: {
    de: 'Nichts gefunden. Versuch es mit einem anderen Wort.',
    en: 'Nothing found. Try another word.',
  },
  results: { de: 'Ergebnisse', en: 'Results' },
  favorites: { de: 'Favoriten', en: 'Favourites' },
  fav: { de: 'Favorit', en: 'Favourite' },
  favHint: {
    de: 'Favoriten sind Spickzettel, die oben auf der Startseite stehen.',
    en: 'Favourites are cheat sheets that sit at the top of the home screen.',
  },
  copy: { de: 'Kopieren', en: 'Copy' },
  copied: { de: 'Kopiert', en: 'Copied' },
  copyFailed: { de: 'Nicht kopiert', en: 'Not copied' },
  practice: { de: 'Üben', en: 'Practice' },
  practiceSub: {
    de: 'Karten mit einer Situation und der passenden Formulierung. Was schwerfällt, kommt öfter.',
    en: 'Cards with a situation and the matching phrasing. What is hard comes up more often.',
  },
  startPractice: { de: 'Üben starten', en: 'Start practice' },
  allTopics: { de: 'Alle Themen', en: 'All topics' },
  allTopicsSub: {
    de: '20 gemischte Karten. Schwierige kommen öfter.',
    en: '20 mixed cards. Hard ones come up more often.',
  },
  topicSub: {
    de: '8 Karten. Schwierige kommen öfter.',
    en: '8 cards. Hard ones come up more often.',
  },
  showAnswer: { de: 'Antwort zeigen', en: 'Show answer' },
  knewIt: { de: 'Kann ich', en: 'I know it' },
  againCard: { de: 'Nochmal', en: 'Again' },
  phrasing: { de: 'Formulierung', en: 'Phrasing' },
  notYet: { de: 'Noch nicht geübt', en: 'Not practised yet' },
  practiceDoneTitle: { de: 'Runde fertig', en: 'Round done' },
  practiceDoneBody: {
    de: 'Deine Markierungen sind gespeichert. Schwierige Karten kommen beim nächsten Mal öfter.',
    en: 'Your marks are saved. Hard cards come up more often next time.',
  },
  anotherRound: { de: 'Weitere Runde', en: 'Another round' },
  toTopics: { de: 'Zu den Themen', en: 'Back to topics' },
  progress: { de: 'Fortschritt', en: 'Progress' },
  progressSub: { de: 'Dein Stand. Nichts davon ist eine Pflicht.', en: 'Where you stand. None of this is a duty.' },
  streakTitle: { de: 'Tage mit Übung', en: 'Days with practice' },
  streakZero: { de: 'Heute noch nicht geübt.', en: 'No practice yet today.' },
  streakZeroSub: { de: 'Eine Karte reicht für den Anfang.', en: 'One card is enough to start.' },
  streakSub: { de: 'Eine Karte am Tag hält den Faden.', en: 'One card a day keeps the thread.' },
  todaysPractice: { de: 'Heute geübt.', en: 'Practised today.' },
  nextDay: { de: 'Bis morgen.', en: 'See you tomorrow.' },
  topicProgress: { de: 'Themen', en: 'Topics' },
  sceneOpen: { de: 'Noch offen', en: 'Still open' },
  progressReset: { de: 'Fortschritt', en: 'Progress' },
  resetBody: {
    de: 'Setzt Szenen, Karten, Fachstände, Verlauf, Streak und Quiz-Bestwert zurück. Favoriten und Einstellungen bleiben.',
    en: 'Resets scenes, cards, boxes, history, streak and quiz best score. Favourites and settings stay.',
  },
  resetProgress: { de: 'Fortschritt zurücksetzen', en: 'Reset progress' },
  resetConfirmTitle: { de: 'Fortschritt wirklich zurücksetzen?', en: 'Really reset progress?' },
  resetConfirm: { de: 'Zurücksetzen', en: 'Reset' },
  cancel: { de: 'Abbrechen', en: 'Cancel' },
  resetDone: { de: 'Fortschritt zurückgesetzt.', en: 'Progress reset.' },
  sessionRestored: { de: 'Weiter, wo du aufgehört hast.', en: 'Picking up where you left off.' },
  open: { de: 'Öffnen', en: 'Open' },
  nightRead: { de: 'Nachtlesen', en: 'Night reading' },
  nightSub: {
    de: 'Eine Karte für den Tag und drei für den Abend. Große Schrift, ruhiger Ton.',
    en: 'One card for the day and three for the evening. Large type, calm tone.',
  },
  nightOn: { de: 'An', en: 'On' },
  nightOff: { de: 'Aus', en: 'Off' },
  cardOfDay: { de: 'Karte des Tages', en: 'Card of the day' },
  eveningTitle: { de: 'Abend-Zusammenfassung', en: 'Evening summary' },
  readDaily: { de: 'Karte des Tages lesen', en: 'Read the card of the day' },
  readEvening: { de: 'Drei Karten für den Abend', en: 'Three cards for the evening' },
  nextCard: { de: 'Nächste Karte', en: 'Next card' },
  doneReading: { de: 'Fertig für heute', en: 'Done for today' },
  whyTitle: { de: 'Warum das hilft', en: 'Why this works' },
  sourceTitle: { de: 'Herkunft', en: 'Source' },
  development: { de: 'Entwicklung', en: 'Over time' },
  developmentSub: {
    de: 'Trefferquote der letzten 7 und 30 Tage, gezählte Karten und die letzten Runden.',
    en: 'Hit rate over the last 7 and 30 days, cards answered and recent rounds.',
  },
  hitRateTitle: { de: 'Trefferquote nach Szene', en: 'Hit rate by scene' },
  rate7: { de: '7 Tage', en: '7 days' },
  rate30: { de: '30 Tage', en: '30 days' },
  noData: { de: 'Noch keine Antworten', en: 'No answers yet' },
  activityTitle: { de: 'Antworten pro Tag, letzte 7 Tage', en: 'Answers per day, last 7 days' },
  recentRounds: { de: 'Letzte Runden', en: 'Recent rounds' },
  noRounds: { de: 'Noch keine Runde abgeschlossen.', en: 'No round finished yet.' },
  roundPractice: { de: 'Üben', en: 'Practice' },
  roundQuiz: { de: 'Quiz', en: 'Quiz' },
  roundExam: { de: 'Prüfung', en: 'Exam' },
  review: { de: 'Heute wiederholen', en: 'Review today' },
  reviewSub: {
    de: 'Karten, die heute fällig sind, nach Fach sortiert.',
    en: 'Cards due today, grouped by box.',
  },
  reviewStart: { de: 'Wiederholung starten', en: 'Start review' },
  reviewEmptyTitle: { de: 'Heute nichts fällig', en: 'Nothing due today' },
  reviewLearn: { de: 'Neue Karten lernen', en: 'Learn new cards' },
  reviewGroupNew: { de: 'Neu', en: 'New' },
  endRound: { de: 'Runde beenden', en: 'End round' },
  roundEndedTitle: { de: 'Runde beendet', en: 'Round ended' },
  roundEndedNone: { de: 'Keine Karte beantwortet. Die Runde ist beendet.', en: 'No card answered. The round is ended.' },
  exam: { de: 'Prüfung', en: 'Exam' },
  examSub: {
    de: '20 zufällige Fragen aus allen Themen. Keine Rückmeldung unterwegs, die Auswertung kommt am Ende.',
    en: '20 random questions from all topics. No feedback on the way, results come at the end.',
  },
  startExam: { de: 'Prüfung starten', en: 'Start exam' },
  examResult: { de: 'Auswertung', en: 'Results' },
  examHint: { de: 'Du kannst deine Antwort ändern, bis du weitergehst.', en: 'You can change your answer until you continue.' },
  examFinish: { de: 'Auswerten', en: 'See results' },
  examWrongTitle: { de: 'Falsch beantwortet', en: 'Answered wrong' },
  examAllRight: { de: 'Nichts falsch beantwortet.', en: 'Nothing answered wrong.' },
  examHigh: { de: 'Stark. Die Themen sitzen.', en: 'Strong. The topics sit well.' },
  examMid: {
    de: 'Solide. Die falschen Karten unten lohnen einen zweiten Blick.',
    en: 'Solid. The wrong cards below are worth a second look.',
  },
  examLow: {
    de: 'Noch Luft nach oben. Die falschen Karten unten zeigen, wo du ansetzen kannst.',
    en: 'Room to grow. The wrong cards below show where to start.',
  },
  examAgain: { de: 'Neue Prüfung', en: 'New exam' },
  backupTitle: { de: 'Sicherung', en: 'Backup' },
  backupSub: {
    de: 'Fachstände, Verlauf, Favoriten und Einstellungen als Datei speichern oder aus einer Datei laden.',
    en: 'Save boxes, history, favourites and settings to a file, or load them from a file.',
  },
  backupExport: { de: 'Sicherung exportieren', en: 'Export backup' },
  backupImport: { de: 'Sicherung einlesen', en: 'Import backup' },
  backupSaved: { de: 'Sicherung gespeichert.', en: 'Backup saved.' },
  backupLoaded: { de: 'Sicherung eingelesen.', en: 'Backup loaded.' },
  backupBad: { de: 'Datei nicht gelesen. Bitte eine Knigge-Sicherung wählen.', en: 'File not read. Please choose a Knigge backup.' },
  shareImage: { de: 'Als Bild teilen', en: 'Share as image' },
  shareShared: { de: 'Bild geteilt.', en: 'Image shared.' },
  shareSaved: { de: 'Bild gespeichert.', en: 'Image saved.' },
  shareFailed: { de: 'Bild nicht erstellt.', en: 'Image not created.' },
} satisfies Record<string, L>;

export type TKey = keyof typeof T;

const MONTHS_DE = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const fmt = {
  step: (lang: Lang, i: number, n: number) => (lang === 'de' ? `Schritt ${i} von ${n}` : `Step ${i} of ${n}`),
  question: (lang: Lang, i: number, n: number) => (lang === 'de' ? `Frage ${i} von ${n}` : `Question ${i} of ${n}`),
  card: (lang: Lang, i: number, n: number) => (lang === 'de' ? `Karte ${i} von ${n}` : `Card ${i} of ${n}`),
  score: (lang: Lang, a: number, b: number) =>
    lang === 'de' ? `${a} von ${b} richtig` : `${a} of ${b} correct`,
  savedCount: (lang: Lang, n: number) => (lang === 'de' ? `${n} gemerkt` : `${n} saved`),
  quizSub: (lang: Lang, best: number | null) =>
    best == null
      ? lang === 'de'
        ? 'Zehn Fragen, kurze Antworten.'
        : 'Ten questions, short answers.'
      : lang === 'de'
        ? `Bestwert: ${best} von 10`
        : `Best score: ${best} of 10`,
  dateShort: (lang: Lang, day: string) => {
    const [, m, d] = day.split('-').map(Number);
    if (!m || !d || m < 1 || m > 12) return day;
    return lang === 'de' ? `${d}. ${MONTHS_DE[m - 1]}` : `${d} ${MONTHS_EN[m - 1]}`;
  },
  known: (lang: Lang, known: number, total: number) =>
    lang === 'de' ? `${known} von ${total} Karten sicher` : `${known} of ${total} cards safe`,
  scenesDone: (lang: Lang, done: number, total: number) =>
    lang === 'de' ? `${done} von ${total} Szenen geschafft` : `${done} of ${total} scenes complete`,
  sceneStat: (lang: Lang, count: number, last: string) =>
    count <= 0
      ? ''
      : lang === 'de'
        ? count === 1
          ? `Geschafft, zuletzt ${last}`
          : `${count}× geschafft, zuletzt ${last}`
        : count === 1
          ? `Complete, last ${last}`
          : `Complete ${count} times, last ${last}`,
  until: (lang: Lang, last: string) => (lang === 'de' ? `zuletzt ${last}` : `last ${last}`),
  streak: (lang: Lang, n: number) =>
    lang === 'de' ? (n === 1 ? '1 Tag in Folge' : `${n} Tage in Folge`) : n === 1 ? '1 day in a row' : `${n} days in a row`,
  sessionDone: (lang: Lang, known: number, total: number) =>
    lang === 'de'
      ? `Fertig. ${known} von ${total} ${total === 1 ? 'Karte' : 'Karten'} hast du mit „Kann ich“ markiert.`
      : `Done. You marked ${known} of ${total} ${total === 1 ? 'card' : 'cards'} as “I know it”.`,
  eveningStep: (lang: Lang, i: number, n: number) =>
    lang === 'de' ? `Abend-Zusammenfassung, Karte ${i} von ${n}` : `Evening summary, card ${i} of ${n}`,
  answered: (lang: Lang, n: number) =>
    lang === 'de' ? `Beantwortete Karten insgesamt: ${n}` : `Cards answered in total: ${n}`,
  percent: (lang: Lang, rate: number | null) => (rate == null ? '-' : `${Math.round(rate * 100)} %`),
  duration: (seconds: number) => {
    const s = Math.max(0, Math.round(seconds));
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')} Min.`;
  },
  round: (lang: Lang, r: { at: number; kind: 'practice' | 'quiz' | 'exam'; known: number; total: number; seconds: number }) => {
    const d = new Date(r.at);
    const date = fmt.dateShort(lang, `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    const kind = r.kind === 'quiz' ? T.roundQuiz[lang] : r.kind === 'exam' ? T.roundExam[lang] : T.roundPractice[lang];
    return `${date} · ${kind} · ${r.known}/${r.total} · ${fmt.duration(r.seconds)}`;
  },
  reviewButton: (lang: Lang, n: number) =>
    n <= 0
      ? T.review[lang]
      : lang === 'de'
        ? `Heute wiederholen · ${n === 1 ? '1 Karte' : `${n} Karten`}`
        : `Review today · ${n === 1 ? '1 card' : `${n} cards`}`,
  cardsShort: (lang: Lang, n: number) => (lang === 'de' ? `${n} Karten` : `${n} cards`),
  box: (lang: Lang, n: number) => (lang === 'de' ? `Fach ${n}` : `Box ${n}`),
  everyDays: (lang: Lang, days: number) =>
    lang === 'de' ? (days === 1 ? 'täglich' : `alle ${days} Tage`) : days === 1 ? 'daily' : `every ${days} days`,
  // German short dates already end with a period (13. Jan.), so no second one is added.
  nextDue: (lang: Lang, date: string) => (lang === 'de' ? `Nächste Karte fällig am ${date}` : `Next card due on ${date}.`),
  examScore: (lang: Lang, score: number, total: number, rate: number) => {
    const pct = `${Math.round(rate * 100)} %`;
    return lang === 'de' ? `${score} von ${total} richtig, ${pct}` : `${score} of ${total} correct, ${pct}`;
  },
  weekday: (lang: Lang, day: string) => {
    const [y, m, d] = day.split('-').map(Number);
    const wd = new Date(y, m - 1, d).getDay();
    const de = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    const en = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    return (lang === 'de' ? de : en)[wd];
  },
};
