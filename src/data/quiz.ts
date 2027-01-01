import { L } from '../i18n';

export type QuizQuestion = { id: string; question: L; options: L[]; correct: number; feedback: L };

export const QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    question: { de: 'Wer zahlt beim ersten Kaffee?', en: 'Who pays for the first coffee?' },
    options: [
      { de: 'Ruhig fragen, ob geteilt wird oder du einladen darfst.', en: 'Ask calmly whether to split or whether you may treat.' },
      { de: 'Wer zuerst die Karte zieht, zahlt.', en: 'Whoever gets their card out first pays.' },
      { de: 'Immer der Mann.', en: 'Always the man.' },
    ],
    correct: 0,
    feedback: {
      de: 'Offen fragen ist fair und nimmt den Druck aus der Rechnung.',
      en: 'Asking openly is fair and takes the pressure out of the bill.',
    },
  },
  {
    id: 'q2',
    question: {
      de: 'Die Schwester deiner Partnerin macht einen Witz über sie. Was tust du?',
      en: 'Your partner’s sister makes a joke about her. What do you do?',
    },
    options: [
      { de: 'Mitlachen und locker bleiben.', en: 'Laugh along and stay relaxed.' },
      { de: 'Mit einem Witz über die Schwester kontern.', en: 'Hit back with a joke about the sister.' },
      { de: 'Den Witz ernst rügen.', en: 'Tell her off seriously.' },
    ],
    correct: 0,
    feedback: {
      de: 'Geschwister necken sich. Wer mitlacht und nicht nachtritt, bleibt willkommen.',
      en: 'Siblings tease each other. Laughing along without hitting back keeps you welcome.',
    },
  },
  {
    id: 'q3',
    question: {
      de: 'Was ist das beste Geschenk für die Eltern beim ersten Besuch?',
      en: 'What is the best gift for the parents on your first visit?',
    },
    options: [
      { de: 'Etwas Kleines für den Tisch, mit der Partnerin abgesprochen.', en: 'Something small for the table, agreed with your partner.' },
      { de: 'Eine teure Flasche Wein.', en: 'An expensive bottle of wine.' },
      { de: 'Nichts, du bist Gast.', en: 'Nothing, you are the guest.' },
    ],
    correct: 0,
    feedback: {
      de: 'Klein, abgesprochen, verbrauchbar. So machst du niemandem Druck.',
      en: 'Small, agreed, and used up. That way you put pressure on nobody.',
    },
  },
  {
    id: 'q4',
    question: { de: 'Du willst ein Date absagen. Was ist richtig?', en: 'You want to cancel a date. What is right?' },
    options: [
      { de: 'So früh wie möglich absagen, kurz den Grund nennen und einen neuen Termin vorschlagen.', en: 'Cancel as early as you can, give a short reason and suggest a new date.' },
      { de: 'Kurz vorher absagen, dann ist es nicht so unangenehm.', en: 'Cancel shortly before, so it is less awkward.' },
      { de: 'Einfach nicht auftauchen.', en: 'Just do not show up.' },
    ],
    correct: 0,
    feedback: {
      de: 'Früh absagen gibt der anderen Person Zeit. Ein neuer Vorschlag zeigt, dass es dir ernst ist.',
      en: 'Cancelling early gives the other person time. A new suggestion shows you mean it.',
    },
  },
  {
    id: 'q5',
    question: { de: 'Wann schreibst du nach dem ersten Date?', en: 'When do you write after the first date?' },
    options: [
      { de: 'Am nächsten Tag, kurz und konkret.', en: 'The next day, short and specific.' },
      { de: 'Sofort nach dem Abschied, mit zehn Nachrichten.', en: 'Right after the goodbye, with ten messages.' },
      { de: 'Erst nach einer Woche, damit du nicht bedürftig wirkst.', en: 'After a week, so you do not look needy.' },
    ],
    correct: 0,
    feedback: {
      de: 'Ein Tag Abstand ist angenehm. Konkret heißt: ein Satz, der zu eurem Abend passt.',
      en: 'One day of space feels easy. Specific means one sentence that fits your evening.',
    },
  },
  {
    id: 'q6',
    question: {
      de: 'Dein Handy klingelt beim Essen mit ihren Eltern. Was tust du?',
      en: 'Your phone rings during dinner with their parents. What do you do?',
    },
    options: [
      { de: 'Stummschalten und später zurückrufen.', en: 'Silence it and call back later.' },
      { de: 'Kurz abnehmen und leise sprechen.', en: 'Answer briefly and speak quietly.' },
      { de: 'Auf die Toilette gehen und dort telefonieren.', en: 'Go to the bathroom and talk there.' },
    ],
    correct: 0,
    feedback: {
      de: 'Wer beim Essen nicht ans Handy geht, sagt: Ihr seid mir jetzt wichtig.',
      en: 'Not answering the phone at dinner says: you matter to me right now.',
    },
  },
  {
    id: 'q7',
    question: { de: 'Welches Kompliment ist am besten?', en: 'Which compliment is best?' },
    options: [
      { de: '„Der Pullover steht dir gut, die Farbe passt zu dir.“', en: '“That jumper suits you, the colour works with you.”' },
      { de: '„Du bist die Schönste, die ich kenne.“', en: '“You are the most beautiful person I know.”' },
      { de: '„Du siehst heute echt okay aus.“', en: '“You look really okay today.”' },
    ],
    correct: 0,
    feedback: {
      de: 'Konkret und ehrlich kommt an. Ein Vergleich mit allen anderen klingt nach Schablone.',
      en: 'Specific and honest lands well. A comparison with everyone else sounds like a template.',
    },
  },
  {
    id: 'q8',
    question: {
      de: 'Der Vater fragt, wo du in fünf Jahren sein willst. Was antwortest du?',
      en: 'The father asks where you want to be in five years. What do you say?',
    },
    options: [
      { de: 'Kurz und ehrlich, dann eine Frage zurückstellen.', en: 'Brief and honest, then ask a question back.' },
      { de: 'Einen fertigen Lebensplan vortragen.', en: 'Present a complete life plan.' },
      { de: 'Sagen, dass ihn das nichts angeht.', en: 'Say it is none of his business.' },
    ],
    correct: 0,
    feedback: {
      de: 'Ehrlich und kurz reicht. Die Rückfrage hält das Gespräch in Bewegung.',
      en: 'Honest and brief is enough. The question back keeps the conversation moving.',
    },
  },
  {
    id: 'q9',
    question: {
      de: 'Du lernst die Freunde deiner Partnerin kennen. Was ist der beste Start?',
      en: 'You meet your partner’s friends. What is the best start?',
    },
    options: [
      { de: 'Kurz fragen, wie ihr euch vorstellt, und sich die Namen merken.', en: 'Ask how you will be introduced, and remember the names.' },
      { de: 'Sofort alle umarmen.', en: 'Hug everyone right away.' },
      { de: 'Warten, bis jemand dich anspricht.', en: 'Wait for someone to talk to you.' },
    ],
    correct: 0,
    feedback: {
      de: 'Fragen zeigt Respekt. Namen zu merken ist das Wichtigste.',
      en: 'Asking shows respect. Remembering names matters most.',
    },
  },
  {
    id: 'q10',
    question: {
      de: 'Du sitzt mit verschränkten Armen da und schaust auf den Tisch. Was sendet das?',
      en: 'You sit with your arms crossed and look at the table. What does that signal?',
    },
    options: [
      { de: 'Distanz. Offene Haltung und Blickkontakt wirken freundlicher.', en: 'Distance. An open posture and eye contact look friendlier.' },
      { de: 'Nichts, Körpersprache bedeutet wenig.', en: 'Nothing, body language means little.' },
      { de: 'Stärke und Selbstbewusstsein.', en: 'Strength and confidence.' },
    ],
    correct: 0,
    feedback: {
      de: 'Verschränkte Arme und gesenkter Blick wirken abweisend, auch ohne Absicht.',
      en: 'Crossed arms and a lowered gaze look dismissive, even without meaning to.',
    },
  },
];
