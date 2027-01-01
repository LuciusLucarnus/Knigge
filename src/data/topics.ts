import { L } from '../i18n';

export type Topic = { id: string; title: L; summary: L; tips: L[] };

export const TOPICS: Topic[] = [
  {
    id: 'gift',
    title: { de: 'Geschenke', en: 'Gift ideas' },
    summary: { de: 'Klein, abgesprochen, verbrauchbar.', en: 'Small, agreed on, and used up.' },
    tips: [
      { de: 'Für die Eltern: Blumen, eine Pflanze, ein Nachtisch oder guter Kaffee.', en: 'For the parents: flowers, a plant, a dessert or good coffee.' },
      { de: 'Frag vorher deine Partnerin, was die Familie mag.', en: 'Ask your partner first what the family likes.' },
      { de: 'Kein Alkohol, wenn du nicht weißt, ob getrunken wird.', en: 'No alcohol if you do not know whether they drink.' },
      { de: 'Zum ersten Date bringst du nichts mit. Deine Zeit reicht.', en: 'For a first date you bring nothing. Your time is enough.' },
      { de: 'Für Geschwister: Snacks, Getränke oder ein Spiel.', en: 'For siblings: snacks, drinks or a game.' },
    ],
  },
  {
    id: 'smalltalk',
    title: { de: 'Small Talk', en: 'Small talk' },
    summary: { de: 'Fragen, die leicht zu beantworten sind.', en: 'Questions that are easy to answer.' },
    tips: [
      { de: 'Woher kommst du?', en: 'Where are you from?' },
      { de: 'Was hat deine Woche schön gemacht?', en: 'What made your week good?' },
      { de: 'Was machst du gern am Wochenende?', en: 'What do you like doing at the weekend?' },
      { de: 'Erzähl nach der Antwort kurz von dir.', en: 'After their answer, tell a short bit about yourself.' },
      { de: 'Frag nicht nach Gehalt, Ex oder Familienstreit.', en: 'Do not ask about salary, exes or family fights.' },
    ],
  },
  {
    id: 'table',
    title: { de: 'Tischmanieren', en: 'Table manners' },
    summary: { de: 'Warten, bis alle Essen haben.', en: 'Wait until everyone has food.' },
    tips: [
      { de: 'Warten, bis alle Essen haben, dann anfangen.', en: 'Wait until everyone has food, then start.' },
      { de: 'Handy weg, Ellenbogen runter.', en: 'Phone away, elbows off the table.' },
      { de: 'Nicht mit vollem Mund sprechen.', en: 'Do not talk with your mouth full.' },
      { de: 'Bitte und Danke gehören zum Gastgeber.', en: 'Please and thank you go to your hosts.' },
      { de: 'Probier, was du bekommst. Ablehnen kurz und freundlich begründen.', en: 'Try what you are given. If you decline, give a short, kind reason.' },
    ],
  },
  {
    id: 'phone',
    title: { de: 'Handy beim Essen', en: 'Phone at meals' },
    summary: { de: 'Weglegen sagt mehr als wegschauen.', en: 'Putting it away says more than looking away.' },
    tips: [
      { de: 'Lautlos oder ganz aus.', en: 'Silent or off.' },
      { de: 'Nicht auf den Tisch, sondern in die Tasche.', en: 'Not on the table, in your pocket.' },
      { de: 'Wenn es wichtig ist: kurz entschuldigen und rausgehen.', en: 'If it is important: excuse yourself briefly and step out.' },
      { de: 'Kein heimliches Scrollen unter dem Tisch.', en: 'No secret scrolling under the table.' },
      { de: 'Beim Date: lieber öfter aufschauen.', en: 'On a date: look up more often.' },
    ],
  },
  {
    id: 'friends',
    title: { de: 'Freunde treffen', en: 'Meeting the friends' },
    summary: { de: 'Frag, wie du vorgestellt wirst.', en: 'Ask how you will be introduced.' },
    tips: [
      { de: 'Frag deine Partnerin vorher, wie du vorgestellt wirst.', en: 'Ask your partner beforehand how you will be introduced.' },
      { de: 'Namen merken. Beim ersten Mal darfst du nachfragen.', en: 'Remember names. The first time, you may ask again.' },
      { de: 'Lass die anderen das Tempo vorgeben.', en: 'Let the others set the pace.' },
      { de: 'Ein Getränk ausgeben ist nett, kein Muss.', en: 'Buying a drink is kind, not a must.' },
      { de: 'Frag nach Geschichten, die sie mit deiner Partnerin teilen.', en: 'Ask about stories they share with your partner.' },
    ],
  },
  {
    id: 'firstmessage',
    title: { de: 'Erste Nachricht', en: 'First message' },
    summary: { de: 'Kurz, konkret, ohne Spielchen.', en: 'Short, specific, no games.' },
    tips: [
      { de: 'Ein Satz, der sich auf ihr Profil bezieht, plus eine Frage.', en: 'One sentence about their profile, plus a question.' },
      { de: 'Kein „Hey“ ohne Inhalt.', en: 'No “Hey” without anything else.' },
      { de: 'Antworte in deinem Tempo, nicht nach Plan.', en: 'Reply at your own pace, not by a plan.' },
      { de: 'Nach ein paar Nachrichten: konkreter Vorschlag für ein Treffen.', en: 'After a few messages: a concrete idea for a meeting.' },
      { de: 'Ein Kompliment reicht. Zehn wirken wie eine Schablone.', en: 'One compliment is enough. Ten look like a template.' },
    ],
  },
  {
    id: 'cancel',
    title: { de: 'Date absagen', en: 'Cancelling a date' },
    summary: { de: 'Früh, kurz, ehrlich.', en: 'Early, short, honest.' },
    tips: [
      { de: 'Sag früh ab, nicht eine Stunde vorher.', en: 'Cancel early, not an hour before.' },
      { de: 'Nenne kurz den Grund, ohne Roman.', en: 'Give a short reason, no long story.' },
      { de: 'Wenn du willst, schlag einen neuen Termin vor.', en: 'If you want, suggest a new date.' },
      { de: 'Keine erfundene Krankheit. Ein einfaches „Es passt nicht“ ist genug.', en: 'No made-up illness. A simple “It does not work for me” is enough.' },
      { de: 'Ein Nein darf ein Nein sein. Niemand schuldet ein Date.', en: 'A no can be a no. Nobody owes anyone a date.' },
    ],
  },
  {
    id: 'paying',
    title: { de: 'Bezahlen', en: 'Paying' },
    summary: { de: 'Ruhig fragen, nicht heimlich zahlen.', en: 'Ask calmly, do not pay in secret.' },
    tips: [
      { de: 'Offen fragen: teilen oder einladen?', en: 'Ask openly: split or treat?' },
      { de: 'Nicht heimlich zahlen. Die andere Person soll Nein sagen dürfen.', en: 'Do not pay in secret. The other person should be able to say no.' },
      { de: 'Karte oder Bargeld dabeihaben.', en: 'Have a card or cash with you.' },
      { de: 'Bei den Eltern: Du bist Gast, sie zahlen.', en: 'With the parents: you are the guest, they pay.' },
      { de: 'Bei Geschwistern: abwechseln.', en: 'With siblings: take turns.' },
    ],
  },
  {
    id: 'compliments',
    title: { de: 'Komplimente', en: 'Complimenting' },
    summary: { de: 'Konkret und ehrlich kommt an.', en: 'Specific and honest lands well.' },
    tips: [
      { de: 'Konkret statt allgemein: die Farbe, das Lachen, eine gute Frage.', en: 'Specific instead of general: the colour, the laugh, a good question.' },
      { de: 'Nur meinen, was du sagst.', en: 'Only say what you mean.' },
      { de: 'Nicht auf den Körper reduzieren.', en: 'Do not reduce it to their body.' },
      { de: 'Ein Kompliment pro Treffen reicht.', en: 'One compliment per meeting is enough.' },
      { de: 'Kein Vergleich mit anderen.', en: 'No comparison with others.' },
    ],
  },
  {
    id: 'body',
    title: { de: 'Körpersprache', en: 'Body language' },
    summary: { de: 'Offen sitzen, Blick halten, Handy weg.', en: 'Sit open, keep eye contact, phone away.' },
    tips: [
      { de: 'Offene Arme, Hände sichtbar.', en: 'Open arms, hands visible.' },
      { de: 'Blickkontakt halten, ab und zu kurz wegschauen.', en: 'Keep eye contact, look away briefly now and then.' },
      { de: 'Nicht auf die Uhr oder aufs Handy schauen.', en: 'Do not look at your watch or your phone.' },
      { de: 'Dem anderen zugewandt sitzen.', en: 'Sit turned toward the other person.' },
      { de: 'Beim Begrüßen und Abschied lächeln.', en: 'Smile when you greet and when you say goodbye.' },
    ],
  },
  {
    id: 'parentsjob',
    title: { de: 'Job und Zukunft', en: 'Job and future' },
    summary: { de: 'Kurz und ehrlich, dann zurückfragen.', en: 'Brief and honest, then ask back.' },
    tips: [
      { de: 'Kurz und ehrlich antworten.', en: 'Answer briefly and honestly.' },
      { de: 'Keine großen Pläne versprechen, die du nicht hast.', en: 'Do not promise big plans you do not have.' },
      { de: 'Frag zurück: „Und Sie?“', en: 'Ask back: “And you?”' },
      { de: 'Der Beruf ist nicht die ganze Person.', en: 'A job is not the whole person.' },
      { de: 'Wenn du gerade suchst: ein Satz, was du suchst.', en: 'If you are looking right now: one sentence about what you want.' },
    ],
  },
  {
    id: 'siblingjokes',
    title: { de: 'Witze der Geschwister', en: 'Siblings’ jokes' },
    summary: { de: 'Mitlachen, nicht nachtreten.', en: 'Laugh along, do not hit back.' },
    tips: [
      { de: 'Mitlachen, wenn es witzig ist.', en: 'Laugh if it is funny.' },
      { de: 'Nicht auf dieselbe Art zurückschießen.', en: 'Do not fire back the same way.' },
      { de: 'Deine Partnerin nicht schlechtmachen.', en: 'Do not join in putting your partner down.' },
      { de: 'Wenn es verletzt: ruhig sagen, dass es genug ist.', en: 'If it hurts: say calmly that it is enough.' },
      { de: 'Zwischen Geschwistern sind Witze oft Zuneigung. Du musst nicht Partei ergreifen.', en: 'Between siblings, jokes are often affection. You do not have to pick a side.' },
    ],
  },
  {
    id: 'ending',
    title: { de: 'Gespräch beenden', en: 'Ending a conversation' },
    summary: { de: 'Klar, freundlich und ohne Ausrede.', en: 'Clear, kind and without an excuse.' },
    tips: [
      { de: 'Sag kurz, warum du gehst, und bedanke dich für das Gespräch.', en: 'Say briefly why you are leaving and thank the other person for the talk.' },
      { de: 'Ein „Ich muss langsam los“ ist genug. Du schuldest keine Geschichte.', en: 'An “I have to head off” is enough. You owe no story.' },
      { de: 'Kündige das Ende vorher an, statt mitten im Satz aufzustehen.', en: 'Signal the end first instead of standing up mid-sentence.' },
      { de: 'Am Telefon: fass das Ergebnis zusammen und frag, ob noch etwas offen ist.', en: 'On the phone: sum up the result and ask whether anything is still open.' },
      { de: 'Verabschiede dich von allen, nicht nur von der Person gegenüber.', en: 'Say goodbye to everyone, not only to the person facing you.' },
    ],
  },
  {
    id: 'hostgift',
    title: { de: 'Gastgeschenk', en: 'Host gift' },
    summary: { de: 'Klein, verbrauchbar, zum Anlass passend.', en: 'Small, usable up, and right for the occasion.' },
    tips: [
      { de: 'Fürs Abendessen: Blumen, Wein, Nachtisch oder Frühstücksgebäck.', en: 'For dinner: flowers, wine, dessert or pastries for breakfast.' },
      { de: 'Fürs Wochenende: etwas für den Tisch, das alle teilen können.', en: 'For a weekend stay: something for the table that everyone can share.' },
      { de: 'Frag vorher, ob du etwas mitbringen sollst. So triffst du den Geschmack.', en: 'Ask beforehand whether to bring something. That way you match their taste.' },
      { de: 'Ein Gastgeschenk braucht keine Gegengabe. Ein Dankeschön am Tag danach genügt.', en: 'A host gift needs no gift in return. A thank-you the next day is enough.' },
      { de: 'Nichts, was Aufwand macht. Der Abend gehört dem Gastgeber, nicht dem Geschenk.', en: 'Nothing that creates work. The evening belongs to the host, not the gift.' },
    ],
  },
  {
    id: 'conflict',
    title: { de: 'Konflikt im Freundeskreis', en: 'Conflict among friends' },
    summary: { de: 'Ruhig ansprechen, unter vier Augen, ohne Publikum.', en: 'Raise it calmly, in private, without an audience.' },
    tips: [
      { de: 'Sprich zuerst unter vier Augen mit der Person, nicht in der Gruppe.', en: 'Talk to the person in private first, not in the group.' },
      { de: 'Beschreibe, was passiert ist, und wie es bei dir angekommen ist. Keine Absicht unterstellen.', en: 'Describe what happened and how it landed with you. Do not assume intent.' },
      { de: 'Höre die andere Seite an, bevor du eine Lösung vorschlägst.', en: 'Hear the other side before you suggest a solution.' },
      { de: 'Du musst nicht alle überzeugen. Ein klares „So sehe ich das“ reicht.', en: 'You do not have to win everyone over. A clear “This is how I see it” is enough.' },
      { de: 'Wenn es nicht gelöst wird, darfst du Abstand halten, ohne Drama.', en: 'If it stays unresolved, you may step back without drama.' },
    ],
  },
];

export const getTopic = (id: string): Topic => TOPICS.find(t => t.id === id) ?? TOPICS[0];
