import type { Scene } from './scenes';

// Round 2 scenes: business dinner, phone call with another company, hotel or restaurant as a guest.
export const EXTRA_SCENES: Scene[] = [
  {
    id: 'business',
    title: { de: 'Geschäftsessen mit Vorgesetzten', en: 'Business dinner with your managers' },
    subtitle: {
      de: 'Abendessen mit deiner Führungskraft und dem Team. Acht Momente.',
      en: 'Dinner with your manager and the team. Eight moments.',
    },
    cast: {
      de: 'Du, deine Führungskraft und zwei Kolleginnen.',
      en: 'You, your manager and two colleagues.',
    },
    goal: {
      de: 'Einen guten Abend verbringen und dabei professionell bleiben.',
      en: 'Have a good evening and stay professional.',
    },
    steps: [
      {
        situation: {
          de: 'Deine Führungskraft hat das Team zum Essen eingeladen. Du kommst als Erste am Restaurant an.',
          en: 'Your manager has invited the team to dinner. You are the first to arrive at the restaurant.',
        },
        options: [
          {
            text: { de: 'Am Eingang warten, die anderen begrüßen und gemeinsam hineingehen.', en: 'Wait at the entrance, greet the others and walk in together.' },
            verdict: 'good',
            feedback: {
              de: 'So beginnt der Abend als Team, und niemand steht allein am Tisch.',
              en: 'The evening starts as a team, and nobody sits alone at the table.',
            },
          },
          {
            text: { de: 'Schon hineingehen und am Tisch auf die anderen warten.', en: 'Go in and wait at the table for the others.' },
            verdict: 'mixed',
            feedback: {
              de: 'Nicht falsch, aber die Begrüßung am Eingang geht verloren.',
              en: 'Not wrong, but you miss the greeting at the entrance.',
            },
          },
          {
            text: { de: 'Zehn Minuten später kommen, damit du nicht zu früh wirkst.', en: 'Arrive ten minutes late so you do not look too eager.' },
            verdict: 'poor',
            feedback: {
              de: 'Zu spät wirkt nicht locker. Die Führungskraft und das Team warten ohne dich.',
              en: 'Being late does not look relaxed. Your manager and the team wait without you.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Alle sitzen. Deine Führungskraft fragt, ob du etwas trinken möchtest.',
          en: 'Everyone is seated. Your manager asks whether you would like a drink.',
        },
        options: [
          {
            text: { de: '„Gerne ein Wasser, danke.“', en: '“A water for me, thank you.”' },
            verdict: 'good',
            feedback: {
              de: 'Klar und höflich. Wenn du später ein Glas Wein möchtest, kannst du es immer noch sagen.',
              en: 'Clear and polite. If you want a glass of wine later, you can still say so.',
            },
          },
          {
            text: { de: '„Ich nehme das Gleiche wie Sie.“', en: '“I’ll have the same as you.”' },
            verdict: 'mixed',
            feedback: {
              de: 'Höflich gemeint, aber du weißt nicht, was du bekommst. Frag lieber nach der Karte.',
              en: 'Politely meant, but you do not know what you will get. Ask for the menu instead.',
            },
          },
          {
            text: { de: '„Einen doppelten Gin, bitte.“', en: '“A double gin, please.”' },
            verdict: 'poor',
            feedback: {
              de: 'Am Abend mit Vorgesetzten bleibt Alkohol klein. Ein volles Glas macht das Gespräch nicht leichter.',
              en: 'At an evening with managers, keep alcohol small. A full glass does not make the conversation easier.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Deine Führungskraft fragt, wie dein Projekt läuft.',
          en: 'Your manager asks how your project is going.',
        },
        options: [
          {
            text: { de: 'Kurz antworten, ohne Fachbegriffe, und eine Frage zurückstellen.', en: 'Answer briefly, without jargon, and ask a question back.' },
            verdict: 'good',
            feedback: {
              de: 'Drei Sätze zeigen, dass du den Überblick hast. Die Rückfrage hält das Gespräch am Tisch.',
              en: 'Three sentences show you have the overview. The question back keeps the table talking.',
            },
          },
          {
            text: { de: 'Jedes Detail und jeden Termin aufzählen.', en: 'List every detail and every deadline.' },
            verdict: 'mixed',
            feedback: {
              de: 'Am Esstisch hört nach zwei Minuten niemand mehr zu. Das Detail passt in ein Gespräch unter vier Augen.',
              en: 'At the dinner table nobody listens after two minutes. The detail belongs in a one-to-one talk.',
            },
          },
          {
            text: { de: 'Sagen, dass alles schlecht läuft, und auf die nächste Frage warten.', en: 'Say that everything is going badly and wait for the next question.' },
            verdict: 'poor',
            feedback: {
              de: 'Ehrlich ist gut, ohne Vorschlag klingt es aber nach Klage. Nenne eine Sache, die du änderst.',
              en: 'Honesty is good, but without a suggestion it sounds like a complaint. Name one thing you will change.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Ein Kollege macht einen Witz über deine Abteilung.',
          en: 'A colleague makes a joke about your department.',
        },
        options: [
          {
            text: { de: 'Kurz mitlachen und sachlich bleiben.', en: 'Laugh briefly and stay matter-of-fact.' },
            verdict: 'good',
            feedback: {
              de: 'Wer einen Witz aushält, ohne nachzutreten, wirkt souverän.',
              en: 'Taking a joke without hitting back looks confident.',
            },
          },
          {
            text: { de: 'Mit einem schärferen Witz über ihn kontern.', en: 'Hit back with a sharper joke about him.' },
            verdict: 'mixed',
            feedback: {
              de: 'Am Tisch mit Vorgesetzten wird aus einem Witz schnell ein Duell.',
              en: 'At a table with managers, a joke turns into a duel quickly.',
            },
          },
          {
            text: { de: 'Laut mitlachen und über die eigene Abteilung herziehen.', en: 'Laugh loudly and join in running down your own department.' },
            verdict: 'poor',
            feedback: {
              de: 'Wer die eigene Abteilung klein macht, wirkt selbst klein. Ein Satz reicht.',
              en: 'Whoever talks down their own department talks themselves down. One sentence is enough.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Die Teller stehen vor euch. Deine Führungskraft spricht noch.',
          en: 'The plates are in front of you. Your manager is still speaking.',
        },
        options: [
          {
            text: { de: 'Warten, bis sie fertig ist oder dir zunickt.', en: 'Wait until they finish or nod to you.' },
            verdict: 'good',
            feedback: {
              de: 'Eine Minute Geduld kostet nichts und zeigt Respekt.',
              en: 'A minute of patience costs nothing and shows respect.',
            },
          },
          {
            text: { de: 'Leise anfangen, solange sie spricht.', en: 'Start quietly while they are speaking.' },
            verdict: 'mixed',
            feedback: {
              de: 'Es fällt auf. Wer wartet, wird nicht hungriger als du.',
              en: 'People notice. Waiting does not make you any hungrier.',
            },
          },
          {
            text: { de: 'Zugreifen, bevor jemand sein Glas erhoben hat.', en: 'Start before anyone has raised their glass.' },
            verdict: 'poor',
            feedback: {
              de: 'Am Anfang des Essens wird oft angestoßen. Ohne Glas wirkt es eilig.',
              en: 'People often toast at the start of a meal. Without a glass it looks rushed.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Das Gespräch kommt auf Gehalt und die nächste Beförderung.',
          en: 'The conversation turns to salary and the next promotion.',
        },
        options: [
          {
            text: { de: 'Ruhig antworten, wenn du gefragt wirst, und Details auf ein Gespräch unter vier Augen verschieben.', en: 'Answer calmly when asked, and move details to a one-to-one talk.' },
            verdict: 'good',
            feedback: {
              de: 'Am Tisch gehört nur der Rahmen hin. Der Rest braucht einen Termin, keine Runde Zuhörer.',
              en: 'Only the outline belongs at the table. The rest needs a meeting, not an audience.',
            },
          },
          {
            text: { de: 'Am Tisch über dein Wunschgehalt verhandeln.', en: 'Negotiate your desired salary at the table.' },
            verdict: 'mixed',
            feedback: {
              de: 'Die Kollegen hören zu, und die Führungskraft ist nicht vorbereitet. Ein Termin ist besser.',
              en: 'Colleagues are listening and your manager is not prepared. A meeting is better.',
            },
          },
          {
            text: { de: 'Sagen, dass du mehr verdienst als alle am Tisch.', en: 'Say that you earn more than everyone at the table.' },
            verdict: 'poor',
            feedback: {
              de: 'Das bleibt hängen, und zwar nicht als Kompliment für dich.',
              en: 'That sticks, and not as a compliment to you.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Kellner bringt die Rechnung. Du bist neu im Team.',
          en: 'The waiter brings the bill. You are new on the team.',
        },
        options: [
          {
            text: { de: 'Kurz fragen, ob du dich beteiligen sollst.', en: 'Ask briefly whether you should contribute.' },
            verdict: 'good',
            feedback: {
              de: 'Die Frage zeigt Haltung, ohne die Runde zu sprengen. Meist lädt die Führungskraft ein.',
              en: 'The question shows manners without breaking the round. Usually your manager treats.',
            },
          },
          {
            text: { de: 'Heimlich bezahlen, während die anderen reden.', en: 'Pay in secret while the others are talking.' },
            verdict: 'mixed',
            feedback: {
              de: 'Großzügig gemeint, aber es stellt die Einladung in Frage. Frag lieber.',
              en: 'Generous, but it questions the invitation. Ask instead.',
            },
          },
          {
            text: { de: 'Das Portemonnaie offen auf den Tisch legen und warten.', en: 'Put your wallet on the table and wait.' },
            verdict: 'poor',
            feedback: {
              de: 'Das macht die Rechnung zum Thema des Abends.',
              en: 'That makes the bill the topic of the evening.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Abend endet. Alle stehen auf.',
          en: 'The evening ends. Everyone gets up.',
        },
        options: [
          {
            text: { de: 'Sich bei der Führungskraft bedanken, etwas Konkretes vom Abend nennen und sich von allen verabschieden.', en: 'Thank your manager, name something specific from the evening and say goodbye to everyone.' },
            verdict: 'good',
            feedback: {
              de: 'Ein konkreter Dank bleibt besser in Erinnerung als eine Formel.',
              en: 'A specific thank-you is remembered better than a formula.',
            },
          },
          {
            text: { de: 'Kurz winken und schnell zur Tür gehen.', en: 'Wave briefly and head for the door.' },
            verdict: 'mixed',
            feedback: {
              de: 'Am Ende entsteht der letzte Eindruck. Zwei Minuten kosten nichts.',
              en: 'The last impression forms at the end. Two minutes cost nothing.',
            },
          },
          {
            text: { de: 'Als Erste gehen, ohne Tschüss zu sagen.', en: 'Leave first without saying goodbye.' },
            verdict: 'poor',
            feedback: {
              de: 'Der Abschied gehört zum Abend. Such kurz die Runde.',
              en: 'The goodbye is part of the evening. Find the group for a moment.',
            },
          },
        ],
      },
    ],
    cheat: [
      {
        title: { de: 'Anziehen', en: 'What to wear' },
        items: [
          { de: 'Lieber eine Stufe zu ordentlich als zu locker.', en: 'Better one step too neat than too casual.' },
          { de: 'Was du zu einem Kundentermin tragen würdest.', en: 'What you would wear to a client meeting.' },
          { de: 'Saubere Schuhe, frische Kleidung.', en: 'Clean shoes, fresh clothes.' },
        ],
      },
      {
        title: { de: 'Was du mitbringst', en: 'What to bring' },
        items: [
          { de: 'Notizbuch und Stift statt Handy.', en: 'A notebook and pen instead of your phone.' },
          { de: 'Leere Hände zum Essen.', en: 'Empty hands at the table.' },
          { de: 'Firmenkarte für den Notfall.', en: 'A business card for the unexpected.' },
        ],
      },
      {
        title: { de: 'Begrüßung', en: 'Greeting' },
        items: [
          { de: '„Guten Abend“ mit Blickkontakt.', en: '“Good evening” with eye contact.' },
          { de: 'Hand geben, wenn sie angeboten wird.', en: 'Shake hands when a hand is offered.' },
          { de: 'Warten, bis dir ein Platz gezeigt wird.', en: 'Wait until you are shown a seat.' },
        ],
      },
      {
        title: { de: 'Small Talk', en: 'Small talk that works' },
        items: [
          { de: 'Projekt, Anfahrt, Wetter.', en: 'The project, the journey, the weather.' },
          { de: 'Frag nach dem Werdegang deiner Führungskraft.', en: 'Ask your manager about their career path.' },
          { de: 'Ein ehrliches Wort zum Restaurant.', en: 'One honest word about the restaurant.' },
        ],
      },
      {
        title: { de: 'Besser nicht', en: 'Topics to avoid' },
        items: [
          { de: 'Gehalt und Beförderung am Tisch.', en: 'Salary and promotion at the table.' },
          { de: 'Alkohol als Mutmacher.', en: 'Alcohol as a courage booster.' },
          { de: 'Über Kollegen lästern.', en: 'Gossip about colleagues.' },
        ],
      },
      {
        title: { de: 'Tisch', en: 'Table manners' },
        items: [
          { de: 'Warten, bis alle sitzen und Essen haben.', en: 'Wait until everyone is seated and has food.' },
          { de: 'Handy weg, Ellenbogen runter.', en: 'Phone away, elbows off the table.' },
          { de: 'Glas absetzen, wenn du sprichst.', en: 'Put your glass down when you speak.' },
        ],
      },
      {
        title: { de: 'Rechnung', en: 'The bill' },
        items: [
          { de: 'Kurz fragen, ob du dich beteiligst.', en: 'Ask briefly whether to contribute.' },
          { de: 'Nicht heimlich bezahlen.', en: 'Do not pay in secret.' },
          { de: 'Spesen nicht am Tisch klären.', en: 'Do not sort out expenses at the table.' },
        ],
      },
      {
        title: { de: 'Abschied', en: 'Goodbye' },
        items: [
          { de: 'Bei der Person bedanken, die eingeladen hat.', en: 'Thank the person who invited you.' },
          { de: 'Ein konkretes Detail nennen.', en: 'Name one specific detail.' },
          { de: 'Von allen verabschieden.', en: 'Say goodbye to everyone.' },
        ],
      },
      {
        title: { de: 'Am Tag danach', en: 'The day after' },
        items: [
          { de: '„Danke noch einmal für den schönen Abend.“', en: '“Thanks again for the lovely evening.”' },
          { de: 'Eine kurze Mail an die Führungskraft reicht.', en: 'A short email to your manager is enough.' },
          { de: 'Lob nicht übertreiben.', en: 'Do not overdo the praise.' },
        ],
      },
    ],
  },
  {
    id: 'call',
    title: { de: 'Telefonat mit einer fremden Firma', en: 'Call with an unfamiliar company' },
    subtitle: {
      de: 'Annehmen, weiterverbinden, zurückrufen. Acht Momente am Telefon.',
      en: 'Answer, transfer, call back. Eight moments on the phone.',
    },
    cast: {
      de: 'Du am Empfang, ein Anrufer von einer fremden Firma.',
      en: 'You at reception, a caller from another company.',
    },
    goal: {
      de: 'Den Anruf sauber annehmen, weiterverbinden oder einen Rückruf zusagen.',
      en: 'Take the call cleanly, transfer it or promise a callback.',
    },
    steps: [
      {
        situation: {
          de: 'Das Telefon klingelt. Auf dem Display steht eine Nummer, die du nicht kennst.',
          en: 'The phone rings. The display shows a number you do not know.',
        },
        options: [
          {
            text: { de: 'Nach dem zweiten Klingeln abnehmen: „Guten Tag, hier ist der Empfang. Was kann ich für Sie tun?“', en: 'Answer after the second ring: “Good morning, this is reception. How can I help you?”' },
            verdict: 'good',
            feedback: {
              de: 'Name und Frage geben dem Anrufer sofort Orientierung.',
              en: 'Your name and the question give the caller orientation right away.',
            },
          },
          {
            text: { de: 'Abnehmen und nur „Hallo?“ sagen.', en: 'Answer with just “Hello?”' },
            verdict: 'mixed',
            feedback: {
              de: 'Der Anrufer weiß nicht, wo er gelandet ist. Ein Satz mit Name reicht.',
              en: 'The caller does not know where they have landed. One sentence with your name is enough.',
            },
          },
          {
            text: { de: 'Klingeln lassen, bis es aufhört.', en: 'Let it ring until it stops.' },
            verdict: 'poor',
            feedback: {
              de: 'Wer nicht abnimmt, zwingt den Anrufer zu einem neuen Versuch. Zweimal klingeln, dann ran.',
              en: 'Not answering forces the caller to try again. Two rings, then pick up.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Anrufer fragt nach Frau Berger aus der Buchhaltung.',
          en: 'The caller asks for Ms Berger from accounts.',
        },
        options: [
          {
            text: { de: '„Darf ich fragen, wer spricht?“ Und dann weiterverbinden oder einen Rückruf anbieten.', en: '“May I ask who is calling?” Then transfer the call or offer a callback.' },
            verdict: 'good',
            feedback: {
              de: 'Der Name hilft Frau Berger, und du weißt, worum es geht.',
              en: 'The name helps Ms Berger, and you know what the call is about.',
            },
          },
          {
            text: { de: 'Sofort weiterverbinden, ohne nach dem Namen zu fragen.', en: 'Transfer right away without asking for the name.' },
            verdict: 'mixed',
            feedback: {
              de: 'Frau Berger nimmt ab und weiß nicht, wer dran ist.',
              en: 'Ms Berger picks up and does not know who is calling.',
            },
          },
          {
            text: { de: 'Sagen, dass du niemanden mit dem Namen kennst, und auflegen.', en: 'Say you know nobody by that name and hang up.' },
            verdict: 'poor',
            feedback: {
              de: 'Die Buchhaltung hat viele Namen. Ein Blick in die Liste löst das Problem in Sekunden.',
              en: 'Accounts has many names. One look at the list solves this in seconds.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Frau Berger nimmt ab, ist aber gerade in einem Gespräch.',
          en: 'Ms Berger picks up but is in the middle of a conversation.',
        },
        options: [
          {
            text: { de: '„Frau Berger ist gerade im Gespräch. Kann ich etwas ausrichten oder soll sie zurückrufen?“', en: '“Ms Berger is on another call. Can I take a message, or should she call you back?”' },
            verdict: 'good',
            feedback: {
              de: 'Der Anrufer bekommt eine Wahl und bleibt freundlich.',
              en: 'The caller gets a choice and stays friendly.',
            },
          },
          {
            text: { de: '„Sie ist beschäftigt.“ Sagen und warten.', en: 'Say “She is busy” and wait.' },
            verdict: 'mixed',
            feedback: {
              de: 'Die Auskunft ist richtig, hilft aber nicht weiter.',
              en: 'The answer is correct but does not help.',
            },
          },
          {
            text: { de: '„Keine Ahnung, rufen Sie später noch mal an.“', en: '“No idea, call again later.”' },
            verdict: 'poor',
            feedback: {
              de: 'So fühlt sich der Anrufer abgewiesen. Zwei Sätze mehr ändern alles.',
              en: 'That makes the caller feel turned away. Two more sentences change everything.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Der Anrufer hinterlässt eine Nachricht mit seiner Nummer.',
          en: 'The caller leaves a message with his number.',
        },
        options: [
          {
            text: { de: 'Mitschreiben und am Ende wiederholen: „Ich wiederhole: 089 412 34 56, Herr Albrecht von Nordlicht.“', en: 'Write it down and repeat at the end: “Let me repeat: 089 412 34 56, Mr Albrecht from Nordlicht.”' },
            verdict: 'good',
            feedback: {
              de: 'Zahlen sind am Telefon schwer zu verstehen. Die Wiederholung verhindert einen Rückruf ins Leere.',
              en: 'Numbers are hard to catch on the phone. Repeating them prevents a callback that goes nowhere.',
            },
          },
          {
            text: { de: 'Nur den Namen notieren.', en: 'Write down only the name.' },
            verdict: 'mixed',
            feedback: {
              de: 'Ohne Nummer und Firma wird der Rückruf schwierig.',
              en: 'Without the number and company, the callback gets difficult.',
            },
          },
          {
            text: { de: 'Sich nichts notieren und hoffen, dass du es dir merken kannst.', en: 'Write nothing down and hope you remember.' },
            verdict: 'poor',
            feedback: {
              de: 'Niemand merkt sich sieben Ziffern. Stift und Papier liegen am Platz.',
              en: 'Nobody remembers seven digits. Pen and paper are at your desk.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Du verbindest den Anrufer weiter.',
          en: 'You transfer the caller.',
        },
        options: [
          {
            text: { de: 'Kurz ansagen, wer jetzt dran ist: „Ich verbinde Sie mit Frau Berger.“', en: 'Say briefly who is coming next: “I am connecting you to Ms Berger.”' },
            verdict: 'good',
            feedback: {
              de: 'Der Anrufer weiß, was passiert, und legt nicht aus Versehen auf.',
              en: 'The caller knows what is happening and does not hang up by mistake.',
            },
          },
          {
            text: { de: 'Einfach durchstellen, ohne etwas zu sagen.', en: 'Just put the call through without a word.' },
            verdict: 'mixed',
            feedback: {
              de: 'Manche warten dann in der Leitung und wundern sich.',
              en: 'Some then wait on the line and wonder why.',
            },
          },
          {
            text: { de: 'Den Hörer weitergeben, ohne zu prüfen, ob jemand abnimmt.', en: 'Hand over the receiver without checking that someone picks up.' },
            verdict: 'poor',
            feedback: {
              de: 'Wenn niemand abnimmt, landet der Anrufer wieder bei dir und ist genervt.',
              en: 'If nobody picks up, the caller ends up back with you and is annoyed.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Du hast Frau Berger auf den Rückruf hingewiesen. Es ist 17:40 Uhr, die fremde Firma schließt um 18 Uhr.',
          en: 'You have told Ms Berger about the callback. It is 17:40 and the other company closes at 18:00.',
        },
        options: [
          {
            text: { de: 'Frau Berger erinnern und, falls sie es nicht mehr schafft, noch heute selbst zurückrufen.', en: 'Remind Ms Berger and, if she cannot make it, call back yourself today.' },
            verdict: 'good',
            feedback: {
              de: 'Ein Rückruf am selben Tag bleibt eine Zusage. Morgen ist er schon eine Entschuldigung.',
              en: 'A callback on the same day keeps the promise. Tomorrow it is already an apology.',
            },
          },
          {
            text: { de: 'Morgen früh zurückrufen, ohne Bescheid zu geben.', en: 'Call back tomorrow morning without a message.' },
            verdict: 'mixed',
            feedback: {
              de: 'Besser als nie, aber der Anrufer wartet länger als nötig.',
              en: 'Better than never, but the caller waits longer than needed.',
            },
          },
          {
            text: { de: 'Den Rückruf vergessen. Der Anrufer meldet sich schon.', en: 'Forget the callback. The caller will get in touch.' },
            verdict: 'poor',
            feedback: {
              de: 'Wer sich nicht meldet, verliert den Auftrag oft an die Firma, die zurückruft.',
              en: 'Whoever does not call back often loses the job to the company that does.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Du rufst zurück und erreicht eine Kollegin, die nicht weiß, worum es geht.',
          en: 'You call back and reach a colleague who does not know what it is about.',
        },
        options: [
          {
            text: { de: '„Guten Tag, ich rufe zurück wegen der Anfrage von heute Nachmittag. Es geht um die Lieferung.“', en: '“Good afternoon, I am returning your call about this afternoon’s request. It is about the delivery.”' },
            verdict: 'good',
            feedback: {
              de: 'Firma, Anlass, dein Name. So kann die Kollegin dich verbinden.',
              en: 'Company, reason, your name. That lets the colleague connect you.',
            },
          },
          {
            text: { de: '„Ich rufe zurück.“ Sagen und warten.', en: 'Say “I am calling back” and wait.' },
            verdict: 'mixed',
            feedback: {
              de: 'Die Kollegin muss jetzt raten, wer du bist und was du willst.',
              en: 'Now the colleague has to guess who you are and what you want.',
            },
          },
          {
            text: { de: '„Sie haben angerufen. Wissen Sie noch, warum?“', en: '“You called me. Do you remember why?”' },
            verdict: 'poor',
            feedback: {
              de: 'Der Ton wirkt vorwurfsvoll. Ein Satz zum Anlass ist leichter für beide.',
              en: 'The tone sounds accusing. One sentence about the reason is easier for both.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Das Telefonat ist beendet. Was machst du zuerst?',
          en: 'The call is over. What do you do first?',
        },
        options: [
          {
            text: { de: 'Kurz notieren, wer angerufen hat, worum es ging und was du zugesagt hast.', en: 'Write down who called, what it was about and what you promised.' },
            verdict: 'good',
            feedback: {
              de: 'Drei Zeilen, und niemand muss sich später an das Gespräch erinnern.',
              en: 'Three lines, and nobody has to remember the call later.',
            },
          },
          {
            text: { de: 'Die Notiz erst am Abend schreiben.', en: 'Write the note in the evening.' },
            verdict: 'mixed',
            feedback: {
              de: 'Meist bleibt dann nur die Hälfte hängen.',
              en: 'Usually only half of it is left by then.',
            },
          },
          {
            text: { de: 'Nichts notieren, es war ja nur ein kurzes Gespräch.', en: 'Write nothing, it was only a short call.' },
            verdict: 'poor',
            feedback: {
              de: 'Gerade kurze Anrufe haben eine Nummer und eine Zusage, die niemand behält.',
              en: 'Short calls in particular carry a number and a promise that nobody remembers.',
            },
          },
        ],
      },
    ],
    cheat: [
      {
        title: { de: 'Vor dem Anruf', en: 'Before the call' },
        items: [
          { de: 'Notizblock und Stift bereitlegen.', en: 'Keep a notepad and pen ready.' },
          { de: 'Lächeln, das hört man.', en: 'Smile, people hear it.' },
          { de: 'Langsam und deutlich sprechen.', en: 'Speak slowly and clearly.' },
        ],
      },
      {
        title: { de: 'Zuhören', en: 'Listening' },
        items: [
          { de: 'Ausreden lassen.', en: 'Let the caller finish.' },
          { de: 'Bei Zahlen nachfragen.', en: 'Check numbers back.' },
          { de: 'Am Ende zusammenfassen.', en: 'Summarise at the end.' },
        ],
      },
      {
        title: { de: 'Annehmen', en: 'Answering' },
        items: [
          { de: '„Guten Tag, hier ist der Empfang.“', en: '“Good morning, this is reception.”' },
          { de: 'Nach dem zweiten Klingeln abnehmen.', en: 'Pick up after the second ring.' },
          { de: 'Freundlich und ruhig bleiben.', en: 'Stay friendly and calm.' },
        ],
      },
      {
        title: { de: 'Weiterverbinden', en: 'Transferring' },
        items: [
          { de: '„Darf ich fragen, wer spricht?“', en: '“May I ask who is calling?”' },
          { de: '„Ich verbinde Sie mit Frau Berger.“', en: '“I am connecting you to Ms Berger.”' },
          { de: 'Warten, bis jemand abnimmt.', en: 'Wait until someone picks up.' },
        ],
      },
      {
        title: { de: 'Besser nicht', en: 'Topics to avoid' },
        items: [
          { de: '„Keine Ahnung.“', en: '“No idea.”' },
          { de: 'Ohne Nachricht warten lassen.', en: 'Leaving someone waiting without a message.' },
          { de: 'Essen oder Kaugummi am Telefon.', en: 'Eating or chewing gum on the phone.' },
        ],
      },
      {
        title: { de: 'Am Telefon', en: 'On the phone' },
        items: [
          { de: '„Einen Moment bitte.“', en: '“One moment, please.”' },
          { de: '„Könnten Sie das wiederholen?“', en: '“Could you repeat that?”' },
          { de: '„Ich wiederhole: …“', en: '“Let me repeat: …”' },
        ],
      },
      {
        title: { de: 'Zurückrufen', en: 'Calling back' },
        items: [
          { de: 'Noch am selben Tag zurückrufen.', en: 'Call back the same day.' },
          { de: '„Ich rufe zurück wegen Ihrer Anfrage.“', en: '“I am returning your call about your request.”' },
          { de: 'Firma und Namen nennen.', en: 'Give your company and your name.' },
        ],
      },
      {
        title: { de: 'Nachricht auf dem Band', en: 'Voicemail' },
        items: [
          { de: '„Guten Tag, ich rufe wegen Ihrer Bestellung an.“', en: '“Good morning, I am calling about your order.”' },
          { de: 'Rückrufnummer langsam nennen.', en: 'Say your number slowly.' },
          { de: '„Sie erreichen mich bis 17 Uhr.“', en: '“You can reach me until 17:00.”' },
        ],
      },
      {
        title: { de: 'Nach dem Anruf', en: 'After the call' },
        items: [
          { de: 'Anruf in zwei Sätzen notieren.', en: 'Note the call in two sentences.' },
          { de: 'Zugesagten Rückruf eintragen.', en: 'Put the promised callback in your calendar.' },
          { de: 'Weitergabe an die richtige Person.', en: 'Pass it on to the right person.' },
        ],
      },
    ],
  },
  {
    id: 'guest',
    title: { de: 'Hotel oder Restaurant als Gast', en: 'Hotel or restaurant as a guest' },
    subtitle: {
      de: 'Reservieren, reklamieren, Trinkgeld geben. Acht Momente als Gast.',
      en: 'Book, complain, leave a tip. Eight moments as a guest.',
    },
    cast: {
      de: 'Du als Gast, die Bedienung und die Rezeption.',
      en: 'You as the guest, the waiting staff and reception.',
    },
    goal: {
      de: 'Reservieren, ruhig reklamieren und beim Trinkgeld ein gutes Maß finden.',
      en: 'Book, complain calmly and find a good measure for the tip.',
    },
    steps: [
      {
        situation: {
          de: 'Du willst für Samstagabend einen Tisch für vier Personen reservieren.',
          en: 'You want to book a table for four on Saturday evening.',
        },
        options: [
          {
            text: { de: 'Uhrzeit, Personenzahl und deinen Namen nennen, am Telefon oder online.', en: 'Give the time, the number of people and your name, on the phone or online.' },
            verdict: 'good',
            feedback: {
              de: 'Mit diesen drei Angaben findet das Restaurant euch am Samstag sofort.',
              en: 'With these three details the restaurant finds your table on Saturday right away.',
            },
          },
          {
            text: { de: 'Am Samstag einfach hingehen und hoffen, dass ein Tisch frei ist.', en: 'Just show up on Saturday and hope a table is free.' },
            verdict: 'mixed',
            feedback: {
              de: 'Kann klappen, muss aber nicht. Ein Anruf vorher spart das Warten.',
              en: 'It can work, but it does not have to. One call saves the wait.',
            },
          },
          {
            text: { de: 'Nur deinen Namen nennen und sonst nichts.', en: 'Give only your name and nothing else.' },
            verdict: 'poor',
            feedback: {
              de: 'Ohne Uhrzeit und Personenzahl kann niemand einen Tisch planen.',
              en: 'Without time and number of people nobody can plan a table.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Du kommst mit deinen Gästen zehn Minuten zu spät zur Reservation.',
          en: 'You arrive ten minutes late for your booking with your guests.',
        },
        options: [
          {
            text: { de: 'Kurz Bescheid sagen: „Wir haben um acht reserviert. Entschuldigung, dass es etwas später wurde.“', en: 'Let them know briefly: “We have a booking at eight. Sorry we are a little late.”' },
            verdict: 'good',
            feedback: {
              de: 'Das Restaurant kann den Tisch halten, statt ihn weiterzugeben.',
              en: 'The restaurant can hold the table instead of giving it away.',
            },
          },
          {
            text: { de: 'Nichts sagen und auf einen freien Tisch warten.', en: 'Say nothing and wait for a free table.' },
            verdict: 'mixed',
            feedback: {
              de: 'Der Tisch wird vielleicht schon vergeben. Ein Satz verhindert das.',
              en: 'The table may already be given away. One sentence prevents that.',
            },
          },
          {
            text: { de: 'Sich beschweren, dass euer Tisch noch besetzt ist.', en: 'Complain that your table is still taken.' },
            verdict: 'poor',
            feedback: {
              de: 'Ihr seid zu spät, nicht das Restaurant. Der Ton entscheidet.',
              en: 'You are late, not the restaurant. The tone decides.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Die Bedienung fragt nach deiner Bestellung und du kennst ein Gericht nicht.',
          en: 'The server asks for your order and you do not know one of the dishes.',
        },
        options: [
          {
            text: { de: 'Freundlich fragen: „Können Sie mir sagen, was in der Sauce ist?“', en: 'Ask kindly: “Could you tell me what is in the sauce?”' },
            verdict: 'good',
            feedback: {
              de: 'Fragen kostet nichts und schützt vor Überraschungen auf dem Teller oder im Allergiefall.',
              en: 'Asking costs nothing and avoids surprises on the plate or with allergies.',
            },
          },
          {
            text: { de: 'Das Gericht bestellen und hoffen, dass es passt.', en: 'Order the dish and hope it works for you.' },
            verdict: 'mixed',
            feedback: {
              de: 'Meist geht es gut. Wenn nicht, steht das Essen vor dir und du kannst es nicht essen.',
              en: 'Usually it works out. If not, the food sits in front of you and you cannot eat it.',
            },
          },
          {
            text: { de: 'Sagen, dass die Karte nichts hergibt.', en: 'Say the menu has nothing worth eating.' },
            verdict: 'poor',
            feedback: {
              de: 'Die Bedienung hat nicht gekocht. Sag, was du suchst, dann hilft sie dir.',
              en: 'The server did not cook. Say what you are looking for and they will help you.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Das Essen kommt und ist kalt.',
          en: 'The food arrives and it is cold.',
        },
        options: [
          {
            text: { de: 'Ruhig die Bedienung ansprechen: „Entschuldigung, mein Essen ist kalt. Könnten Sie es bitte noch einmal mitnehmen?“', en: 'Speak to the server calmly: “Excuse me, my food is cold. Could you please take it back?”' },
            verdict: 'good',
            feedback: {
              de: 'Konkret, höflich, ohne Schuldzuweisung. So wird repariert, statt diskutiert.',
              en: 'Concrete, polite, no blame. That gets it fixed instead of debated.',
            },
          },
          {
            text: { de: 'Nichts sagen und es aufessen.', en: 'Say nothing and eat it.' },
            verdict: 'mixed',
            feedback: {
              de: 'Das Restaurant erfährt nichts und du zahlst für etwas, das dir nicht geschmeckt hat.',
              en: 'The restaurant learns nothing and you pay for something you did not enjoy.',
            },
          },
          {
            text: { de: 'Laut werden und nach dem Koch rufen.', en: 'Get loud and call for the chef.' },
            verdict: 'poor',
            feedback: {
              de: 'Andere Gäste schauen, und die Küche wird nicht schneller. Ein ruhiger Satz reicht.',
              en: 'Other guests stare and the kitchen does not get faster. One calm sentence is enough.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Im Hotelzimmer funktioniert der Schlüssel nicht.',
          en: 'In your hotel room the key card does not work.',
        },
        options: [
          {
            text: { de: 'An der Rezeption anrufen: „Mein Schlüssel funktioniert nicht. Könnten Sie mir bitte helfen?“', en: 'Call reception: “My key does not work. Could you help me, please?”' },
            verdict: 'good',
            feedback: {
              de: 'Das Problem ist bekannt und wird in Minuten gelöst.',
              en: 'The problem is known and solved in minutes.',
            },
          },
          {
            text: { de: 'So lange probieren, bis es klappt.', en: 'Keep trying until it works.' },
            verdict: 'mixed',
            feedback: {
              de: 'Oft ist der Akku leer. Die Rezeption tauscht die Karte, statt dass du im Flur stehst.',
              en: 'Often the battery is empty. Reception swaps the card instead of leaving you in the hallway.',
            },
          },
          {
            text: { de: 'In der Empfangshalle laut werden.', en: 'Get loud in the lobby.' },
            verdict: 'poor',
            feedback: {
              de: 'Laut sein macht dich nicht schneller zum Gast mit funktionierendem Schlüssel.',
              en: 'Being loud does not get you a working key any faster.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Die Rechnung kommt und ein Posten ist doppelt.',
          en: 'The bill arrives and one item is listed twice.',
        },
        options: [
          {
            text: { de: 'Ruhig auf den Posten zeigen: „Ich glaube, der Nachtisch steht zweimal drauf.“', en: 'Point to the item calmly: “I think the dessert is on the bill twice.”' },
            verdict: 'good',
            feedback: {
              de: 'Die Bedienung prüft es und korrigiert. Fehler passieren in jedem Haus.',
              en: 'The server checks and corrects it. Mistakes happen in every place.',
            },
          },
          {
            text: { de: 'Kommentarlos bezahlen.', en: 'Pay without a word.' },
            verdict: 'mixed',
            feedback: {
              de: 'Verständlich, wenn es klein ist. Bei größeren Beträgen ärgerst du dich später.',
              en: 'Understandable if it is small. With larger amounts you will be annoyed later.',
            },
          },
          {
            text: { de: 'Sagen, dass du gar nichts zahlst.', en: 'Say you will pay nothing at all.' },
            verdict: 'poor',
            feedback: {
              de: 'Das ist eine Eskalation, die niemand will. Ein Posten ist kein Grund für die ganze Rechnung.',
              en: 'That is an escalation nobody wants. One item is no reason to refuse the whole bill.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Alles war gut. Die Rechnung ist 42,80 Euro und du willst Trinkgeld geben.',
          en: 'Everything was good. The bill is 42.80 euros and you want to leave a tip.',
        },
        options: [
          {
            text: { de: 'Auf 45 Euro aufrunden oder etwa zehn Prozent geben.', en: 'Round up to 45 euros or give about ten percent.' },
            verdict: 'good',
            feedback: {
              de: 'Ruhig, passend und im Rahmen. Der Betrag muss nicht perfekt sein.',
              en: 'Calm, fitting and in range. The amount does not have to be perfect.',
            },
          },
          {
            text: { de: 'Genau passend zahlen, auf den Cent.', en: 'Pay to the exact cent.' },
            verdict: 'mixed',
            feedback: {
              de: 'Nicht verboten, wirkt aber knausrig, wenn der Service gut war.',
              en: 'Not forbidden, but it looks stingy when the service was good.',
            },
          },
          {
            text: { de: 'Nichts geben und laut erklären, dass Service im Preis steckt.', en: 'Give nothing and announce loudly that service is included.' },
            verdict: 'poor',
            feedback: {
              de: 'Du musst nicht geben. Die Erklärung gegenüber der Bedienung ist aber erniedrigend.',
              en: 'You do not have to tip. The lecture to the server is humiliating, though.',
            },
          },
        ],
      },
      {
        situation: {
          de: 'Du checkst aus dem Hotel aus. Die Rezeption fragt, ob alles gepasst hat.',
          en: 'You check out of the hotel. Reception asks whether everything was fine.',
        },
        options: [
          {
            text: { de: 'Kurz ehrlich antworten, ein konkretes Detail nennen und sich bedanken.', en: 'Answer briefly and honestly, name something specific and say thank you.' },
            verdict: 'good',
            feedback: {
              de: 'Lob mit einem Detail klingt echt. Kritik, falls nötig, passt in einen ruhigen Satz.',
              en: 'Praise with a detail sounds real. Criticism, if needed, fits in one calm sentence.',
            },
          },
          {
            text: { de: '„War okay.“', en: '“It was okay.”' },
            verdict: 'mixed',
            feedback: {
              de: 'Nicht unhöflich, aber die Rezeption erfährt nichts, was ihr hilft.',
              en: 'Not rude, but reception learns nothing that helps them.',
            },
          },
          {
            text: { de: '„Das WLAN war schlecht, wie überall hier.“', en: '“The Wi-Fi was bad, like everywhere here.”' },
            verdict: 'poor',
            feedback: {
              de: 'Kritik am Ende ist erlaubt. Ein Vorwurf an alle trifft auch die, die sich gekümmert haben.',
              en: 'Criticism at the end is fine. A swipe at everyone also hits those who took care of you.',
            },
          },
        ],
      },
    ],
    cheat: [
      {
        title: { de: 'Auftreten', en: 'Demeanour' },
        items: [
          { de: 'Sauber und passend zum Haus.', en: 'Neat and fitting for the place.' },
          { de: 'Pünktlich oder kurz Bescheid sagen.', en: 'On time, or let them know briefly.' },
          { de: 'Handy lautlos.', en: 'Phone on silent.' },
        ],
      },
      {
        title: { de: 'Was du mitbringst', en: 'What to bring' },
        items: [
          { de: 'Reservierungsbestätigung auf dem Handy.', en: 'Booking confirmation on your phone.' },
          { de: 'Bargeld für Trinkgeld.', en: 'Cash for the tip.' },
          { de: 'Eine Karte zum Bezahlen.', en: 'A card for paying.' },
        ],
      },
      {
        title: { de: 'Ankommen', en: 'Arriving' },
        items: [
          { de: '„Guten Abend, ich habe reserviert.“', en: '“Good evening, I have a booking.”' },
          { de: 'Namen und Uhrzeit nennen.', en: 'Give your name and the time.' },
          { de: 'Mantel und Schirm abgeben.', en: 'Hand in your coat and umbrella.' },
        ],
      },
      {
        title: { de: 'Bestellen', en: 'Ordering' },
        items: [
          { de: '„Können Sie mir das erklären?“', en: '“Could you explain that to me?”' },
          { de: '„Was empfehlen Sie?“', en: '“What do you recommend?”' },
          { de: 'Allergien und Wünsche früh nennen.', en: 'Mention allergies and wishes early.' },
        ],
      },
      {
        title: { de: 'Besser nicht', en: 'Topics to avoid' },
        items: [
          { de: 'Lautstark beschweren.', en: 'Complaining loudly.' },
          { de: 'Das Personal für die Küche schelten.', en: 'Blaming the staff for the kitchen.' },
          { de: 'Andere Gäste auf Fehler hinweisen.', en: 'Pointing out other guests’ mistakes.' },
        ],
      },
      {
        title: { de: 'Reklamieren', en: 'Complaints' },
        items: [
          { de: 'Ruhig ansprechen und konkret sagen, was fehlt.', en: 'Speak calmly and say exactly what is wrong.' },
          { de: '„Entschuldigung, mein Essen ist kalt.“', en: '“Excuse me, my food is cold.”' },
          { de: 'Einmal freundlich nachfragen, dann abwarten.', en: 'Ask once, kindly, then wait.' },
        ],
      },
      {
        title: { de: 'Trinkgeld und Rechnung', en: 'Tip and bill' },
        items: [
          { de: 'Etwa zehn Prozent oder aufrunden.', en: 'About ten percent or round up.' },
          { de: '„Stimmt so.“', en: '“Keep the change.”' },
          { de: 'Trinkgeld bar in die Hand der Bedienung.', en: 'Hand the tip to the server in cash.' },
        ],
      },
      {
        title: { de: 'Check-out', en: 'Check-out' },
        items: [
          { de: 'Kurz sagen, was gut war.', en: 'Say briefly what was good.' },
          { de: 'Schlüssel abgeben und Rechnung prüfen.', en: 'Return the key and check the bill.' },
          { de: 'Ein konkretes Dankeschön.', en: 'One specific thank-you.' },
        ],
      },
      {
        title: { de: 'Am Tag danach', en: 'The day after' },
        items: [
          { de: 'Ehrliche Bewertung, sachlich.', en: 'An honest review, matter-of-fact.' },
          { de: 'Lob vor der Kritik.', en: 'Praise before criticism.' },
          { de: 'Kleine Mängel nicht überbewerten.', en: 'Do not blow up small flaws.' },
        ],
      },
    ],
  },
];
