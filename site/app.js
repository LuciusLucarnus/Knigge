'use strict';

/* Theme */
const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');
const themeLabel = document.getElementById('theme-label');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  const light = theme === 'light';
  themeLabel.textContent = light ? 'Dunkel' : 'Hell';
  themeButton.setAttribute('aria-label', light ? 'Zu dunklem Erscheinungsbild wechseln' : 'Zu hellem Erscheinungsbild wechseln');
  themeMeta.content = light ? '#F5F2EC' : '#121416';
}

applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try {
    localStorage.setItem('knigge-theme', next);
  } catch (e) {}
});

/* Demo scene: the first three steps of "Erstes Date", taken from src/data/scenes.ts */
const DEMO_STEPS = [
  {
    situation: 'Ihr habt euch online kennengelernt und schreibt seit ein paar Tagen. Jetzt fragst du dich, wie es weitergeht.',
    options: [
      {
        text: 'Frag konkret nach einem Kaffee und schlag zwei Tage vor.',
        verdict: 'good',
        feedback: 'Ein Vorschlag mit Tag macht die Antwort leicht. Wer nicht will, kann trotzdem freundlich absagen.',
      },
      {
        text: 'Schreib weiter, bis du fast alles über sie weißt.',
        verdict: 'mixed',
        feedback: 'Lange Chats bauen Nähe auf, die ein echtes Treffen nicht immer hält. Ein Kaffee zeigt mehr.',
      },
      {
        text: 'Schreib „Wir sollten mal was machen“ und warte.',
        verdict: 'poor',
        feedback: 'Das ist kein Vorschlag, sondern eine Andeutung. Die andere Person muss jetzt die Arbeit machen.',
      },
    ],
  },
  {
    situation: 'Sie sagt Ja und fragt, wohin es gehen soll.',
    options: [
      {
        text: 'Ein ruhiges Café, das für euch beide gut erreichbar ist.',
        verdict: 'good',
        feedback: 'Kaffee ist kurz, günstig und unverbindlich. Wenn es gut läuft, könnt ihr verlängern.',
      },
      {
        text: 'Ein Spaziergang im Park.',
        verdict: 'mixed',
        feedback: 'Schön, wenn das Wetter hält und ihr beide gern draußen seid. Bei Regen oder Kälte wird es unbequem.',
      },
      {
        text: 'Ein Fünf-Gänge-Menü im teuren Restaurant.',
        verdict: 'poor',
        feedback: 'Zu viel für ein erstes Treffen. Ihr sitzt zwei Stunden fest, und die Rechnung macht Druck.',
      },
    ],
  },
  {
    situation: 'Am Nachmittag trefft ihr euch. Was ziehst du an?',
    options: [
      {
        text: 'Saubere, bequeme Sachen, in denen du dich wohlfühlst.',
        verdict: 'good',
        feedback: 'Du musst nicht anders aussehen als sonst. Dass du dich wohlfühlst, merkt man dir an.',
      },
      {
        text: 'Anzug oder Abendkleid, um Eindruck zu machen.',
        verdict: 'mixed',
        feedback: 'Zu viel für Kaffee. Es wirkt, als wolltest du etwas beweisen.',
      },
      {
        text: 'Was gerade da ist. Sie soll dich nehmen, wie du bist.',
        verdict: 'poor',
        feedback: 'Du selbst sein heißt nicht, sich keine Mühe zu geben. Frische Kleidung ist Respekt, nicht Verstellung.',
      },
    ],
  },
];

const VERDICTS = {
  good: 'Das passt gut.',
  mixed: 'Gemischt.',
  poor: 'Keine gute Idee.',
};

const demoRoot = document.getElementById('demo-root');
let demoIndex = 0;
let answered = false;

function renderDemo() {
  demoRoot.textContent = '';

  if (demoIndex >= DEMO_STEPS.length) {
    const done = document.createElement('div');
    done.className = 'demo-done';
    const kicker = document.createElement('p');
    kicker.className = 'demo-scene';
    kicker.textContent = 'Szene abgeschlossen';
    const title = document.createElement('h3');
    title.textContent = 'Alle drei Schritte gespielt.';
    const body = document.createElement('p');
    body.textContent = 'In der App geht „Erstes Date“ über acht Schritte. Danach folgt der Spickzettel mit allen Antworten zum Nachlesen.';
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'button button--solid';
    again.textContent = 'Nochmal spielen';
    again.addEventListener('click', () => {
      demoIndex = 0;
      renderDemo();
      demoRoot.querySelector('button')?.focus();
    });
    done.append(kicker, title, body, again);
    demoRoot.append(done);
    return;
  }

  const step = DEMO_STEPS[demoIndex];
  const wrap = document.createElement('div');
  wrap.className = 'demo-inner';

  const head = document.createElement('div');
  head.className = 'demo-head';
  const scene = document.createElement('span');
  scene.className = 'demo-scene';
  scene.textContent = 'Erstes Date';
  const count = document.createElement('span');
  count.className = 'demo-step';
  count.textContent = `Schritt ${demoIndex + 1} von ${DEMO_STEPS.length}`;
  head.append(scene, count);

  const bar = document.createElement('div');
  bar.className = 'demo-progress';
  bar.setAttribute('aria-hidden', 'true');
  const fill = document.createElement('span');
  fill.style.width = `${((demoIndex + 1) / DEMO_STEPS.length) * 100}%`;
  bar.append(fill);

  const situation = document.createElement('p');
  situation.className = 'demo-situation';
  situation.textContent = step.situation;

  const options = document.createElement('div');
  options.className = 'demo-options';

  const feedback = document.createElement('div');
  feedback.className = 'demo-feedback';
  feedback.setAttribute('aria-live', 'polite');
  feedback.hidden = true;

  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'button button--solid demo-next';
  next.textContent = 'Weiter';
  next.hidden = true;

  const optionButtons = [];
  const choose = (i, button) => {
    if (answered) return;
    answered = true;
    const option = step.options[i];
    optionButtons.forEach((b, j) => {
      b.classList.toggle('is-selected', j === i);
      b.setAttribute('aria-pressed', j === i ? 'true' : 'false');
      b.disabled = true;
    });
    feedback.className = `demo-feedback demo-feedback--${option.verdict}`;
    feedback.textContent = '';
    const verdict = document.createElement('strong');
    verdict.textContent = VERDICTS[option.verdict];
    const reason = document.createElement('span');
    reason.textContent = option.feedback;
    feedback.append(verdict, reason);
    feedback.hidden = false;
    next.hidden = false;
    next.focus();
  };

  step.options.forEach((option, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'demo-option';
    button.setAttribute('aria-pressed', 'false');
    button.textContent = option.text;
    button.addEventListener('click', () => choose(i, button));
    optionButtons.push(button);
    options.append(button);
  });

  next.addEventListener('click', () => {
    demoIndex += 1;
    answered = false;
    renderDemo();
    const first = demoRoot.querySelector('.demo-option, .demo-done button');
    first?.focus();
  });

  wrap.append(head, bar, situation, options, feedback, next);
  demoRoot.append(wrap);
}

renderDemo();
