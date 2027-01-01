import { L } from '../i18n';
import { CARDS } from './cards';
import { EXTRA_SCENES } from './scenesExtra';

export type Verdict = 'good' | 'mixed' | 'poor';
export type Option = { text: L; verdict: Verdict; feedback: L };
export type Step = { situation: L; options: Option[] };
export type CheatSection = { title: L; items: L[] };
export type SceneId = 'date' | 'parents' | 'siblings' | 'business' | 'call' | 'guest';
export type Scene = {
  id: SceneId;
  title: L;
  subtitle: L;
  cast: L;
  goal: L;
  steps: Step[];
  cheat: CheatSection[];
};

const BASE_SCENES: Scene[] = [
  {
    id: 'date',
    title: { de: 'Erstes Date', en: 'First date' },
    subtitle: {
      de: 'Kaffee, Gespräch, Abschied. Acht kleine Entscheidungen.',
      en: 'Coffee, conversation, goodbye. Eight small decisions.',
    },
    cast: { de: 'Du und dein Date.', en: 'You and your date.' },
    goal: {
      de: 'Ein lockeres erstes Treffen, bei dem sich beide wohlfühlen.',
      en: 'An easy first meeting where you both feel comfortable.',
    },
    steps: [
      {
        situation: {
          de: 'Ihr habt euch online kennengelernt und schreibt seit ein paar Tagen. Jetzt fragst du dich, wie es weitergeht.',
          en: 'You met online and have been texting for a few days. Now you wonder what comes next.',
        },
        options: [
          {
            text: { de: 'Frag konkret nach einem Kaffee und schlag zwei Tage vor.', en: 'Ask for a coffee and suggest two days.' },
            verdict: 'good',
            feedback: {
              de: 'Ein Vorschlag mit Tag macht die Antwort leicht. Wer nicht will, kann trotzdem freundlich absagen.',
              en: 'A suggestion with a day makes the answer easy. If they do not want to, they can still say no kindly.',
            },
          },
          {
            text: { de: 'Schreib weiter, bis du fast alles über sie weißt.', en: 'Keep texting until you know almost everything about them.' },
            verdict: 'mixed',
            feedback: {
              de: 'Lange Chats bauen Nähe auf, die ein echtes Treffen nicht immer hält. Ein Kaffee zeigt mehr.',
              en: 'Long chats build closeness that a real meeting may not match. One coffee shows more.',
            },
          },
          {
            text: { de: 'Schreib „Wir sollten mal was machen“ und warte.', en: 'Write “We should do something sometime” and wait.' },
            verdict: 'poor',
            feedback: {
              de: 'Das ist kein Vorschlag, sondern eine Andeutung. Die andere Person muss jetzt die Arbeit machen.',
              en: 'That is a hint, not an invitation. Now the other person has to do the work.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Sie sagt Ja und fragt, wohin es gehen soll.',
          en: 'They say yes and ask where to go.',
        },
        options: [
          {
            text: { de: 'Ein ruhiges Café, das für euch beide gut erreichbar ist.', en: 'A quiet café that is easy for both of you to reach.' },
            verdict: 'good',
            feedback: {
              de: 'Kaffee ist kurz, günstig und unverbindlich. Wenn es gut läuft, könnt ihr verlängern.',
              en: 'Coffee is short, cheap and low-pressure. If it goes well, you can stay longer.',
            },
          },
          {
            text: { de: 'Ein Spaziergang im Park.', en: 'A walk in the park.' },
            verdict: 'mixed',
            feedback: {
              de: 'Schön, wenn das Wetter hält und ihr beide gern draußen seid. Bei Regen oder Kälte wird es unbequem.',
              en: 'Nice if the weather holds and you both like being outside. Rain or cold makes it uncomfortable.',
            },
          },
          {
            text: { de: 'Ein Fünf-Gänge-Menü im teuren Restaurant.', en: 'A five-course meal at an expensive restaurant.' },
            verdict: 'poor',
            feedback: {
              de: 'Zu viel für ein erstes Treffen. Ihr sitzt zwei Stunden fest, und die Rechnung macht Druck.',
              en: 'Too much for a first meeting. You are stuck for two hours, and the bill adds pressure.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Am Nachmittag trefft ihr euch. Was ziehst du an?',
          en: 'You meet in the afternoon. What do you wear?',
        },
        options: [
          {
            text: { de: 'Saubere, bequeme Sachen, in denen du dich wohlfühlst.', en: 'Clean, comfortable clothes that you feel good in.' },
            verdict: 'good',
            feedback: {
              de: 'Du musst nicht anders aussehen als sonst. Dass du dich wohlfühlst, merkt man dir an.',
              en: 'You do not need to look different than usual. Feeling at ease shows.',
            },
          },
          {
            text: { de: 'Anzug oder Abendkleid, um Eindruck zu machen.', en: 'A suit or evening dress to make an impression.' },
            verdict: 'mixed',
            feedback: {
              de: 'Zu viel für Kaffee. Es wirkt, als wolltest du etwas beweisen.',
              en: 'Too much for coffee. It looks like you have something to prove.',
            },
          },
          {
            text: { de: 'Was gerade da ist. Sie soll dich nehmen, wie du bist.', en: 'Whatever is lying around. They should take you as you are.' },
            verdict: 'poor',
            feedback: {
              de: 'Du selbst sein heißt nicht, sich keine Mühe zu geben. Frische Kleidung ist Respekt, nicht Verstellung.',
              en: 'Being yourself does not mean making no effort. Fresh clothes show respect, not fakeness.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Du kommst fünf Minuten zu früh und siehst sie am Eingang.',
          en: 'You arrive five minutes early and see them at the entrance.',
        },
        options: [
          {
            text: { de: 'Hingehen, anlächeln, begrüßen. Handschlag, oder Umarmung, wenn sie zuerst die Arme öffnet.', en: 'Walk up, smile, say hello. Handshake, or a hug if they open their arms first.' },
            verdict: 'good',
            feedback: {
              de: 'Blickkontakt und ein Lächeln sagen mehr als jeder Spruch. Über die Umarmung entscheidet die andere Person.',
              en: 'Eye contact and a smile say more than any line. The other person decides about a hug.',
            },
          },
          {
            text: { de: 'Kurz winken und warten, bis sie zu dir kommt.', en: 'Give a short wave and wait for them to come to you.' },
            verdict: 'mixed',
            feedback: {
              de: 'Nicht falsch, aber distanziert. Der erste Schritt macht den Anfang leichter.',
              en: 'Not wrong, but distant. Taking the first step makes the start easier.',
            },
          },
          {
            text: { de: 'Zwanzig Minuten später kommen. Das wirkt locker.', en: 'Show up twenty minutes late. That looks relaxed.' },
            verdict: 'poor',
            feedback: {
              de: 'Unpünktlich sein wirkt nicht locker, sondern gleichgültig. Sie sitzt allein da.',
              en: 'Being late does not look relaxed. It looks careless while they sit alone.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Ihr seid im Gespräch. Dein Handy summt auf dem Tisch.',
          en: 'You are talking. Your phone buzzes on the table.',
        },
        options: [
          {
            text: { de: 'Liegen lassen oder in die Tasche stecken.', en: 'Leave it or put it in your pocket.' },
            verdict: 'good',
            feedback: {
              de: 'Wer das Handy weglegt, sagt: Du bist jetzt wichtiger.',
              en: 'Putting the phone away says: you matter right now.',
            },
          },
          {
            text: { de: 'Unter dem Tisch heimlich nachsehen.', en: 'Check it under the table without a word.' },
            verdict: 'mixed',
            feedback: {
              de: 'Sie merkt es meistens. Heimlich wirkt es schlimmer als offen.',
              en: 'They usually notice. Secretly checking looks worse than openly checking.',
            },
          },
          {
            text: { de: 'Abnehmen. Es ist nur ein kurzer Anruf.', en: 'Answer it. It is only a quick call.' },
            verdict: 'poor',
            feedback: {
              de: 'Ein Anruf mitten im ersten Gespräch zieht den Fokus zu dir. Ruf später zurück.',
              en: 'A call in the middle of a first conversation pulls the focus to you. Call back later.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Sie erzählt begeistert, dass sie am Wochenende wandern war.',
          en: 'They tell you with enthusiasm about a hike they did at the weekend.',
        },
        options: [
          {
            text: { de: 'Nachfragen: Wo warst du, was hat dir gefallen? Danach kurz von dir erzählen.', en: 'Ask: where did you go, what did you like? Then tell a short bit about yourself.' },
            verdict: 'good',
            feedback: {
              de: 'Interesse hält das Gespräch am Laufen. Ein eigener Satz macht daraus einen Austausch.',
              en: 'Interest keeps the conversation going. A sentence about you makes it a trade.',
            },
          },
          {
            text: { de: 'Thema wechseln und von deinem letzten Urlaub erzählen.', en: 'Change the subject and talk about your last holiday.' },
            verdict: 'mixed',
            feedback: {
              de: 'Du übernimmst das Gespräch. Kurz zuhören kostet nichts.',
              en: 'You take over. Listening for a moment costs nothing.',
            },
          },
          {
            text: { de: 'Sagen, dass Wandern langweilig ist.', en: 'Say that hiking is boring.' },
            verdict: 'poor',
            feedback: {
              de: 'Du musst es nicht mögen. Ihren Geschmack abwerten beendet das Gespräch.',
              en: 'You do not have to like it. Dismissing what they enjoy ends the conversation.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Kellner bringt die Rechnung.',
          en: 'The waiter brings the bill.',
        },
        options: [
          {
            text: { de: 'Ruhig fragen, ob ihr teilt oder ob du einladen darfst.', en: 'Ask calmly whether to split or whether you may treat.' },
            verdict: 'good',
            feedback: {
              de: 'Offen fragen ist fair. Zwei Kaffee sind kein Machtkampf.',
              en: 'Asking openly is fair. Two coffees are not a power struggle.',
            },
          },
          {
            text: { de: 'Heimlich bezahlen, während sie auf der Toilette ist.', en: 'Pay in secret while they are in the bathroom.' },
            verdict: 'mixed',
            feedback: {
              de: 'Gut gemeint, aber sie kann nicht Nein sagen. Beim nächsten Mal fühlt sie sich vielleicht verpflichtet.',
              en: 'Kindly meant, but they cannot say no. Next time they may feel obliged.',
            },
          },
          {
            text: { de: 'Laut diskutieren, wer bezahlt.', en: 'Argue loudly about who pays.' },
            verdict: 'poor',
            feedback: {
              de: 'Die Diskussion ist peinlicher als die Rechnung. Ein kurzer Satz reicht.',
              en: 'The discussion is more embarrassing than the bill. One short sentence is enough.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Eine Stunde ist um. Ihr steht vor der Tür.',
          en: 'An hour has passed. You stand at the door.',
        },
        options: [
          {
            text: { de: 'Sag, dass es schön war, und nenne etwas Konkretes. Dann verabschiedet ihr euch.', en: 'Say it was lovely and name one specific thing. Then say goodbye.' },
            verdict: 'good',
            feedback: {
              de: 'Ein konkretes Detail klingt echt. So weiß sie, dass du zugehört hast.',
              en: 'A specific detail sounds real. It shows you listened.',
            },
          },
          {
            text: { de: 'Sag vage „Bis dann mal“ und geh.', en: 'Say a vague “See you around” and leave.' },
            verdict: 'mixed',
            feedback: {
              de: 'Freundlich, aber unklar. Sie weiß nicht, ob du sie wiedersehen willst.',
              en: 'Friendly, but unclear. They do not know if you want to meet again.',
            },
          },
          {
            text: { de: 'Frag, ob du noch mit zu ihr hochkommst.', en: 'Ask if you can come up to their place.' },
            verdict: 'poor',
            feedback: {
              de: 'Nach einem Kaffee ist das zu schnell. Der Abschied darf kurz und schön sein.',
              en: 'After one coffee, that is too fast. A goodbye can be short and good.',
            },
          },
        ],
      },
    ],
    cheat: [
      {
        title: { de: 'Anziehen', en: 'What to wear' },
        items: [
          { de: 'Sauber und bequem.', en: 'Clean and comfortable.' },
          { de: 'Lieber schlicht als zu fein.', en: 'Better plain than overdressed.' },
          { de: 'Schuhe, in denen du gehen kannst.', en: 'Shoes you can walk in.' },
        ],
      },
      {
        title: { de: 'Mitbringen', en: 'What to bring' },
        items: [
          { de: 'Etwas Bargeld für die Rechnung.', en: 'Some cash for the bill.' },
          { de: 'Einen Schirm, wenn Regen angesagt ist.', en: 'An umbrella if rain is forecast.' },
          { de: 'Kaugummi vorher, nicht am Tisch.', en: 'Gum before, not at the table.' },
        ],
      },
      {
        title: { de: 'Begrüßung', en: 'Greeting' },
        items: [
          { de: 'Lächeln, Blickkontakt, ihr Name.', en: 'Smile, eye contact, their name.' },
          { de: 'Umarmung nur, wenn sie beginnt.', en: 'A hug only if they start it.' },
        ],
      },
      {
        title: { de: 'Small Talk', en: 'Small talk that works' },
        items: [
          { de: 'Woher kommst du?', en: 'Where are you from?' },
          { de: 'Was hat deine Woche schön gemacht?', en: 'What made your week good?' },
          { de: 'Hobbys, Reisen, Lieblingsorte.', en: 'Hobbies, travel, favourite places.' },
        ],
      },
      {
        title: { de: 'Besser nicht', en: 'Topics to avoid' },
        items: [
          { de: 'Ex, Geld, Politik am Anfang.', en: 'Exes, money, politics at the start.' },
          { de: 'Urteile über ihren Geschmack.', en: 'Judging their taste.' },
        ],
      },
      {
        title: { de: 'Tisch', en: 'Table manners' },
        items: [
          { de: 'Handy weg.', en: 'Phone away.' },
          { de: 'Leicht essen, du willst reden.', en: 'Eat light, you want to talk.' },
          { de: 'Nicht mit vollem Mund sprechen.', en: 'No talking with your mouth full.' },
        ],
      },
      {
        title: { de: 'Bezahlen', en: 'Who pays' },
        items: [
          { de: 'Ruhig fragen: teilen oder einladen?', en: 'Ask calmly: split or treat?' },
          { de: 'Nicht heimlich zahlen.', en: 'Do not pay in secret.' },
          { de: 'Nicht laut diskutieren.', en: 'No loud debate.' },
        ],
      },
      {
        title: { de: 'Abschied', en: 'Goodbye' },
        items: [
          { de: 'Sag, was schön war.', en: 'Say what was good.' },
          { de: 'Kurz und klar.', en: 'Short and clear.' },
          { de: 'Kein Druck für ein Wiedersehen.', en: 'No pressure for a second date.' },
        ],
      },
      {
        title: { de: 'Am Tag danach', en: 'The day after' },
        items: [
          { de: '„Hat mir gestern gefallen. Das mit dem Café war schön.“', en: '“I liked yesterday. The café was lovely.”' },
          { de: '„Wollen wir das wiederholen?“', en: '“Want to do that again?”' },
        ],
      },
    ],
  },
  {
    id: 'parents',
    title: { de: 'Ihre Eltern treffen', en: 'Meeting the parents' },
    subtitle: {
      de: 'Ein Abendessen. Acht Momente, die den Ton machen.',
      en: 'One dinner. Eight moments that set the tone.',
    },
    cast: { de: 'Du, deine Partnerin und ihre Eltern.', en: 'You, your partner and their parents.' },
    goal: {
      de: 'Einen entspannten Abend verbringen und gern wiederkommen.',
      en: 'Have a relaxed evening and be happy to come back.',
    },
    steps: [
      {
        situation: {
          de: 'Am Samstag seid ihr zum Abendessen eingeladen. Was bringst du mit?',
          en: 'You are invited to dinner on Saturday. What do you bring?',
        },
        options: [
          {
            text: { de: 'Eine Kleinigkeit für den Tisch, vorher mit deiner Partnerin abgesprochen. Zum Beispiel eine Pflanze oder einen Nachtisch.', en: 'Something small for the table, agreed on with your partner first. A plant or a dessert, for example.' },
            verdict: 'good',
            feedback: {
              de: 'Abgesprochen heißt: keine Überraschung, die jemand nicht essen kann. Klein heißt: kein Druck.',
              en: 'Agreed means no surprise that someone cannot eat. Small means no pressure.',
            },
          },
          {
            text: { de: 'Eine teure Weinflasche, ohne zu fragen.', en: 'An expensive bottle of wine, without asking.' },
            verdict: 'mixed',
            feedback: {
              de: 'Großzügig, aber teuer kann unangenehm sein. Vielleicht trinken sie keinen Alkohol.',
              en: 'Generous, but expensive can feel awkward. Maybe they do not drink alcohol.',
            },
          },
          {
            text: { de: 'Nichts. Du bist ja der Gast.', en: 'Nothing. You are the guest.' },
            verdict: 'poor',
            feedback: {
              de: 'Als Gast kommst du nicht mit leeren Händen. Eine Kleinigkeit zeigt Respekt für die Einladung.',
              en: 'A guest does not arrive empty-handed. Something small shows respect for the invitation.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Die Tür geht auf. Beide Eltern stehen da.',
          en: 'The door opens. Both parents stand there.',
        },
        options: [
          {
            text: { de: 'Jedem die Hand geben, in die Augen sehen und den Namen wiederholen.', en: 'Shake each hand, look them in the eye and repeat their names.' },
            verdict: 'good',
            feedback: {
              de: 'Blick und Name machen aus Fremden Leute, die sich kennen.',
              en: 'Eye contact and the name turn strangers into people you know.',
            },
          },
          {
            text: { de: 'Die Mutter umarmen, dem Vater die Hand geben.', en: 'Hug the mother, shake the father’s hand.' },
            verdict: 'mixed',
            feedback: {
              de: 'Nicht falsch, aber die Eltern entscheiden, wie nah sie kommen wollen. Warte auf ihre Geste.',
              en: 'Not wrong, but the parents decide how close they want to be. Wait for their lead.',
            },
          },
          {
            text: { de: 'Im Flur stehen bleiben und aufs Handy schauen.', en: 'Stay in the hallway and look at your phone.' },
            verdict: 'poor',
            feedback: {
              de: 'Der Flur ist der erste Eindruck. Steck das Handy weg.',
              en: 'The hallway is the first impression. Put the phone away.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Alle stehen im Flur. Es ist still.',
          en: 'Everyone stands in the hallway. It is quiet.',
        },
        options: [
          {
            text: { de: 'Ein paar Sätze im Flur, dann fragen, ob du beim Tischdecken oder Getränke holen helfen kannst.', en: 'A few sentences in the hallway, then ask if you can help set the table or get drinks.' },
            verdict: 'good',
            feedback: {
              de: 'Kleine Hilfe bricht das Eis und zeigt, dass du dich beteiligen willst.',
              en: 'A small bit of help breaks the ice and shows you want to join in.',
            },
          },
          {
            text: { de: 'Ins Wohnzimmer gehen und sich setzen.', en: 'Go into the living room and sit down.' },
            verdict: 'mixed',
            feedback: {
              de: 'Höflich, aber passiv. Die ersten Minuten entscheiden, wie locker der Abend wird.',
              en: 'Polite, but passive. The first minutes set the mood for the evening.',
            },
          },
          {
            text: { de: 'In der Küche bleiben und nur mit deiner Partnerin reden.', en: 'Stay in the kitchen and only talk to your partner.' },
            verdict: 'poor',
            feedback: {
              de: 'Die Eltern wollen dich kennenlernen, nicht nur ihr Kind.',
              en: 'The parents want to get to know you, not only their child.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Das Essen steht auf dem Tisch. Alle setzen sich.',
          en: 'The food is on the table. Everyone sits down.',
        },
        options: [
          {
            text: { de: 'Warten, bis alle etwas auf dem Teller haben, und erst dann anfangen.', en: 'Wait until everyone has food on their plate, then start.' },
            verdict: 'good',
            feedback: {
              de: 'Eine Sekunde Geduld zeigt, dass du auf die anderen achtest.',
              en: 'A second of patience shows you pay attention to others.',
            },
          },
          {
            text: { de: 'Sofort anfangen. Es riecht so gut.', en: 'Start right away. It smells so good.' },
            verdict: 'mixed',
            feedback: {
              de: 'Verständlich, aber es wirkt eilig. Kurz warten kostet nichts.',
              en: 'Understandable, but it looks rushed. Waiting a moment costs nothing.',
            },
          },
          {
            text: { de: 'Anfangen, bevor jemand Platz genommen hat.', en: 'Start before anyone has sat down.' },
            verdict: 'poor',
            feedback: {
              de: 'Das wirkt ungeduldig und respektlos.',
              en: 'That looks impatient and disrespectful.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Vater fragt: „Und, was machst du so beruflich?“',
          en: 'The father asks: “So, what do you do for a living?”',
        },
        options: [
          {
            text: { de: 'Kurz und ehrlich antworten, dann zurückfragen: „Und Sie?“', en: 'Answer briefly and honestly, then ask back: “And you?”' },
            verdict: 'good',
            feedback: {
              de: 'Kurz heißt: drei Sätze, kein Lebenslauf. Die Rückfrage macht daraus ein Gespräch.',
              en: 'Brief means three sentences, not a CV. The question back makes it a conversation.',
            },
          },
          {
            text: { de: 'Ganz genau erklären, was du machst und wo du in zehn Jahren sein willst.', en: 'Explain in detail what you do and where you want to be in ten years.' },
            verdict: 'mixed',
            feedback: {
              de: 'Zu viel auf einmal. Die Eltern wollten nur anfangen zu reden.',
              en: 'Too much at once. The parents only wanted to start talking.',
            },
          },
          {
            text: { de: 'Abblocken: „Über Arbeit rede ich nicht.“', en: 'Deflect: “I do not talk about work.”' },
            verdict: 'poor',
            feedback: {
              de: 'Abwehr wirkt, als hättest du etwas zu verbergen. Ein kurzer Satz reicht.',
              en: 'Deflecting looks like you have something to hide. One short sentence is enough.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Vater sagt etwas über die Politik, das du anders siehst.',
          en: 'The father says something about politics that you see differently.',
        },
        options: [
          {
            text: { de: 'Ruhig sagen: „Ich sehe das anders.“ Dann das Thema wechseln.', en: 'Say calmly: “I see that differently.” Then change the subject.' },
            verdict: 'good',
            feedback: {
              de: 'Du musst nicht zustimmen. Ein Satz reicht, dann darf der Abend weitergehen.',
              en: 'You do not have to agree. One sentence is enough, then the evening can move on.',
            },
          },
          {
            text: { de: 'Nichts sagen und auf den Teller schauen.', en: 'Say nothing and look at your plate.' },
            verdict: 'mixed',
            feedback: {
              de: 'Schweigen kann als Zustimmung wirken. Ein ruhiger Satz ist ehrlicher.',
              en: 'Silence can look like agreement. A calm sentence is more honest.',
            },
          },
          {
            text: { de: 'So lange diskutieren, bis er deine Meinung teilt.', en: 'Keep arguing until he shares your opinion.' },
            verdict: 'poor',
            feedback: {
              de: 'Am Esstisch gewinnt niemand eine Diskussion. Der Abend wird nur länger.',
              en: 'Nobody wins an argument at the dinner table. The evening just gets longer.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Die Teller sind leer. Die Mutter steht auf.',
          en: 'The plates are empty. The mother stands up.',
        },
        options: [
          {
            text: { de: 'Aufstehen und fragen: „Kann ich beim Abräumen helfen?“', en: 'Stand up and ask: “Can I help clear the table?”' },
            verdict: 'good',
            feedback: {
              de: 'Fragen ist besser als einfach zugreifen. So entscheiden sie, wie viel Hilfe sie wollen.',
              en: 'Asking is better than just grabbing. They decide how much help they want.',
            },
          },
          {
            text: { de: 'Sitzen bleiben. Sie hat ja nicht gefragt.', en: 'Stay seated. She did not ask.' },
            verdict: 'mixed',
            feedback: {
              de: 'Vielleicht will sie keine Hilfe. Das Angebot gehört trotzdem dazu.',
              en: 'Maybe she wants no help. The offer still belongs to the evening.',
            },
          },
          {
            text: { de: 'Das Handy zücken, sobald der Teller leer ist.', en: 'Pick up your phone as soon as your plate is empty.' },
            verdict: 'poor',
            feedback: {
              de: 'Am Tisch wirkt das, als wäre der Abend vorbei. Zwei Minuten Hilfe kosten nichts.',
              en: 'At the table it looks like the evening is over. Two minutes of help cost nothing.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Es ist halb elf. Du willst gehen.',
          en: 'It is half past ten. You want to leave.',
        },
        options: [
          {
            text: { de: 'Dich bei beiden bedanken, für den Abend und das Essen, und etwas nennen, das dir gefallen hat.', en: 'Thank both of them for the evening and the food, and name something you liked.' },
            verdict: 'good',
            feedback: {
              de: 'Ein konkreter Dank bleibt in Erinnerung. „Danke für das Essen“ allein klingt nach Formel.',
              en: 'A specific thank-you is remembered. “Thanks for the food” alone sounds like a formula.',
            },
          },
          {
            text: { de: 'Sagen: „War nett. Wir sehen uns mal.“', en: 'Say: “It was nice. See you around.”' },
            verdict: 'mixed',
            feedback: {
              de: 'Freundlich, aber beliebig. Die Eltern wissen nicht, ob du wiederkommen willst.',
              en: 'Friendly, but generic. The parents do not know if you want to come back.',
            },
          },
          {
            text: { de: 'Sich leise verabschieden, während die Mutter in der Küche ist.', en: 'Slip out quietly while the mother is in the kitchen.' },
            verdict: 'poor',
            feedback: {
              de: 'Der Abschied an der Tür gehört dazu. Such sie kurz.',
              en: 'The goodbye at the door is part of it. Find her for a moment.',
            },
          },
        ],
      },
    ],
    cheat: [
      {
        title: { de: 'Anziehen', en: 'What to wear' },
        items: [
          { de: 'Ordentlich, aber du selbst.', en: 'Neat, but still you.' },
          { de: 'Keine Kapuze am Tisch.', en: 'No hood at the table.' },
          { de: 'Schuhe aus, wenn sie es auch tun.', en: 'Shoes off if they take theirs off.' },
        ],
      },
      {
        title: { de: 'Mitbringen', en: 'What to bring' },
        items: [
          { de: 'Kleinigkeit für den Tisch, mit Partnerin abgesprochen.', en: 'Something small for the table, agreed with your partner.' },
          { de: 'Blumen gehen immer.', en: 'Flowers always work.' },
          { de: 'Kein teurer Wein ohne Absprache.', en: 'No expensive wine without asking.' },
        ],
      },
      {
        title: { de: 'Begrüßung', en: 'Greeting' },
        items: [
          { de: 'Hand, Blick, Name.', en: 'Hand, eye contact, name.' },
          { de: 'Umarmung nur, wenn sie zuerst kommt.', en: 'A hug only if they offer first.' },
          { de: 'Handy weg.', en: 'Phone away.' },
        ],
      },
      {
        title: { de: 'Small Talk', en: 'Small talk that works' },
        items: [
          { de: 'Wie sie sich kennengelernt haben.', en: 'How they met.' },
          { de: 'Ihr Haus, der Garten, das Essen.', en: 'Their home, the garden, the food.' },
          { de: 'Reiseziele, die dich interessieren.', en: 'Places you would like to see.' },
        ],
      },
      {
        title: { de: 'Besser nicht', en: 'Topics to avoid' },
        items: [
          { de: 'Politik und Religion am Anfang.', en: 'Politics and religion early on.' },
          { de: 'Ex-Partner.', en: 'Exes.' },
          { de: 'Ratschläge an die Eltern.', en: 'Advice for the parents.' },
        ],
      },
      {
        title: { de: 'Tisch', en: 'Table manners' },
        items: [
          { de: 'Warten, bis alle Essen haben.', en: 'Wait until everyone has food.' },
          { de: 'Ellenbogen runter, Handy weg.', en: 'Elbows off, phone away.' },
          { de: 'Bitte und Danke sagen.', en: 'Say please and thank you.' },
        ],
      },
      {
        title: { de: 'Bezahlen', en: 'Who pays' },
        items: [
          { de: 'Du bist Gast, sie laden ein.', en: 'You are the guest, they pay.' },
          { de: 'Hilfe anbieten statt Geld.', en: 'Offer help, not money.' },
          { de: 'Beim nächsten Mal einladen.', en: 'Invite them next time.' },
        ],
      },
      {
        title: { de: 'Abschied', en: 'Goodbye' },
        items: [
          { de: 'Bei beiden bedanken.', en: 'Thank both of them.' },
          { de: 'Etwas Konkretes nennen.', en: 'Name something specific.' },
          { de: 'An der Tür verabschieden.', en: 'Say goodbye at the door.' },
        ],
      },
      {
        title: { de: 'Am Tag danach', en: 'The day after' },
        items: [
          { de: '„Danke nochmal für den schönen Abend und das gute Essen.“', en: '“Thanks again for the lovely evening and the good food.”' },
          { de: 'Nur schreiben, wenn ihr Nummern getauscht habt.', en: 'Only write if you swapped numbers.' },
        ],
      },
    ],
  },
  {
    id: 'siblings',
    title: { de: 'Geschwister und Familie', en: 'Siblings and family' },
    subtitle: {
      de: 'Der Bruder testet dich, die Schwester fragt nach. Sieben Momente.',
      en: 'The brother tests you, the sister asks questions. Seven moments.',
    },
    cast: { de: 'Du, deine Partnerin und ihre Geschwister.', en: 'You, your partner and their siblings.' },
    goal: {
      de: 'Die Familie kennenlernen und dazugehören.',
      en: 'Get to know the family and fit in.',
    },
    steps: [
      {
        situation: {
          de: 'Auf einer Geburtstagsfeier lernst du ihre Geschwister kennen. Die Schwester kommt zuerst auf dich zu.',
          en: 'You meet your partner’s siblings at a birthday party. The sister comes up to you first.',
        },
        options: [
          {
            text: { de: 'Lächeln, die Hand geben, deinen Namen sagen. Dann kurz fragen, was sie so macht.', en: 'Smile, shake hands, say your name. Then ask what she does.' },
            verdict: 'good',
            feedback: {
              de: 'Ein Name und eine Frage, dann läuft das Gespräch. Du musst nicht witzig sein.',
              en: 'A name and a question get the conversation going. You do not have to be funny.',
            },
          },
          {
            text: { de: 'Sofort einen Witz über deine Partnerin machen.', en: 'Make a joke about your partner right away.' },
            verdict: 'mixed',
            feedback: {
              de: 'Kann funktionieren, aber du kennst die Grenze noch nicht. Beginne freundlich und schau, wie sie reagieren.',
              en: 'It can work, but you do not know the line yet. Start friendly and see how they react.',
            },
          },
          {
            text: { de: 'Warten, dass sie dich anspricht.', en: 'Wait for her to talk to you.' },
            verdict: 'poor',
            feedback: {
              de: 'Du bist der neue Mensch hier. Der erste Schritt ist deine Aufgabe.',
              en: 'You are the new person here. The first step is yours.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Bruder sagt: „Sie hat früher beim Spielen immer geschummelt.“',
          en: 'The brother says: “She always cheated at games when we were kids.”',
        },
        options: [
          {
            text: { de: 'Mitlachen, wenn es witzig ist, und einen leichten Satz zurückgeben: „Das erklärt einiges.“', en: 'Laugh if it is funny and give a light line back: “That explains a lot.”' },
            verdict: 'good',
            feedback: {
              de: 'Mitlachen heißt nicht, dass du auf seiner Seite stehst. Du zeigst, dass du einen Witz aushältst.',
              en: 'Laughing along does not mean you take his side. It shows you can take a joke.',
            },
          },
          {
            text: { de: 'Zurückschießen mit einem Witz über seinen Job.', en: 'Fire back with a joke about his job.' },
            verdict: 'mixed',
            feedback: {
              de: 'Zu früh. Zwischen Geschwistern ist Spott erlaubt, zwischen euch noch nicht.',
              en: 'Too early. Siblings can tease each other, you two cannot yet.',
            },
          },
          {
            text: { de: 'Ernst werden: „Warum sagst du das über sie?“', en: 'Turn serious: “Why do you say that about her?”' },
            verdict: 'poor',
            feedback: {
              de: 'Das ist kein Angriff, sondern Geschwisteralltag. Du klingst wie ein Aufpasser.',
              en: 'This is not an attack, it is everyday sibling life. You sound like a guard.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Die Schwester fragt: „Und, wie ernst ist das bei euch?“',
          en: 'The sister asks: “So, how serious are you two?”',
        },
        options: [
          {
            text: { de: 'Kurz und freundlich: „Wir lassen es ruhig angehen.“', en: 'Short and friendly: “We are taking it easy.”' },
            verdict: 'good',
            feedback: {
              de: 'Kurz, freundlich, ohne Details. Mehr müssen sie nicht wissen.',
              en: 'Short, friendly, no details. They do not need to know more.',
            },
          },
          {
            text: { de: 'Alles erzählen, inklusive Zukunftspläne.', en: 'Tell them everything, including your plans for the future.' },
            verdict: 'mixed',
            feedback: {
              de: 'Zu viel für ein erstes Treffen. Es kann später als Druck zurückkommen.',
              en: 'Too much for a first meeting. It may come back as pressure later.',
            },
          },
          {
            text: { de: '„Das geht dich nichts an.“', en: '“None of your business.”' },
            verdict: 'poor',
            feedback: {
              de: 'Die Frage darf dir zu nah sein. Der Ton macht trotzdem den Unterschied.',
              en: 'The question can feel too close. Your tone still makes the difference.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Die Feier beginnt. Die Schwester schleppt Getränkekisten herein.',
          en: 'The party starts. The sister carries in crates of drinks.',
        },
        options: [
          {
            text: { de: 'Hingehen und fragen: „Soll ich mit anpacken?“', en: 'Walk over and ask: “Want a hand?”' },
            verdict: 'good',
            feedback: {
              de: 'Wer anpackt, gehört schneller dazu. Frag ruhig, statt einfach zuzugreifen.',
              en: 'Helping out makes you part of things faster. Ask instead of just grabbing.',
            },
          },
          {
            text: { de: 'Ein Spiel mitbringen, das alle zusammen spielen sollen.', en: 'Bring a game that everyone should play together.' },
            verdict: 'mixed',
            feedback: {
              de: 'Gute Idee, wenn die Familie gern spielt. Frag vorher deine Partnerin.',
              en: 'A good idea if the family likes games. Ask your partner first.',
            },
          },
          {
            text: { de: 'Auf dem Sofa sitzen bleiben und aufs Handy schauen.', en: 'Stay on the sofa and look at your phone.' },
            verdict: 'poor',
            feedback: {
              de: 'Das sieht aus, als wäre dir alles egal. Steh auf und biet deine Hilfe an.',
              en: 'It looks like you do not care. Stand up and offer help.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Du übernachtest im Gästezimmer.',
          en: 'You stay overnight in the guest room.',
        },
        options: [
          {
            text: { de: 'Bettzeug zusammenlegen, die Tasse in die Küche bringen, dein Handtuch aufhängen.', en: 'Fold the bedding, carry your cup to the kitchen, hang up your towel.' },
            verdict: 'good',
            feedback: {
              de: 'Kleine Dinge am Morgen zeigen, dass du ein angenehmer Gast bist.',
              en: 'Small things in the morning show you are an easy guest.',
            },
          },
          {
            text: { de: 'Ausschlafen. Es ist ja Wochenende.', en: 'Sleep in. It is the weekend.' },
            verdict: 'mixed',
            feedback: {
              de: 'Nicht schlimm, wenn die Familie lange frühstückt. Frag am Abend vorher, wann es losgeht.',
              en: 'Not bad if the family has a late breakfast. Ask the night before when things start.',
            },
          },
          {
            text: { de: 'Das Zimmer so lassen, wie es ist. Sie räumen ja auf.', en: 'Leave the room as it is. They will tidy up.' },
            verdict: 'poor',
            feedback: {
              de: 'Sie räumen hinter dir auf, obwohl du ihr Gast bist. Das ist nicht dein Zimmer.',
              en: 'They clean up after you even though you are their guest. This is not your room.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Auf der Feier macht jemand ein Gruppenfoto.',
          en: 'Someone takes a group photo at the party.',
        },
        options: [
          {
            text: { de: 'Vorher kurz deine Partnerin fragen, ob das Foto in die Familiengruppe darf.', en: 'Ask your partner first whether the photo can go into the family group.' },
            verdict: 'good',
            feedback: {
              de: 'Ein Foto bleibt. Kurz fragen schützt euch beide.',
              en: 'A photo stays. Asking briefly protects both of you.',
            },
          },
          {
            text: { de: 'Das Foto direkt in eure gemeinsame Story stellen.', en: 'Post the photo straight to your shared story.' },
            verdict: 'mixed',
            feedback: {
              de: 'Die Familie ist nicht dein Publikum. Frag erst, wer das Bild sehen soll.',
              en: 'The family is not your audience. Ask first who should see the picture.',
            },
          },
          {
            text: { de: 'Im Familienchat etwas schreiben, das dir eine Schwester privat erzählt hat.', en: 'Write something in the family chat that a sister told you in private.' },
            verdict: 'poor',
            feedback: {
              de: 'Was privat gesagt wurde, bleibt privat. Weitergeben zerstört Vertrauen schneller als jeder Witz.',
              en: 'What was said in private stays private. Passing it on breaks trust faster than any joke.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Am Sonntag fahrt ihr zurück.',
          en: 'On Sunday you head home.',
        },
        options: [
          {
            text: { de: 'Sich von allen verabschieden und zur Schwester sagen: „Meld dich mal.“', en: 'Say goodbye to everyone and tell the sister: “Message me sometime.”' },
            verdict: 'good',
            feedback: {
              de: 'Der Wunsch nach Kontakt zeigt, dass das Treffen mehr war als eine Pflicht.',
              en: 'Wanting to stay in touch shows the visit was more than a duty.',
            },
          },
          {
            text: { de: 'Alle Geschwister adden und ihnen jeden Tag schreiben.', en: 'Add all the siblings and message them every day.' },
            verdict: 'mixed',
            feedback: {
              de: 'Zu viel auf einmal. Eine Nachricht nach der Feier reicht.',
              en: 'Too much at once. One message after the party is enough.',
            },
          },
          {
            text: { de: 'Schnell ins Auto, ohne Tschüss zu sagen.', en: 'Get in the car quickly without saying goodbye.' },
            verdict: 'poor',
            feedback: {
              de: 'Der Abschied ist der letzte Eindruck. Geh kurz zu allen.',
              en: 'The goodbye is the last impression. Go to everyone for a moment.',
            },
          },
        ],
      },
    ],
    cheat: [
      {
        title: { de: 'Anziehen', en: 'What to wear' },
        items: [
          { de: 'Bequem, aber nicht schlampig.', en: 'Comfortable, not sloppy.' },
          { de: 'Auf Familienfeiern etwas ordentlicher.', en: 'A bit neater at family parties.' },
        ],
      },
      {
        title: { de: 'Mitbringen', en: 'What to bring' },
        items: [
          { de: 'Getränke oder Snacks zum Teilen.', en: 'Drinks or snacks to share.' },
          { de: 'Ein Spiel, wenn die Familie gern spielt.', en: 'A game if the family likes games.' },
        ],
      },
      {
        title: { de: 'Begrüßung', en: 'Greeting' },
        items: [
          { de: 'Name, Blick, Lächeln.', en: 'Name, eye contact, smile.' },
          { de: 'Hand, oder was sie anbieten.', en: 'A handshake, or what they offer.' },
        ],
      },
      {
        title: { de: 'Small Talk', en: 'Small talk that works' },
        items: [
          { de: 'Wie ihr euch kennengelernt habt.', en: 'How you two met.' },
          { de: 'Was die Geschwister beruflich machen.', en: 'What the siblings do.' },
          { de: 'Lustige Kindheitsgeschichten.', en: 'Funny childhood stories.' },
        ],
      },
      {
        title: { de: 'Besser nicht', en: 'Topics to avoid' },
        items: [
          { de: 'Über deine Partnerin lästern.', en: 'Gossip about your partner.' },
          { de: 'Privatgespräche weitergeben.', en: 'Pass on private talks.' },
          { de: 'Die Beziehung ausfragen lassen.', en: 'Let them interrogate you about the relationship.' },
        ],
      },
      {
        title: { de: 'Tisch', en: 'Table manners' },
        items: [
          { de: 'Helfen, bevor du gefragt wirst.', en: 'Help before you are asked.' },
          { de: 'Nicht als Erster zugreifen.', en: 'Do not grab food first.' },
          { de: 'Glas absetzen, wenn du redest.', en: 'Put your glass down when you talk.' },
        ],
      },
      {
        title: { de: 'Bezahlen', en: 'Who pays' },
        items: [
          { de: 'Bei Geschwistern: abwechseln.', en: 'With siblings: take turns.' },
          { de: 'Wer einlädt, zahlt.', en: 'Whoever invites pays.' },
          { de: 'Kleinigkeiten nicht aufrechnen.', en: 'Do not keep score over small things.' },
        ],
      },
      {
        title: { de: 'Abschied', en: 'Goodbye' },
        items: [
          { de: 'Von allen verabschieden.', en: 'Say goodbye to everyone.' },
          { de: '„War schön mit euch.“', en: '“Good to see you all.”' },
          { de: 'Kontakt anbieten, nicht aufdrängen.', en: 'Offer to stay in touch, do not push.' },
        ],
      },
      {
        title: { de: 'Am Tag danach', en: 'The day after' },
        items: [
          { de: 'Kurze Nachricht an die Person, die du neu kennengelernt hast.', en: 'A short message to the person you just met.' },
          { de: '„Danke für den Samstag, hat Spaß gemacht.“', en: '“Thanks for Saturday, I had fun.”' },
        ],
      },
    ],
  },
];

// Every card phrasing also sits in the cheat sheet of its scene, in one place to read and copy.
const PHRASES: CheatSection = {
  title: { de: 'Formulierungen', en: 'Phrasings' },
  items: [],
};

export const SCENES: Scene[] = [...BASE_SCENES, ...EXTRA_SCENES].map(scene => {
  const items = CARDS.filter(c => c.scene === scene.id).map(c => c.back);
  return { ...scene, cheat: [...scene.cheat, { ...PHRASES, items }] };
});

export const getScene = (id: SceneId): Scene => SCENES.find(s => s.id === id) ?? SCENES[0];
