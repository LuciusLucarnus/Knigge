import type { L } from '../i18n';
import type { SceneId } from './scenes';
import { CARD_NOTES } from './cardNotes';
import { EXTRA_CARDS } from './cardsExtra';

// Practice cards. The front is a situation, the back is the matching phrasing.
// why says what the phrasing does. source names where the advice comes from.
// Each phrasing also appears in the "Formulierungen" section of the cheat sheet for its scene.
export type CardCore = { id: string; topic: string; scene: SceneId; front: L; back: L };
export type CardDef = CardCore & { why: L; source: L };

const BASE_CARDS: CardCore[] = [
  // Geschenke
  {
    id: 'gift-1',
    topic: 'gift',
    scene: 'parents',
    front: { de: 'Du bist zum ersten Mal bei den Eltern deiner Partnerin eingeladen.', en: 'You are invited to your partner’s parents for the first time.' },
    back: { de: '„Ich habe etwas für den Tisch mitgebracht. Darf ich das kurz in die Küche stellen?“', en: '“I brought something for the table. May I put it in the kitchen for a moment?”' },
  },
  {
    id: 'gift-2',
    topic: 'gift',
    scene: 'siblings',
    front: { de: 'Du kommst auf der Geburtstagsfeier der Familie an.', en: 'You arrive at the family birthday party.' },
    back: { de: '„Ich habe Snacks und Getränke mitgebracht. Bedient euch.“', en: '“I brought snacks and drinks. Help yourselves.”' },
  },
  {
    id: 'gift-3',
    topic: 'gift',
    scene: 'parents',
    front: { de: 'Du bist zum Essen eingeladen und willst vorher fragen, was du mitbringen sollst.', en: 'You are invited to dinner and want to ask beforehand what to bring.' },
    back: { de: '„Soll ich etwas mitbringen? Ein Nachtisch wäre kein Umweg.“', en: '“Shall I bring anything? A dessert would be no trouble.”' },
  },

  // Small Talk
  {
    id: 'smalltalk-1',
    topic: 'smalltalk',
    scene: 'date',
    front: { de: 'Du sitzt zum ersten Mal mit deinem Date im Café.', en: 'You sit in a café with your date for the first time.' },
    back: { de: '„Schön, dass du da bist. Wie war dein Weg hierher?“', en: '“Good to see you. How was your trip here?”' },
  },
  {
    id: 'smalltalk-2',
    topic: 'smalltalk',
    scene: 'parents',
    front: { de: 'Am Esstisch mit ihren Eltern wird es zum ersten Mal still.', en: 'At the dinner table with their parents, it goes quiet for the first time.' },
    back: { de: '„Wie habt ihr euch eigentlich kennengelernt?“', en: '“How did you two actually meet?”' },
  },
  {
    id: 'smalltalk-3',
    topic: 'smalltalk',
    scene: 'siblings',
    front: { de: 'Du stehst auf der Familienfeier neben dem Bruder deiner Partnerin.', en: 'You stand next to your partner’s brother at the family party.' },
    back: { de: '„Was war der schönste Unsinn, den ihr als Kinder angestellt habt?“', en: '“What was the best mischief you two got up to as kids?”' },
  },

  // Tischmanieren
  {
    id: 'table-1',
    topic: 'table',
    scene: 'parents',
    front: { de: 'Das Essen steht auf dem Tisch und alle setzen sich.', en: 'The food is on the table and everyone sits down.' },
    back: { de: '„Guten Appetit.“', en: '“Enjoy your meal.”' },
  },
  {
    id: 'table-2',
    topic: 'table',
    scene: 'business',
    front: { de: 'Beim Geschäftsessen willst du auf das Team anstoßen.', en: 'At the business dinner you want to toast the team.' },
    back: { de: '„Auf ein gutes Projekt. Danke, dass Sie dabei sind.“', en: '“To a good project. Thank you for being on board.”' },
  },
  {
    id: 'table-3',
    topic: 'table',
    scene: 'parents',
    front: { de: 'Das Essen war gut und du willst dich fürs Kochen bedanken.', en: 'The food was good and you want to thank them for cooking.' },
    back: { de: '„Das war wirklich gut. Vielen Dank fürs Kochen.“', en: '“That was really good. Thank you for cooking.”' },
  },

  // Handy
  {
    id: 'phone-1',
    topic: 'phone',
    scene: 'parents',
    front: { de: 'Dein Handy klingelt, während du mit ihren Eltern am Tisch sitzt.', en: 'Your phone rings while you sit at the table with their parents.' },
    back: { de: '„Entschuldigung, das kann warten.“', en: '“Sorry, that can wait.”' },
  },
  {
    id: 'phone-2',
    topic: 'phone',
    scene: 'date',
    front: { de: 'Dein Date erzählt gerade etwas und dein Handy leuchtet auf.', en: 'Your date is telling a story and your phone lights up.' },
    back: { de: '„Erzähl weiter, ich bin ganz Ohr.“', en: '“Go on, I’m listening.”' },
  },
  {
    id: 'phone-3',
    topic: 'phone',
    scene: 'business',
    front: { de: 'Während des Geschäftsessens ruft ein Kunde an und du musst kurz raus.', en: 'During the business dinner a client calls and you have to step out.' },
    back: { de: '„Entschuldigen Sie mich bitte einen Moment. Ich bin gleich zurück.“', en: '“Please excuse me for a moment. I will be right back.”' },
  },
  {
    id: 'phone-4',
    topic: 'phone',
    scene: 'call',
    front: { de: 'Du nimmst einen Anruf von einer fremden Firma an.', en: 'You take a call from another company.' },
    back: { de: '„Guten Tag, Sie sprechen mit dem Empfang. Was kann ich für Sie tun?“', en: '“Good morning, you are through to reception. How can I help you?”' },
  },
  {
    id: 'phone-5',
    topic: 'phone',
    scene: 'call',
    front: { de: 'Du willst einen Anruf weiterverbinden, aber die Kollegin ist gerade nicht am Platz.', en: 'You want to transfer a call, but your colleague is away from her desk.' },
    back: { de: '„Frau Berger ist gerade nicht am Platz. Kann ich etwas ausrichten oder soll sie zurückrufen?“', en: '“Ms Berger is away from her desk. Can I take a message, or should she call you back?”' },
  },
  {
    id: 'phone-6',
    topic: 'phone',
    scene: 'call',
    front: { de: 'Du rufst eine fremde Firma zurück, die heute angerufen hat.', en: 'You call back another company that rang today.' },
    back: { de: '„Guten Tag, ich rufe zurück wegen Ihrer Anfrage von heute Morgen.“', en: '“Good morning, I am returning your call about this morning’s request.”' },
  },
  {
    id: 'phone-7',
    topic: 'phone',
    scene: 'call',
    front: { de: 'Du hast einen Rückruf versprochen und meldest dich am nächsten Tag.', en: 'You promised a callback and get in touch the next day.' },
    back: { de: '„Guten Tag, wie gestern besprochen melde ich mich zurück. Es geht um Ihre Bestellung.“', en: '“Good morning, as agreed yesterday I am getting back to you. It is about your order.”' },
  },
  {
    id: 'phone-8',
    topic: 'phone',
    scene: 'call',
    front: { de: 'Am Telefon ist die Leitung schlecht und du verstehst die Anruferin nicht.', en: 'The line is bad and you cannot understand the caller.' },
    back: { de: '„Entschuldigung, die Verbindung ist schlecht. Könnten Sie das bitte wiederholen?“', en: '“Sorry, the line is bad. Could you repeat that, please?”' },
  },

  // Freunde treffen
  {
    id: 'friends-1',
    topic: 'friends',
    scene: 'siblings',
    front: { de: 'Du lernst auf der Feier die Freunde deiner Partnerin kennen.', en: 'At the party you meet your partner’s friends.' },
    back: { de: '„Schön, euch kennenzulernen. Wie kennt ihr euch?“', en: '“Good to meet you. How do you know each other?”' },
  },
  {
    id: 'friends-2',
    topic: 'friends',
    scene: 'siblings',
    front: { de: 'Ein Freund erzählt eine alte Geschichte über deine Partnerin.', en: 'A friend tells an old story about your partner.' },
    back: { de: '„Davon habe ich noch nichts gehört. Erzähl weiter.“', en: '“I have not heard that one yet. Go on.”' },
  },
  {
    id: 'friends-3',
    topic: 'friends',
    scene: 'business',
    front: { de: 'Nach dem Essen willst du den Kaffee übernehmen.', en: 'After the meal you want to get the coffee.' },
    back: { de: '„Der Kaffee geht auf mich.“', en: '“The coffee is on me.”' },
  },

  // Erste Nachricht
  {
    id: 'firstmessage-1',
    topic: 'firstmessage',
    scene: 'date',
    front: { de: 'Du schreibst die erste Nachricht an ein Match und willst nicht nur „Hey“ schicken.', en: 'You write the first message to a match and do not want to send just “Hey”.' },
    back: { de: '„Dein Foto am Meer hat mich zum Lächeln gebracht. Warst du dort im Urlaub?“', en: '“Your photo by the sea made me smile. Were you there on holiday?”' },
  },
  {
    id: 'firstmessage-2',
    topic: 'firstmessage',
    scene: 'date',
    front: { de: 'Nach ein paar Nachrichten willst du nach einem Treffen fragen.', en: 'After a few messages you want to ask for a meeting.' },
    back: { de: '„Hast du am Donnerstag Zeit für einen Kaffee?“', en: '“Are you free for a coffee on Thursday?”' },
  },

  // Date absagen
  {
    id: 'cancel-1',
    topic: 'cancel',
    scene: 'date',
    front: { de: 'Du musst ein Date absagen, das du selbst vorgeschlagen hast.', en: 'You have to cancel a date you suggested yourself.' },
    back: { de: '„Mir ist etwas dazwischengekommen. Das tut mir leid. Können wir es auf nächste Woche verschieben?“', en: '“Something has come up. I am sorry. Can we move it to next week?”' },
  },
  {
    id: 'cancel-2',
    topic: 'cancel',
    scene: 'business',
    front: { de: 'Du musst das Geschäftsessen mit dem Team absagen.', en: 'You have to cancel the business dinner with the team.' },
    back: { de: '„Leider kann ich am Donnerstag nicht. Ich schlage vor, wir holen das Essen nächste Woche nach.“', en: '“Unfortunately I cannot make Thursday. I suggest we catch up on the dinner next week.”' },
  },
  {
    id: 'cancel-3',
    topic: 'cancel',
    scene: 'guest',
    front: { de: 'Du hast im Restaurant einen Tisch reserviert und musst den Termin verschieben.', en: 'You booked a table at a restaurant and have to move the date.' },
    back: { de: '„Ich habe einen Tisch für Samstag reserviert. Könnte ich auf Sonntag verschieben?“', en: '“I have a table booked for Saturday. Could I move it to Sunday?”' },
  },

  // Bezahlen
  {
    id: 'paying-1',
    topic: 'paying',
    scene: 'guest',
    front: { de: 'Im Restaurant bringt die Bedienung die Rechnung und du willst mit Karte zahlen.', en: 'In the restaurant the server brings the bill and you want to pay by card.' },
    back: { de: '„Kann ich mit Karte zahlen?“', en: '“Can I pay by card?”' },
  },
  {
    id: 'paying-2',
    topic: 'paying',
    scene: 'parents',
    front: { de: 'Du bist bei ihren Eltern zum Essen eingeladen und willst dich revanchieren.', en: 'Their parents invited you to dinner and you want to return the favour.' },
    back: { de: '„Vielen Dank für das Essen. Beim nächsten Mal lade ich euch ein.“', en: '“Thank you for the meal. Next time it is my treat.”' },
  },
  {
    id: 'paying-3',
    topic: 'paying',
    scene: 'guest',
    front: { de: 'Die Bedienung hat viel zu tun und du willst passend bezahlen.', en: 'The server is busy and you want to pay without fuss.' },
    back: { de: '„Stimmt so.“', en: '“Keep the change.”' },
  },
  {
    id: 'paying-4',
    topic: 'paying',
    scene: 'guest',
    front: { de: 'Du willst im Hotel beim Check-out Trinkgeld geben.', en: 'You want to leave a tip at hotel check-out.' },
    back: { de: '„Vielen Dank für den angenehmen Aufenthalt. Das ist für Sie.“', en: '“Thank you for a pleasant stay. This is for you.”' },
  },
  {
    id: 'paying-5',
    topic: 'paying',
    scene: 'guest',
    front: { de: 'Im Hotelzimmer fehlt ein Handtuch und du rufst die Rezeption an.', en: 'A towel is missing from your hotel room and you call reception.' },
    back: { de: '„Guten Tag, in Zimmer 214 fehlt ein Handtuch. Könnten Sie mir eines bringen?“', en: '“Good afternoon, room 214 is missing a towel. Could you bring me one?”' },
  },

  // Komplimente
  {
    id: 'compliments-1',
    topic: 'compliments',
    scene: 'date',
    front: { de: 'Du willst deinem Date ein ehrliches Kompliment machen.', en: 'You want to give your date an honest compliment.' },
    back: { de: '„Die Jacke steht dir gut. Das Blau passt zu deinen Augen.“', en: '“That jacket really suits you. The blue brings out your eyes.”' },
  },
  {
    id: 'compliments-2',
    topic: 'compliments',
    scene: 'business',
    front: { de: 'Deine Vorgesetzte hat das Projekt vor allen gut erklärt.', en: 'Your manager explained the project well in front of everyone.' },
    back: { de: '„Das haben Sie gut erklärt. Danke für die klaren Worte.“', en: '“You explained that well. Thank you for the clear words.”' },
  },
  {
    id: 'compliments-3',
    topic: 'compliments',
    scene: 'parents',
    front: { de: 'Der Vater deiner Partnerin hat den Garten neu angelegt.', en: 'Your partner’s father has redone the garden.' },
    back: { de: '„Der Garten sieht großartig aus. Das war sicher viel Arbeit.“', en: '“The garden looks great. That must have been a lot of work.”' },
  },

  // Körpersprache
  {
    id: 'body-1',
    topic: 'body',
    scene: 'date',
    front: { de: 'Dein Date steht vor dir. Du willst freundlich begrüßen, ohne dich aufzudrängen.', en: 'Your date stands in front of you. You want to greet them warmly without crowding them.' },
    back: { de: '„Hallo, schön dich zu sehen. Ich freue mich, dass es geklappt hat.“', en: '“Hello, good to see you. I am glad it worked out.”' },
  },
  {
    id: 'body-2',
    topic: 'body',
    scene: 'siblings',
    front: { de: 'Die Schwester deiner Partnerin kommt dir auf der Feier entgegen.', en: 'Your partner’s sister walks up to you at the party.' },
    back: { de: '„Schön, dich kennenzulernen. Wir haben schon viel von dir gehört.“', en: '“Good to meet you. We have heard a lot about you.”' },
  },
  {
    id: 'body-3',
    topic: 'body',
    scene: 'business',
    front: { de: 'Du kommst zum Geschäftsessen herein und triffst deine Vorgesetzte.', en: 'You arrive at the business dinner and meet your manager.' },
    back: { de: '„Guten Abend. Danke für die Einladung.“', en: '“Good evening. Thank you for the invitation.”' },
  },

  // Job und Zukunft
  {
    id: 'parentsjob-1',
    topic: 'parentsjob',
    scene: 'parents',
    front: { de: 'Der Vater fragt, wo du in fünf Jahren stehen willst.', en: 'The father asks where you want to be in five years.' },
    back: { de: '„Ich bleibe gern in meinem Bereich und will dort mehr Verantwortung übernehmen. Und wie war das bei Ihnen?“', en: '“I like my field and want more responsibility there. What was it like for you?”' },
  },
  {
    id: 'parentsjob-2',
    topic: 'parentsjob',
    scene: 'parents',
    front: { de: 'Die Mutter fragt, was du beruflich machst.', en: 'The mother asks what you do for a living.' },
    back: { de: '„Ich arbeite im Büro und mag, dass ich jeden Tag mit Menschen zu tun habe. Und Sie?“', en: '“I work in an office and like that I deal with people every day. And you?”' },
  },
  {
    id: 'parentsjob-3',
    topic: 'parentsjob',
    scene: 'parents',
    front: { de: 'Du bist gerade auf Jobsuche und die Mutter fragt danach.', en: 'You are looking for a job right now and the mother asks about it.' },
    back: { de: '„Ich bin gerade auf der Suche. Ich hätte gern eine Stelle, in der ich mit Menschen arbeite.“', en: '“I am looking at the moment. I would like a job where I work with people.”' },
  },

  // Witze der Geschwister
  {
    id: 'siblingjokes-1',
    topic: 'siblingjokes',
    scene: 'siblings',
    front: { de: 'Der Bruder zieht deine Partnerin mit einer alten Geschichte auf.', en: 'The brother teases your partner with an old story.' },
    back: { de: '„Das erklärt einiges.“', en: '“That explains a lot.”' },
  },
  {
    id: 'siblingjokes-2',
    topic: 'siblingjokes',
    scene: 'siblings',
    front: { de: 'Der Witz der Schwester geht zu weit und du willst ruhig Grenzen setzen.', en: 'The sister’s joke goes too far and you want to set a calm limit.' },
    back: { de: '„Okay, jetzt reicht es. Erzähl lieber, wie es weitergeht.“', en: '“Okay, that is enough. Tell us something else instead.”' },
  },
  {
    id: 'siblingjokes-3',
    topic: 'siblingjokes',
    scene: 'siblings',
    front: { de: 'Der Bruder will wieder einen Witz über deine Partnerin reißen und du willst locker bleiben.', en: 'The brother is about to make another joke about your partner and you want to stay relaxed.' },
    back: { de: '„Vorsicht, ich halte zu ihr. Ich lache nur, wenn es wirklich gut ist.“', en: '“Careful, I am on her side. I only laugh if it is really good.”' },
  },
];

export const CARDS: CardDef[] = [
  ...BASE_CARDS.map(c => ({ ...c, ...CARD_NOTES[c.id] })),
  ...EXTRA_CARDS,
];
