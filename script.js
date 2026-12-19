'use strict';

/* ---------- Assessment definitions ---------- */

const ARCHETYPES = {
  INTELLECT: { name: 'THE RATIONALIST', tag: 'Think deeply. Act intentionally.', symbol: '⌘', desc: 'You are drawn to understanding how things work. You tend to observe, question and look for thoughtful solutions. Your next step is turning insight into action.' },
  AMBITION: { name: 'THE VALEDICTORIAN', tag: 'Aim with purpose. Progress with intent.', symbol: '✦', desc: 'You are motivated by meaningful goals and the satisfaction of making progress. You value effort and direction. Remember to make room for rest and flexibility.' },
  CREATION: { name: 'THE IDEALIST', tag: 'Imagine boldly. Create meaningfully.', symbol: '✳', desc: 'You are attracted to ideas, possibilities and fresh perspectives. Give your ideas space to become small, achievable actions.' },
  INDIVIDUALITY: { name: 'THE EXCEPTIONIST', tag: 'Stay curious. Define your own direction.', symbol: '◇', desc: 'You value independence and prefer to form your own perspective. Stay open to feedback while keeping your individuality.' },
  EGO: { name: 'THE EGOIST', tag: 'Know your worth. Own your direction.', symbol: '♢', desc: 'You place importance on self-direction, confidence and personal standards. Balance self-belief with curiosity about other perspectives.' },
  OPPORTUNITY: { name: 'THE OPPORTUNIST', tag: 'Notice possibility. Make something of it.', symbol: '✧', desc: 'You are alert to possibilities and enjoy finding useful openings in changing situations. Pair flexibility with thoughtful choices.' }
};

const VALUES = {
  GROWTH: { name: 'GROWTH', tag: 'Always becoming.', symbol: '↗', desc: 'You feel most alive when you are learning and stretching yourself. Choose challenges that teach you something, and celebrate how far you have come.' },
  CONNECTION: { name: 'CONNECTION', tag: 'People first.', symbol: '∞', desc: 'Relationships give your life meaning. Protect time for the people who matter, and let them see the real you.' },
  FREEDOM: { name: 'FREEDOM', tag: 'Your life, your terms.', symbol: '◇', desc: 'You value autonomy and the space to choose your own path. Build routines that serve your freedom rather than restrict it.' },
  SECURITY: { name: 'SECURITY', tag: 'Steady foundations.', symbol: '▣', desc: 'Stability and preparation help you thrive. Use that steadiness as a base from which to take thoughtful risks.' },
  ACHIEVEMENT: { name: 'ACHIEVEMENT', tag: 'Make it count.', symbol: '✦', desc: 'You are driven by doing things well and seeing results. Set goals that excite you, and measure progress, not perfection.' },
  CONTRIBUTION: { name: 'CONTRIBUTION', tag: 'Leave it better.', symbol: '✧', desc: 'Helping others and making a difference fulfils you. Remember that caring for yourself is part of caring for others.' }
};

const SCALE_FREQUENCY = ['Rarely', 'Sometimes', 'Often', 'Usually', 'Almost always'];
const SCALE_AGREE = ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'];

const ASSESSMENTS = {
  personality: {
    title: 'Personality Archetype', stage: 'DISCOVER', symbol: '✳', minutes: 4, type: 'choice', categories: ARCHETYPES,
    blurb: 'Uncover how you think, decide and approach challenges.',
    intro: 'Choose the answer that feels most like you. There are no right or wrong answers.',
    kicker: 'YOUR PRIMARY ARCHETYPE', secondaryLabel: 'SECONDARY IDENTITY',
    questions: [
      { q: 'When you face a difficult problem, what do you do first?', a: [['Break it down logically', 'INTELLECT'], ['Imagine a new way around it', 'CREATION'], ['Take charge and act', 'AMBITION'], ['Look for an unusual angle', 'INDIVIDUALITY'], ['Trust my own judgement', 'EGO'], ['Look for what the problem makes possible', 'OPPORTUNITY']] },
      { q: 'Which achievement feels most satisfying?', a: [['Reaching a challenging goal', 'AMBITION'], ['Understanding something deeply', 'INTELLECT'], ['Making something original', 'CREATION'], ['Doing things on my own terms', 'INDIVIDUALITY'], ['Being recognised for my ability', 'EGO'], ['Turning a lucky break into a win', 'OPPORTUNITY']] },
      { q: 'When plans suddenly change, you tend to…', a: [['Analyse the new situation', 'INTELLECT'], ['Find an imaginative alternative', 'CREATION'], ['Organise a new plan', 'AMBITION'], ['Choose my own direction', 'INDIVIDUALITY'], ['Stay confident in my choices', 'EGO'], ['Look for the upside', 'OPPORTUNITY']] },
      { q: 'What do people appreciate about you?', a: [['My determination', 'AMBITION'], ['My perspective', 'INTELLECT'], ['My originality', 'CREATION'], ['My independence', 'INDIVIDUALITY'], ['My self-assurance', 'EGO'], ['My resourcefulness', 'OPPORTUNITY']] },
      { q: 'Which project would you choose?', a: [['A strategy or research challenge', 'INTELLECT'], ['Building a personal venture', 'AMBITION'], ['Designing something new', 'CREATION'], ['An independent experiment', 'INDIVIDUALITY'], ['A challenge where I set the rules', 'EGO'], ['A project with an unexpected opening', 'OPPORTUNITY']] },
      { q: 'What motivates you to keep going?', a: [['Seeing measurable progress', 'AMBITION'], ['Learning and discovery', 'INTELLECT'], ['Bringing an idea to life', 'CREATION'], ['Following my own standards', 'INDIVIDUALITY'], ['Proving what I can achieve', 'EGO'], ['Turning a chance into progress', 'OPPORTUNITY']] },
      { q: 'In a group, which role feels natural?', a: [['The planner', 'INTELLECT'], ['The organiser', 'AMBITION'], ['The idea generator', 'CREATION'], ['The independent contributor', 'INDIVIDUALITY'], ['The confident self-starter', 'EGO'], ['The resourceful connector', 'OPPORTUNITY']] },
      { q: 'When learning something new, you prefer…', a: [['Understanding the principles', 'INTELLECT'], ['Setting a clear target', 'AMBITION'], ['Experimenting creatively', 'CREATION'], ['Exploring at my own pace', 'INDIVIDUALITY'], ['Choosing my own standards', 'EGO'], ['Learning by spotting opportunities', 'OPPORTUNITY']] },
      { q: 'Which quality would you most like to strengthen?', a: [['Clearer thinking', 'INTELLECT'], ['Consistency', 'AMBITION'], ['Creative confidence', 'CREATION'], ['Self-trust', 'INDIVIDUALITY'], ['Healthy self-advocacy', 'EGO'], ['Recognising opportunities', 'OPPORTUNITY']] },
      { q: 'What would you rather be known for?', a: [['Good judgement', 'INTELLECT'], ['Reliability and achievement', 'AMBITION'], ['Original ideas', 'CREATION'], ['Being unmistakably myself', 'INDIVIDUALITY'], ['Being self-directed', 'EGO'], ['Being resourceful', 'OPPORTUNITY']] },
      { q: 'When you make a mistake, you usually…', a: [['Review what went wrong', 'INTELLECT'], ['Make a plan to improve', 'AMBITION'], ['Try a different approach', 'CREATION'], ['Learn from it in my own way', 'INDIVIDUALITY'], ['Back myself to do better', 'EGO'], ['Look for what it opened up', 'OPPORTUNITY']] },
      { q: 'Choose the statement closest to you.', a: [['I question, observe and reason.', 'INTELLECT'], ['I set goals and work towards them.', 'AMBITION'], ['I imagine what could be possible.', 'CREATION'], ['I value independence and individuality.', 'INDIVIDUALITY'], ['I put my own standards first.', 'EGO'], ['I spot possibilities others overlook.', 'OPPORTUNITY']] }
    ]
  },

  values: {
    title: 'Core Values', stage: 'DISCOVER', symbol: '∞', minutes: 3, type: 'choice', categories: VALUES,
    blurb: 'Find the values that quietly guide your biggest decisions.',
    intro: 'Pick the option that matters most to you, even if several feel true.',
    kicker: 'YOUR CORE VALUE', secondaryLabel: 'SUPPORTING VALUE',
    questions: [
      { q: 'A perfect weekend would include…', a: [['Learning a new skill', 'GROWTH'], ['Time with people I love', 'CONNECTION'], ['No plans at all', 'FREEDOM'], ['Getting my life organised', 'SECURITY'], ['Finishing a big project', 'ACHIEVEMENT'], ['Volunteering or helping someone', 'CONTRIBUTION']] },
      { q: 'When choosing a job or course, the most important thing is…', a: [['Room to develop', 'GROWTH'], ['A great team', 'CONNECTION'], ['Flexibility and autonomy', 'FREEDOM'], ['Stability', 'SECURITY'], ['Recognition and results', 'ACHIEVEMENT'], ['Making a positive impact', 'CONTRIBUTION']] },
      { q: 'What would you regret most?', a: [['Never pushing myself', 'GROWTH'], ['Losing touch with people', 'CONNECTION'], ['Living by other people’s rules', 'FREEDOM'], ['Being unprepared', 'SECURITY'], ['Not reaching my potential', 'ACHIEVEMENT'], ['Not making a difference', 'CONTRIBUTION']] },
      { q: 'A friend describes you as someone who…', a: [['Is always improving', 'GROWTH'], ['Shows up for others', 'CONNECTION'], ['Does their own thing', 'FREEDOM'], ['Is dependable', 'SECURITY'], ['Gets things done', 'ACHIEVEMENT'], ['Cares about the bigger picture', 'CONTRIBUTION']] },
      { q: 'An unexpected free day feels best spent…', a: [['Reading or exploring an idea', 'GROWTH'], ['Calling someone I miss', 'CONNECTION'], ['Going wherever I feel like', 'FREEDOM'], ['Catching up and resetting', 'SECURITY'], ['Making progress on a goal', 'ACHIEVEMENT'], ['Doing something kind', 'CONTRIBUTION']] },
      { q: 'Which word feels most like home?', a: [['Curiosity', 'GROWTH'], ['Belonging', 'CONNECTION'], ['Independence', 'FREEDOM'], ['Calm', 'SECURITY'], ['Excellence', 'ACHIEVEMENT'], ['Purpose', 'CONTRIBUTION']] },
      { q: 'When making a hard decision, you lean towards…', a: [['What will help me grow', 'GROWTH'], ['What is best for my relationships', 'CONNECTION'], ['What keeps my options open', 'FREEDOM'], ['What feels safest', 'SECURITY'], ['What gives the best outcome', 'ACHIEVEMENT'], ['What helps the most people', 'CONTRIBUTION']] },
      { q: 'In ten years, you most want to look back and say…', a: [['I became wiser', 'GROWTH'], ['I was loved and loved others', 'CONNECTION'], ['I lived my own way', 'FREEDOM'], ['I built a stable life', 'SECURITY'], ['I accomplished something great', 'ACHIEVEMENT'], ['I left things better', 'CONTRIBUTION']] }
    ]
  },

  habits: {
    title: 'Habits & Consistency', stage: 'DEVELOP', symbol: '◇', minutes: 3, type: 'scale', options: SCALE_FREQUENCY,
    blurb: 'See how strong your routines are and where they slip.',
    intro: 'How often is this true for you?',
    dimensions: { ROUTINE: 'Routine', FOLLOW: 'Follow-through', RECOVERY: 'Recovery' },
    tips: {
      ROUTINE: 'Anchor one small habit to something you already do every day, like brushing your teeth.',
      FOLLOW: 'Shrink your goals until they feel almost too easy, then build up once you are consistent.',
      RECOVERY: 'Use the “never miss twice” rule: a missed day is normal, two in a row is a pattern.'
    },
    questions: [
      { q: 'I wake up and go to bed at roughly the same times.', d: 'ROUTINE' },
      { q: 'I have a morning or evening routine I actually follow.', d: 'ROUTINE' },
      { q: 'I plan what I want to do before my day starts.', d: 'ROUTINE' },
      { q: 'I finish the habits I start, even when motivation is low.', d: 'FOLLOW' },
      { q: 'I keep promises I make to myself.', d: 'FOLLOW' },
      { q: 'I track or notice my progress on goals.', d: 'FOLLOW' },
      { q: 'I give up on new habits within the first two weeks.', d: 'FOLLOW', reverse: true },
      { q: 'After a bad day, I get back on track quickly.', d: 'RECOVERY' },
      { q: 'I am kind to myself when I miss a habit.', d: 'RECOVERY' },
      { q: 'One missed day usually turns into a missed week.', d: 'RECOVERY', reverse: true }
    ]
  },

  focus: {
    title: 'Focus & Attention', stage: 'DEVELOP', symbol: '⌖', minutes: 2, type: 'scale', options: SCALE_FREQUENCY,
    blurb: 'Understand what helps and hurts your concentration.',
    intro: 'How often is this true for you?',
    dimensions: { ATTENTION: 'Attention', ENVIRONMENT: 'Environment', PLANNING: 'Planning' },
    tips: {
      ATTENTION: 'Try one 25-minute focus block with a single task, then take a 5-minute break.',
      ENVIRONMENT: 'Put your phone in another room or on silent during your most important task.',
      PLANNING: 'Each evening, write tomorrow’s top three priorities, and start with the first.'
    },
    questions: [
      { q: 'I can concentrate on one task for 25 minutes or more.', d: 'ATTENTION' },
      { q: 'My mind wanders when I try to study or work.', d: 'ATTENTION', reverse: true },
      { q: 'I switch between apps or tasks without meaning to.', d: 'ATTENTION', reverse: true },
      { q: 'I have a place where I can work without interruptions.', d: 'ENVIRONMENT' },
      { q: 'I silence notifications when I need to focus.', d: 'ENVIRONMENT' },
      { q: 'I know my most important task for the day.', d: 'PLANNING' },
      { q: 'I break big tasks into smaller steps.', d: 'PLANNING' },
      { q: 'I put off important work until the last minute.', d: 'PLANNING', reverse: true }
    ]
  },

  wellbeing: {
    title: 'Wellbeing Check-in', stage: 'EVOLVE', symbol: '○', minutes: 2, type: 'scale', options: SCALE_AGREE, support: true,
    blurb: 'A gentle check on sleep, energy, stress, mood and connection.',
    intro: 'Thinking about the past two weeks, how much do you agree?',
    dimensions: { SLEEP: 'Sleep', ENERGY: 'Energy', STRESS: 'Calm', MOOD: 'Mood', CONNECTION: 'Connection' },
    tips: {
      SLEEP: 'Keep a consistent wind-down time and limit screens for 30 minutes before bed.',
      ENERGY: 'Short walks, daylight and regular meals can lift energy more than you expect.',
      STRESS: 'Try slow breathing: in for four counts, out for six, for two minutes.',
      MOOD: 'Write down one thing that went well each day. Small wins add up.',
      CONNECTION: 'Send a message to one person you care about today, even just to say hi.'
    },
    questions: [
      { q: 'I usually wake up feeling rested.', d: 'SLEEP' },
      { q: 'I have trouble falling or staying asleep.', d: 'SLEEP', reverse: true },
      { q: 'I have enough energy for the things I want to do.', d: 'ENERGY' },
      { q: 'I move my body in ways I enjoy most weeks.', d: 'ENERGY' },
      { q: 'I often feel overwhelmed by everything I have to do.', d: 'STRESS', reverse: true },
      { q: 'I have healthy ways to unwind when I feel stressed.', d: 'STRESS' },
      { q: 'I generally feel positive about my days.', d: 'MOOD' },
      { q: 'I find it hard to enjoy things I used to like.', d: 'MOOD', reverse: true },
      { q: 'I have someone I can talk to when things get hard.', d: 'CONNECTION' },
      { q: 'I feel like I belong somewhere.', d: 'CONNECTION' }
    ]
  }
};

const ROUTINE = [
  ['MORNING', 'Start gently', 'Get ready, open the curtains and choose one priority for today.'],
  ['DURING THE DAY', 'Take a movement break', 'Try a comfortable walk, stretch or another activity you enjoy.'],
  ['MIDDAY', 'Pause and hydrate', 'Take a break, drink some water and notice how you feel.'],
  ['FOCUS TIME', 'One focused session', 'Spend a manageable block of time on something that matters to you.'],
  ['EVENING', 'Reflect and reset', 'Write down one thing you learned and prepare for tomorrow.']
];

/* ---------- Storage ---------- */

const KEYS = { user: 'becomeUser', results: 'becomeResults', legacyResult: 'becomeResult' };

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      toast('Could not save. Storage may be full or disabled.');
      return false;
    }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch { /* storage unavailable */ }
  }
};

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function getUser() {
  const u = store.get(KEYS.user, null);
  if (!u || typeof u !== 'object' || typeof u.name !== 'string') return null;
  if ('password' in u || 'email' in u) {
    // Older versions stored a plaintext password and email; drop them.
    const cleaned = { name: u.name, profile: u.profile || null };
    store.set(KEYS.user, cleaned);
    return cleaned;
  }
  return u;
}

function getResults() {
  const results = store.get(KEYS.results, {}) || {};
  const legacy = store.get(KEYS.legacyResult, null);
  if (legacy && !results.personality && ARCHETYPES[legacy.primary] && ARCHETYPES[legacy.secondary]) {
    results.personality = { type: 'choice', primary: legacy.primary, secondary: legacy.secondary, date: new Date().toISOString() };
    store.set(KEYS.results, results);
  }
  if (legacy) store.remove(KEYS.legacyResult);
  return results;
}

function saveResult(id, result) {
  const results = getResults();
  results[id] = { ...result, date: new Date().toISOString() };
  store.set(KEYS.results, results);
}

/* ---------- Helpers ---------- */

const $ = id => document.getElementById(id);

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('aria-') || k === 'role' || k === 'href') node.setAttribute(k, v);
    else node[k] = v;
  }
  for (const c of [].concat(children)) if (c != null) node.append(c);
  return node;
}

let toastTimer;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function band(score) {
  if (score >= 70) return { label: 'Strong foundation', note: 'You have solid habits here. Keep doing what works.' };
  if (score >= 45) return { label: 'Building momentum', note: 'Some good patterns are in place, with clear room to grow.' };
  return { label: 'Starting point', note: 'This is an area where small changes can make a big difference.' };
}

function formatDate(iso) {
  try { return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return ''; }
}

/* ---------- Scoring ---------- */

function scoreChoice(def, answers) {
  const scores = Object.fromEntries(Object.keys(def.categories).map(k => [k, 0]));
  const lastSeen = {};
  answers.forEach((a, i) => {
    const cat = def.questions[i].a[a][1];
    scores[cat]++;
    lastSeen[cat] = i;
  });
  // Ties go to the category picked most recently, since later questions summarise earlier ones.
  const sorted = Object.keys(scores).sort((x, y) => (scores[y] - scores[x]) || ((lastSeen[y] ?? -1) - (lastSeen[x] ?? -1)));
  return { type: 'choice', primary: sorted[0], secondary: sorted[1], scores };
}

function scoreScale(def, answers) {
  const max = def.options.length - 1;
  const totals = {}, counts = {};
  answers.forEach((a, i) => {
    const q = def.questions[i];
    const value = q.reverse ? max - a : a;
    totals[q.d] = (totals[q.d] || 0) + value;
    counts[q.d] = (counts[q.d] || 0) + 1;
  });
  const dimensions = {};
  for (const d of Object.keys(def.dimensions)) dimensions[d] = Math.round((totals[d] / (counts[d] * max)) * 100);
  const values = Object.values(dimensions);
  const overall = Math.round(values.reduce((s, v) => s + v, 0) / values.length);
  const weakest = Object.keys(dimensions).sort((a, b) => dimensions[a] - dimensions[b])[0];
  const strongest = Object.keys(dimensions).sort((a, b) => dimensions[b] - dimensions[a])[0];
  return { type: 'scale', overall, dimensions, weakest, strongest };
}

function summarise(id, r) {
  const def = ASSESSMENTS[id];
  if (!r || !def) return null;
  if (r.type === 'choice') {
    const c = def.categories[r.primary];
    return c ? { headline: c.name, sub: c.tag, symbol: c.symbol } : null;
  }
  return { headline: `${r.overall}%`, sub: band(r.overall).label, symbol: def.symbol };
}

/* ---------- Quiz state ---------- */

const quiz = { id: null, index: 0, answers: [] };

function startQuiz(id) {
  if (quiz.id !== id) {
    quiz.id = id;
    quiz.index = 0;
    quiz.answers = Array(ASSESSMENTS[id].questions.length).fill(null);
  }
  drawQuestion();
}

function drawQuestion(focus = false) {
  const def = ASSESSMENTS[quiz.id];
  const q = def.questions[quiz.index];
  const total = def.questions.length;
  const pct = Math.round(((quiz.index + 1) / total) * 100);

  $('q-eyebrow').textContent = `BECOME / ${def.title.toUpperCase()}`;
  $('q-count').textContent = `QUESTION ${String(quiz.index + 1).padStart(2, '0')} / ${total}`;
  $('q-percent').textContent = `${pct}%`;
  $('q-fill').style.width = `${pct}%`;
  $('q-track').setAttribute('aria-valuenow', String(pct));
  $('q-title').textContent = q.q;
  $('q-subtitle').textContent = def.intro;

  const options = def.type === 'choice' ? q.a.map(a => a[0]) : def.options;
  const list = $('answers');
  list.replaceChildren();
  list.classList.toggle('scale', def.type === 'scale');
  options.forEach((label, i) => {
    const selected = quiz.answers[quiz.index] === i;
    const marker = def.type === 'choice' ? String.fromCharCode(65 + i) : String(i + 1);
    const btn = el('button', { type: 'button', class: 'answer' + (selected ? ' selected' : ''), 'aria-pressed': String(selected) }, [
      el('span', { class: 'letter', 'aria-hidden': 'true', text: marker }),
      el('span', { text: label })
    ]);
    btn.addEventListener('click', () => {
      quiz.answers[quiz.index] = i;
      drawQuestion();
      list.children[i]?.focus();
    });
    list.append(btn);
  });

  $('prev').disabled = quiz.index === 0;
  $('next').disabled = quiz.answers[quiz.index] === null;
  $('next').textContent = quiz.index === total - 1 ? 'See my result ↗' : 'Continue →';
  if (focus) $('q-title').focus({ preventScroll: true });
}

$('prev').addEventListener('click', () => {
  if (quiz.index > 0) { quiz.index--; drawQuestion(true); }
});

$('next').addEventListener('click', () => {
  if (quiz.answers[quiz.index] === null) return;
  const def = ASSESSMENTS[quiz.id];
  if (quiz.index < def.questions.length - 1) {
    quiz.index++;
    drawQuestion(true);
    return;
  }
  const result = def.type === 'choice' ? scoreChoice(def, quiz.answers) : scoreScale(def, quiz.answers);
  saveResult(quiz.id, result);
  const id = quiz.id;
  quiz.id = null;
  location.hash = `#/results/${id}`;
});

/* ---------- Renderers ---------- */

function renderHub() {
  const results = getResults();
  const list = $('hub-list');
  list.replaceChildren();
  for (const [id, def] of Object.entries(ASSESSMENTS)) {
    const done = summarise(id, results[id]);
    const card = el('article', { class: 'hub-card' }, [
      el('div', { class: 'hub-top' }, [
        el('span', { class: 'eyebrow', text: def.stage }),
        el('span', { class: 'hub-meta', text: `${def.questions.length} questions · ~${def.minutes} min` })
      ]),
      el('b', { class: 'hub-symbol', 'aria-hidden': 'true', text: def.symbol }),
      el('h3', { text: def.title }),
      el('p', { text: def.blurb }),
      done ? el('p', { class: 'hub-done', text: `Your result: ${done.headline} · ${done.sub}` }) : null,
      el('div', { class: 'hub-actions' }, [
        el('a', { class: 'primary', href: `#/assessment/${id}`, text: done ? 'Retake ↗' : 'Begin ↗', 'aria-label': `${done ? 'Retake' : 'Begin'} ${def.title}` }),
        done ? el('a', { class: 'outline', href: `#/results/${id}`, text: 'View result', 'aria-label': `View ${def.title} result` }) : null
      ])
    ]);
    list.append(card);
  }
}

function renderResult(id) {
  const def = ASSESSMENTS[id];
  const r = getResults()[id];
  if (!def || !r) { location.replace(`#/assessment/${id in ASSESSMENTS ? id : 'personality'}`); return false; }

  $('result-eyebrow').textContent = `YOUR ${def.title.toUpperCase()} RESULT`;
  $('retake').href = `#/assessment/${id}`;
  const detail = $('result-detail');
  detail.replaceChildren();
  const support = $('result-support');
  support.hidden = true;
  support.replaceChildren();

  if (r.type === 'choice') {
    const a = def.categories[r.primary], b = def.categories[r.secondary];
    $('result-symbol').textContent = a.symbol;
    $('result-kicker').textContent = def.kicker;
    $('result-name').textContent = a.name;
    $('result-tagline').textContent = a.tag;
    $('result-description').textContent = a.desc;
    detail.append(el('div', { class: 'result-grid' }, [
      el('div', {}, [el('small', { text: def.secondaryLabel }), el('h3', { text: b.name })]),
      el('div', {}, [el('small', { text: 'STRONGEST DIMENSION' }), el('h3', { text: r.primary })])
    ]));
  } else {
    const b = band(r.overall);
    $('result-symbol').textContent = def.symbol;
    $('result-kicker').textContent = 'YOUR OVERALL SCORE';
    $('result-name').textContent = `${r.overall}%`;
    $('result-tagline').textContent = b.label;
    $('result-description').textContent = b.note;

    const bars = el('div', { class: 'bars' });
    for (const [key, label] of Object.entries(def.dimensions)) {
      const v = r.dimensions[key];
      const fill = el('div', { class: 'bar-fill' });
      fill.style.width = `${v}%`;
      bars.append(el('div', { class: 'bar' }, [
        el('div', { class: 'bar-head' }, [el('span', { text: label }), el('span', { class: 'gold', text: `${v}%` })]),
        el('div', { class: 'track', role: 'progressbar', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(v) }, [fill])
      ]));
    }
    detail.append(bars, el('div', { class: 'result-grid' }, [
      el('div', {}, [el('small', { text: 'YOUR STRENGTH' }), el('h3', { text: def.dimensions[r.strongest] })]),
      el('div', {}, [el('small', { text: `TRY THIS · ${def.dimensions[r.weakest].toUpperCase()}` }), el('p', { class: 'tip', text: def.tips[r.weakest] })])
    ]));

    if (def.support) {
      support.hidden = false;
      const low = r.overall < 45 || r.dimensions.MOOD < 40 || r.dimensions.STRESS < 40;
      support.append(
        el('h3', { text: low ? 'You don’t have to handle this alone.' : 'Look after yourself.' }),
        el('p', { text: low
          ? 'Your answers suggest things may feel heavy right now. Consider talking to someone you trust, a doctor, or a counsellor. If you ever feel unsafe, contact your local emergency number or a crisis line (in the US, call or text 988).'
          : 'This check-in is not a diagnosis. If anything changes or feels hard, talking to someone you trust or a health professional can really help.' })
      );
    }
  }

  const user = getUser();
  $('result-cta').hidden = !!user?.profile;
  $('result-cta-btn').href = user ? '#/setup' : '#/signup';
  return true;
}

function renderDashboard() {
  const user = getUser();
  if (!user) { location.replace('#/signup'); return false; }
  if (!user.profile) { location.replace('#/setup'); return false; }

  const results = getResults();
  const personality = results.personality && ARCHETYPES[results.personality.primary];
  $('welcome').textContent = `${user.name.split(' ')[0] || 'Explorer'}.`;
  $('dash-archetype').textContent = personality ? personality.name : 'Not discovered yet';
  $('dash-tagline').textContent = personality ? personality.tag : 'Take the personality assessment to reveal it.';
  $('dash-symbol').textContent = personality ? personality.symbol : '✳';

  const wrap = $('dash-assessments');
  wrap.replaceChildren();
  for (const [id, def] of Object.entries(ASSESSMENTS)) {
    const r = results[id];
    const s = summarise(id, r);
    wrap.append(el('a', { class: 'assess-row' + (s ? '' : ' pending'), href: s ? `#/results/${id}` : `#/assessment/${id}` }, [
      el('span', { class: 'gold assess-symbol', 'aria-hidden': 'true', text: def.symbol }),
      el('div', {}, [
        el('strong', { text: def.title }),
        el('p', { text: s ? `${s.headline} · ${s.sub} · ${formatDate(r.date)}` : 'Not taken yet' })
      ]),
      el('span', { class: 'assess-go', text: s ? 'View ↗' : 'Begin ↗' })
    ]));
  }

  const weak = [results.habits, results.focus, results.wellbeing]
    .map((r, i) => r && { r, def: ASSESSMENTS[['habits', 'focus', 'wellbeing'][i]] })
    .filter(Boolean)
    .sort((a, b) => a.r.dimensions[a.r.weakest] - b.r.dimensions[b.r.weakest])[0];
  $('focus').textContent = user.profile.goals?.[0] ? `Build ${user.profile.goals[0].toLowerCase()}.` : 'Build a routine that works for you.';
  $('focus-note').textContent = weak ? weak.def.tips[weak.r.weakest] : 'Small actions. Meaningful progress.';

  $('today').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const checkKey = `becomeChecks_${todayKey()}`;
  const checks = store.get(checkKey, {}) || {};
  const list = $('routine-list');
  list.replaceChildren();
  ROUTINE.forEach(([time, title, desc], i) => {
    const box = el('input', { type: 'checkbox', checked: !!checks[i] });
    const label = el('label', { class: 'routine-item' + (checks[i] ? ' done' : '') }, [
      box, el('div', {}, [el('p', { text: time }), el('strong', { text: title }), el('p', { text: desc })])
    ]);
    box.addEventListener('change', () => {
      checks[i] = box.checked;
      store.set(checkKey, checks);
      label.classList.toggle('done', box.checked);
      updateProgress(checks);
    });
    list.append(label);
  });
  updateProgress(checks);
  $('journal').value = store.get(`becomeJournal_${todayKey()}`, '') || '';
  $('journal-msg').textContent = '';
  $('water-msg').textContent = '';
  return true;
}

function updateProgress(checks) {
  const n = ROUTINE.filter((_, i) => checks[i]).length;
  $('done-count').textContent = n;
  $('day-fill').style.width = `${(n / ROUTINE.length) * 100}%`;
}

function renderSetup() {
  const user = getUser();
  if (!user) { location.replace('#/signup'); return false; }
  const p = user.profile;
  $('profile-error').textContent = '';
  if (p) {
    $('age').value = p.age ?? '';
    $('schedule').value = p.schedule ?? '';
    $('sleep').value = p.sleep ?? '';
    document.querySelectorAll('input[name="goal"]').forEach(cb => { cb.checked = p.goals?.includes(cb.value) ?? false; });
  }
  return true;
}

/* ---------- Forms & actions ---------- */

$('signup-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('signup-name').value.trim().replace(/\s+/g, ' ');
  if (name.length < 1 || name.length > 40) {
    $('signup-error').textContent = 'Please enter your name (up to 40 characters).';
    $('signup-name').focus();
    return;
  }
  $('signup-error').textContent = '';
  if (store.set(KEYS.user, { name, profile: null })) location.hash = '#/setup';
});

$('profile-form').addEventListener('submit', e => {
  e.preventDefault();
  const user = getUser();
  if (!user) { location.hash = '#/signup'; return; }
  const age = Number($('age').value);
  const schedule = $('schedule').value;
  const sleep = $('sleep').value;
  const goals = [...document.querySelectorAll('input[name="goal"]:checked')].map(x => x.value);
  const err = $('profile-error');
  if (!Number.isInteger(age) || age < 13 || age > 100) { err.textContent = 'Please enter an age between 13 and 100.'; $('age').focus(); return; }
  if (!schedule) { err.textContent = 'Please choose your daily schedule.'; $('schedule').focus(); return; }
  if (!sleep) { err.textContent = 'Please choose your average sleep duration.'; $('sleep').focus(); return; }
  if (goals.length === 0) { err.textContent = 'Pick at least one thing you would like to develop.'; return; }
  err.textContent = '';
  user.profile = { age, schedule, sleep, goals };
  if (store.set(KEYS.user, user)) location.hash = '#/dashboard';
});

$('reset').addEventListener('click', () => {
  if (!confirm('This permanently deletes your profile, results, routine and reflections from this browser. Continue?')) return;
  try {
    Object.keys(localStorage).filter(k => k.startsWith('become')).forEach(k => localStorage.removeItem(k));
  } catch { /* storage unavailable */ }
  toast('Your data has been cleared.');
  location.hash = '#/';
});

$('water').addEventListener('click', () => { $('water-msg').textContent = 'Nice. Keep listening to your body throughout the day.'; });

$('save-journal').addEventListener('click', () => {
  if (store.set(`becomeJournal_${todayKey()}`, $('journal').value.slice(0, 2000))) $('journal-msg').textContent = 'Reflection saved on this device.';
});

/* ---------- Router ---------- */

function show(pageId, focusTarget) {
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === pageId));
  const user = getUser();
  $('nav-profile').textContent = user?.profile ? 'My space ↗' : 'Create profile ↗';
  $('nav-profile').href = user?.profile ? '#/dashboard' : user ? '#/setup' : '#/signup';
  window.scrollTo({ top: 0 });
  const target = focusTarget && $(focusTarget);
  if (target) target.focus({ preventScroll: true });
}

function route() {
  const hash = location.hash || '#/';
  if (hash === '#about') {
    show('home');
    $('about').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const [, section, param] = hash.replace(/^#\/?/, '/').split('/');
  switch (section || '') {
    case '': return show('home');
    case 'assessments': renderHub(); return show('assessments', 'hub-title');
    case 'assessment':
      if (!ASSESSMENTS[param]) return show('notfound');
      startQuiz(param);
      return show('assessment', 'q-title');
    case 'results':
      if (!ASSESSMENTS[param]) return show('notfound');
      if (renderResult(param)) show('results', 'result-name');
      return;
    case 'signup': {
      const user = getUser();
      if (user) { location.replace(user.profile ? '#/dashboard' : '#/setup'); return; }
      return show('signup', 'signup-title');
    }
    case 'setup': if (renderSetup()) show('setup', 'setup-title'); return;
    case 'dashboard': if (renderDashboard()) show('dashboard', 'welcome-title'); return;
    default: return show('notfound');
  }
}

window.addEventListener('hashchange', route);
route();
