import { SEED_PATTERNS, CATEGORIES, DEFAULT_PROGRESS } from './data/seed-patterns.js';

const STORAGE_KEY = 'patterndeck_v1';
const SCHEMA_VERSION = 1;
const STATUSES = ['new', 'learning', 'mastered'];
const STATUS_LABEL = { new: '새 패턴', learning: '학습 중', mastered: '마스터' };
const MAX_INTERVAL = 30;
const EXTRA_BATCH = 2;
const TOAST_MS = 2000;
const CARD_ID_RE = /^(pat_\d{3}|custom_[A-Za-z0-9_-]{1,40})$/;
const CUSTOM_ID_RE = /^custom_[A-Za-z0-9_-]{1,40}$/;

const $ = (selector) => document.querySelector(selector);

/* ═════════════ 날짜 (기기 로컬 시간 = KST 기준) ═════════════
   toISOString()은 UTC라서 한국에서는 오전 9시 전에 '어제'가 된다. 쓰지 않는다. */
const pad = (n) => String(n).padStart(2, '0');

function toDateStr(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseDateStr(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d, 12); // 정오 기준이라 서머타임 지역에서도 날짜가 안 밀린다
}

function addDays(str, days) {
  const date = parseDateStr(str);
  date.setDate(date.getDate() + days);
  return toDateStr(date);
}

function isDateStr(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && toDateStr(parseDateStr(value)) === value;
}

/* ═════════════ 저장소 ═════════════ */
function defaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    progress: {},        // 카드 id → 학습 상태
    customPatterns: [],  // 직접 추가한 패턴 본문
    history: {},         // 'YYYY-MM-DD' → { ids, completed }
    session: { date: null, retry: [], ahead: [], extraNew: 0 },
    settings: { dailyNew: 2, theme: 'dark', rate: 1, level: 'natural' }
  };
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isCount = (v) => Number.isInteger(v) && v >= 0;

/**
 * 외부에서 들어온 데이터를 허용된 필드만 골라 새 상태로 만든다.
 * strict(복원)면 잘못된 값에서 예외, 아니면(일반 로드) 그 항목만 건너뛴다.
 */
function normalizeState(raw, { strict }) {
  const fail = (message) => { if (strict) throw new Error(message); };
  if (!isObject(raw)) throw new Error('데이터 형식이 올바르지 않아요.');
  const state = defaultState();

  if (!isObject(raw.progress)) fail('학습 기록(progress)이 없어요.');
  for (const [id, p] of Object.entries(isObject(raw.progress) ? raw.progress : {})) {
    const valid = CARD_ID_RE.test(id) && isObject(p)
      && STATUSES.includes(p.status)
      && isCount(p.intervalDays) && p.intervalDays <= MAX_INTERVAL
      && isCount(p.reviewCount)
      && typeof p.mySentence === 'string'
      && (p.nextReviewDate === null || isDateStr(p.nextReviewDate));
    if (!valid) { fail(`학습 기록이 손상됐어요: ${id}`); continue; }
    state.progress[id] = {
      mySentence: p.mySentence.slice(0, 500),
      status: p.status,
      intervalDays: p.intervalDays,
      nextReviewDate: p.nextReviewDate,
      reviewCount: p.reviewCount,
      introducedDate: isDateStr(p.introducedDate) ? p.introducedDate : null
    };
  }

  if (!Array.isArray(raw.customPatterns)) fail('커스텀 패턴 목록이 없어요.');
  const seen = new Set();
  for (const c of Array.isArray(raw.customPatterns) ? raw.customPatterns : []) {
    const valid = isObject(c) && CUSTOM_ID_RE.test(c.id) && !seen.has(c.id)
      && CATEGORIES.includes(c.category)
      && typeof c.pattern === 'string' && c.pattern.trim()
      && typeof c.meaning === 'string' && c.meaning.trim()
      && typeof c.tip === 'string'
      && Array.isArray(c.examples) && c.examples.length <= 2
      && c.examples.every((e) => isObject(e) && typeof e.en === 'string' && typeof e.ko === 'string');
    if (!valid) { fail('커스텀 패턴 데이터가 손상됐어요.'); continue; }
    seen.add(c.id);
    state.customPatterns.push({
      id: c.id,
      category: c.category,
      pattern: c.pattern,
      meaning: c.meaning,
      tip: c.tip,
      examples: c.examples.map((e) => ({ en: e.en, ko: e.ko })),
      isCustom: true
    });
  }

  if (!isObject(raw.history)) fail('날짜별 기록(history)이 없어요.');
  for (const [date, day] of Object.entries(isObject(raw.history) ? raw.history : {})) {
    const valid = isDateStr(date) && isObject(day) && Array.isArray(day.ids)
      && day.ids.every((id) => typeof id === 'string' && CARD_ID_RE.test(id));
    if (!valid) { fail(`날짜 기록이 손상됐어요: ${date}`); continue; }
    state.history[date] = { ids: [...new Set(day.ids)], completed: day.completed === true };
  }

  const s = isObject(raw.session) ? raw.session : {};
  const idList = (list) => (Array.isArray(list) ? list.filter((id) => typeof id === 'string' && CARD_ID_RE.test(id)) : []);
  state.session = {
    date: isDateStr(s.date) ? s.date : null,
    retry: idList(s.retry),
    ahead: idList(s.ahead),
    extraNew: isCount(s.extraNew) ? s.extraNew : 0
  };

  const set = isObject(raw.settings) ? raw.settings : null;
  if (!set) fail('설정(settings)이 없어요.');
  if (set) {
    if (Number.isInteger(set.dailyNew) && set.dailyNew >= 1 && set.dailyNew <= 5) state.settings.dailyNew = set.dailyNew;
    else fail('하루 새 패턴 수는 1~5 사이여야 해요.');
    if (set.theme === 'dark' || set.theme === 'light') state.settings.theme = set.theme;
    if (set.rate === 0.8 || set.rate === 1) state.settings.rate = set.rate;
    if (set.level === 'beginner' || set.level === 'natural') state.settings.level = set.level;
  }
  return state;
}

/** 이전 스키마를 현재 버전으로 올린다. 버전이 늘면 여기에 단계를 추가한다. */
function migrate(data) {
  if (!isObject(data) || !Number.isInteger(data.schemaVersion) || data.schemaVersion < 1) {
    throw new Error('스키마 버전을 알 수 없는 데이터예요.');
  }
  if (data.schemaVersion > SCHEMA_VERSION) throw new Error('더 새로운 버전의 앱에서 만든 데이터예요.');
  return data;
}

let readOnly = false; // 새 버전 데이터를 옛 앱이 덮어쓰지 않도록
let startupMessage = '';

function loadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return defaultState();
    const data = JSON.parse(raw);
    if (isObject(data) && data.schemaVersion > SCHEMA_VERSION) {
      readOnly = true;
      startupMessage = '새 버전의 데이터라 저장을 멈췄어요. 앱을 새로고침해 주세요.';
      return defaultState();
    }
    return normalizeState(migrate(data), { strict: false });
  } catch (error) {
    console.warn('저장 데이터를 읽지 못했습니다.', error);
    try {
      if (raw !== null) localStorage.setItem(`${STORAGE_KEY}_corrupt`, raw);
    } catch { /* 저장 공간이 없으면 원본 보관은 포기 */ }
    startupMessage = '저장 데이터를 읽지 못해 새로 시작해요.';
    return defaultState();
  }
}

let state = loadState();

function save() {
  if (readOnly) return false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn('저장 실패', error);
    toast('저장에 실패했어요. 브라우저 저장 공간을 확인해 주세요.');
    return false;
  }
}

/* ═════════════ 카드 조회 · 학습 큐 ═════════════ */
// 새 카드는 카테고리를 번갈아 내보내야 하루에 비슷한 것만 나오지 않는다.
const SEED_ORDER = (() => {
  const groups = CATEGORIES.map((c) => SEED_PATTERNS.filter((p) => p.category === c));
  const longest = Math.max(...groups.map((g) => g.length));
  const order = [];
  for (let i = 0; i < longest; i += 1) {
    for (const group of groups) if (group[i]) order.push(group[i]);
  }
  return order;
})();

const SEED_BY_ID = new Map(SEED_PATTERNS.map((p) => [p.id, p]));

function withProgress(base) {
  return { ...base, ...DEFAULT_PROGRESS, introducedDate: null, ...state.progress[base.id] };
}

function getCard(id) {
  const base = SEED_BY_ID.get(id) || state.customPatterns.find((c) => c.id === id);
  return base ? withProgress(base) : null;
}

function allCards() {
  return [...SEED_PATTERNS, ...state.customPatterns].map(withProgress);
}

function getSession() {
  const today = toDateStr();
  if (state.session.date !== today) state.session = { date: today, retry: [], ahead: [], extraNew: 0 };
  return state.session;
}

const isUnstudied = (card) => card.status === 'new' && card.reviewCount === 0;

/** 아직 한 번도 안 본 카드. 직접 추가한 것이 먼저. */
function unstudiedCards() {
  return [...state.customPatterns, ...SEED_ORDER].map(withProgress).filter(isUnstudied);
}

/** 큐: ① 오늘까지 복습할 카드(오래된 순) → ② 남은 할당량의 새 카드 → ③ 미리 복습 → ④ '모름' 재출제 */
function buildQueue() {
  const today = toDateStr();
  const session = getSession();
  const cards = allCards();

  const due = cards
    .filter((c) => !isUnstudied(c) && c.nextReviewDate !== null && c.nextReviewDate <= today)
    .sort((a, b) => a.nextReviewDate.localeCompare(b.nextReviewDate) || a.id.localeCompare(b.id));

  const introducedToday = cards.filter((c) => c.introducedDate === today).length;
  const allowance = Math.max(0, state.settings.dailyNew + session.extraNew - introducedToday);
  const fresh = unstudiedCards().slice(0, allowance);

  const listed = new Set([...due, ...fresh].map((c) => c.id));
  const extras = [...session.ahead, ...session.retry]
    .filter((id) => !listed.has(id) && listed.add(id))
    .map(getCard)
    .filter(Boolean);

  return [...due, ...fresh, ...extras];
}

function todayRecord() {
  return state.history[toDateStr()] || { ids: [], completed: false };
}

/** 오늘 1장 이상 했고 남은 카드가 없으면 '일일 목표 100%'로 기록한다. */
function syncCompletion(queue) {
  const record = state.history[toDateStr()];
  if (record && record.ids.length > 0 && queue.length === 0 && !record.completed) {
    record.completed = true;
    save();
  }
}

/* ═════════════ SRS ═════════════ */
function nextInterval(grade, previous) {
  if (grade === 'again') return 1;
  if (grade === 'hard') return 3;
  return Math.min(MAX_INTERVAL, Math.max(7, previous * 2));
}

function rateCard(id, grade) {
  const card = getCard(id);
  if (!card) return;
  const today = toDateStr();
  const session = getSession();
  const isRetry = session.retry.includes(id);
  const interval = nextInterval(grade, card.intervalDays);

  state.progress[id] = {
    mySentence: card.mySentence,
    status: grade === 'good' ? 'mastered' : 'learning',
    intervalDays: interval,
    nextReviewDate: addDays(today, interval),
    reviewCount: card.reviewCount + 1,
    introducedDate: card.introducedDate || (isUnstudied(card) ? today : null)
  };

  session.retry = session.retry.filter((x) => x !== id);
  session.ahead = session.ahead.filter((x) => x !== id);
  if (grade === 'again' && !isRetry) session.retry.push(id); // 세션당 1회만 재삽입

  const record = state.history[today] || (state.history[today] = { ids: [], completed: false });
  if (!record.ids.includes(id)) record.ids.push(id);

  syncCompletion(buildQueue());
  save();
}

/* ═════════════ 스트릭 ═════════════ */
const studiedOn = (date) => (state.history[date]?.ids.length || 0) > 0;

function currentStreak() {
  let date = toDateStr();
  if (!studiedOn(date)) date = addDays(date, -1); // 오늘 아직 안 했어도 어제까지의 연속은 유지
  let count = 0;
  while (studiedOn(date)) {
    count += 1;
    date = addDays(date, -1);
  }
  return count;
}

function longestStreak() {
  const dates = Object.keys(state.history).filter(studiedOn).sort();
  let best = 0;
  let run = 0;
  let previous = null;
  for (const date of dates) {
    run = previous && addDays(previous, 1) === date ? run + 1 : 1;
    best = Math.max(best, run);
    previous = date;
  }
  return best;
}

/* ═════════════ 음성 (Web Speech API) ═════════════ */
const synth = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null;
const tts = { voice: null, token: 0, timer: null, utterance: null, onStop: null };

const NATURAL_VOICES = [/natural|neural/i, /google us english/i, /samantha|ava|allison|evan|nathan/i, /aria|jenny|guy|michelle/i, /zira|david|mark/i];

function pickVoice() {
  if (!synth) return;
  const voices = synth.getVoices();
  const langOf = (v) => v.lang.replace('_', '-').toLowerCase();
  const us = voices.filter((v) => langOf(v) === 'en-us');
  const pool = us.length ? us : voices.filter((v) => langOf(v).startsWith('en'));
  let chosen = null;
  for (const re of NATURAL_VOICES) {
    chosen = pool.find((v) => re.test(v.name));
    if (chosen) break;
  }
  tts.voice = chosen || pool.find((v) => v.default) || pool[0] || null; // 없으면 lang=en-US 기본 음성
}

if (synth) {
  pickVoice();
  synth.onvoiceschanged = pickVoice; // 음성 목록은 비동기로 늦게 도착할 수 있다
}

/** '~', '~ing' 같은 자리표시자와 한글 설명은 읽지 않는다. */
function speakable(text) {
  return text
    .replace(/~(ing)?|\.{3}|…/g, ', ')
    .replace(/[+]?\s*[가-힣]+/g, ' ')
    .replace(/\s*,(\s*,)+/g, ',')
    .replace(/\s+([,?.!])/g, '$1')
    .replace(/,(?=[?.!])/g, '')
    .replace(/^[\s,]+|[\s,]+$/g, '')
    .replace(/\s+/g, ' ');
}

function stopSpeech() {
  tts.token += 1;
  clearTimeout(tts.timer);
  if (synth) synth.cancel();
  const done = tts.onStop;
  tts.onStop = null;
  if (done) done();
}

/** times번 반복. 반복 사이에는 따라 말할 시간을 둔다. */
function speak(text, { times = 1, onRound, onDone } = {}) {
  if (!synth) { toast('이 브라우저는 음성 재생을 지원하지 않아요.'); return; }
  const clean = speakable(text);
  if (!clean) { toast('읽을 영어 문장이 없어요.'); return; }
  stopSpeech();
  const token = tts.token;
  tts.onStop = onDone || null;
  const gap = Math.max(1200, (clean.split(' ').length * 420) / state.settings.rate);

  const playRound = (round) => {
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'en-US';
    if (tts.voice) utterance.voice = tts.voice;
    utterance.rate = state.settings.rate;
    utterance.onend = () => {
      if (token !== tts.token) return;
      if (round < times) tts.timer = setTimeout(() => playRound(round + 1), gap);
      else stopSpeech();
    };
    utterance.onerror = (event) => {
      if (token !== tts.token) return;
      if (event.error !== 'canceled' && event.error !== 'interrupted') toast('음성을 재생하지 못했어요.');
      stopSpeech();
    };
    tts.utterance = utterance; // 참조를 잡아 둬야 Chrome에서 onend가 사라지지 않는다
    synth.cancel();
    synth.speak(utterance);
    if (onRound) onRound(round);
  };
  playRound(1);
}

/* ═════════════ DOM 도우미 · 토스트 · 확인창 ═════════════ */
function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node; // 문자열은 텍스트 노드로 들어가므로 HTML 주입이 불가능하다
}

let toastTimer = null;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), TOAST_MS);
}

function confirmDialog(title, message, okLabel = '확인') {
  const dialog = $('#confirm-dialog');
  $('#confirm-title').textContent = title;
  $('#confirm-message').textContent = message;
  $('#confirm-ok').textContent = okLabel;
  dialog.returnValue = '';
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'ok'), { once: true });
  });
}

/* ═════════════ 학습 화면 ═════════════ */
const ui = {
  view: 'home',
  date: toDateStr(),
  cardId: null,
  flipped: false,
  hint: false,
  replay: null,     // R 키로 다시 들을 문장
  loop: null,       // 쉐도잉 대상 { text, label }
  flushSentence: null
};

function resetCardUi() {
  stopSpeech();
  ui.cardId = null;
  ui.flipped = false;
  ui.hint = false;
  ui.replay = null;
  ui.loop = null;
}

function renderHeader() {
  $('#streak-count').textContent = currentStreak();
}

function renderProgress(queue) {
  const studied = todayRecord().ids;
  const pending = new Set(queue.map((c) => c.id));
  const done = studied.filter((id) => !pending.has(id)).length;
  const total = done + pending.size;
  const percent = total ? Math.round((done / total) * 100) : 0;
  $('#progress-text').textContent = `${done} / ${total}`;
  $('#progress-fill').style.width = `${percent}%`;
  $('#progress-bar').setAttribute('aria-valuenow', percent);
}

function renderHome() {
  if (ui.flushSentence) ui.flushSentence();
  ui.flushSentence = null;

  const queue = buildQueue();
  syncCompletion(queue);
  renderHeader();
  renderProgress(queue);

  const area = $('#study-area');
  if (queue.length === 0) {
    resetCardUi();
    area.replaceChildren(...doneScreen());
    return;
  }
  const card = queue[0];
  if (ui.cardId !== card.id) {
    resetCardUi();
    ui.cardId = card.id;
  }
  area.replaceChildren(...(ui.flipped ? cardBack(card) : cardFront(card)));
}

function cardBadges(card) {
  return h('div', { class: 'badges' },
    h('span', { class: 'badge badge-category' }, card.category),
    h('span', { class: `badge badge-${card.status}` },
      getSession().retry.includes(card.id) ? '다시 보기' : STATUS_LABEL[card.status]));
}

function firstTwoWords(pattern) {
  const words = pattern.split(/\s+/).filter((w) => !/^(~|\+|\.{3})/.test(w) && /[A-Za-z]/.test(w));
  return `${words.slice(0, 2).join(' ')} …`;
}

function cardFront(card) {
  return [
    h('article', { class: 'study-card front' },
      cardBadges(card),
      h('div', { class: 'prompt' },
        h('p', { class: 'meaning' }, card.meaning),
        h('p', { class: 'muted small' }, '영어로 어떻게 말할까요?'),
        ui.hint ? h('p', { class: 'hint-text', lang: 'en' }, firstTwoWords(card.pattern)) : null),
      h('button', {
        type: 'button', class: 'btn', 'aria-pressed': String(ui.hint),
        onclick: () => { ui.hint = !ui.hint; renderHome(); }
      }, ui.hint ? '힌트 숨기기' : '💡 첫 2단어 힌트'),
      h('button', { type: 'button', class: 'btn btn-primary', onclick: flipCard }, '답 확인하기')),
    h('p', { class: 'muted small shortcut-help' }, 'Space 뒤집기')
  ];
}

function flipCard() {
  if (!ui.cardId) return;
  stopSpeech();
  ui.flipped = !ui.flipped;
  renderHome();
  window.scrollTo({ top: 0 });
}

function cardBack(card) {
  const examples = card.examples.filter((e) => e.en.trim());
  const defaultTarget = examples.length
    ? { text: examples[0].en, label: '예문 1' }
    : { text: card.pattern, label: '패턴' };
  if (!ui.loop) ui.loop = defaultTarget;
  if (!ui.replay) ui.replay = ui.loop.text;

  const loopLabel = () => `🔁 3회 연속 듣기 (${ui.loop.label})`;
  const loopButton = h('button', { type: 'button', class: 'btn' }, loopLabel());
  let looping = false;
  loopButton.addEventListener('click', () => {
    if (looping) { stopSpeech(); return; }
    ui.replay = ui.loop.text;
    speak(ui.loop.text, {
      times: 3,
      onRound: (round) => {
        looping = true;
        loopButton.classList.add('playing');
        loopButton.textContent = `■ 멈추기 (${round}/3)`;
      },
      onDone: () => {
        looping = false;
        loopButton.classList.remove('playing');
        loopButton.textContent = loopLabel();
      }
    });
  });

  const playButton = (text, label, content, extraClass = 'play-btn') => {
    const button = h('button', { type: 'button', class: `btn ${extraClass}`, 'aria-label': `${label} 듣기` }, content);
    button.addEventListener('click', () => {
      stopSpeech();
      ui.replay = text;
      ui.loop = { text, label };
      loopButton.textContent = loopLabel();
      speak(text, {
        onRound: () => button.classList.add('playing'),
        onDone: () => button.classList.remove('playing')
      });
    });
    return button;
  };

  const rateButtons = [0.8, 1].map((rate) => h('button', {
    type: 'button', class: 'btn', 'aria-pressed': String(state.settings.rate === rate),
    onclick: (event) => {
      stopSpeech();
      state.settings.rate = rate;
      save();
      for (const b of event.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === event.currentTarget));
    }
  }, rate === 1 ? '1.0x' : '0.8x'));

  const gradeButton = (grade, key, label) => {
    const days = nextInterval(grade, card.intervalDays);
    return h('button', { type: 'button', class: `btn rate-${grade}`, 'data-grade': grade, onclick: () => grading(grade) },
      h('span', {}, label),
      h('small', {}, `${days === 1 ? '내일' : `${days}일 뒤`} · ${key}`));
  };

  return [
    h('article', { class: 'study-card back' },
      cardBadges(card),
      h('p', { class: 'pattern-en', lang: 'en' }, card.pattern),
      h('p', { class: 'pattern-ko' }, card.meaning),
      card.tip ? h('p', { class: 'tip' }, card.tip) : null,
      h('div', { class: 'audio-controls' },
        playButton(card.pattern, '패턴', '🔊 패턴', ''),
        h('div', { class: 'rate-toggle', role: 'group', 'aria-label': '재생 속도' }, rateButtons),
        loopButton),
      h('ul', { class: 'examples' }, examples.map((example, i) => h('li', { class: 'example' },
        h('div', { class: 'example-text' },
          h('p', { class: 'en', lang: 'en' }, example.en),
          h('p', { class: 'ko' }, example.ko)),
        playButton(example.en, `예문 ${i + 1}`, '🔊')))),
      mySentenceBox(card)),
    h('div', { class: 'rating-bar' },
      gradeButton('again', 1, '모름'),
      gradeButton('hard', 2, '헷갈림'),
      gradeButton('good', 3, '익숙함')),
    h('p', { class: 'muted small shortcut-help' }, 'Space 뒤집기 · 1/2/3 평가 · R 다시 듣기')
  ];
}

function saveSentence(id, value) {
  const card = getCard(id);
  if (!card || card.mySentence === value) return false;
  const { status, intervalDays, nextReviewDate, reviewCount, introducedDate } = card;
  state.progress[id] = { mySentence: value, status, intervalDays, nextReviewDate, reviewCount, introducedDate };
  return save();
}

function mySentenceBox(card) {
  const textarea = h('textarea', {
    id: 'my-sentence', maxlength: 500, lang: 'en',
    placeholder: '이 패턴으로 내 얘기를 한 문장 써보세요'
  });
  textarea.value = card.mySentence;
  const indicator = h('span', { class: 'muted small', 'aria-live': 'polite' }, '자동 저장돼요');

  let timer = null;
  let unannounced = false;
  const flush = () => {
    clearTimeout(timer);
    if (saveSentence(card.id, textarea.value)) {
      unannounced = true;
      indicator.textContent = '저장됨 ✓';
    }
  };
  textarea.addEventListener('input', () => {
    indicator.textContent = '입력 중…';
    clearTimeout(timer);
    timer = setTimeout(flush, 400);
  });
  textarea.addEventListener('blur', () => {
    flush();
    if (unannounced) toast('내 문장을 저장했어요');
    unannounced = false;
  });
  ui.flushSentence = flush;

  const listen = h('button', { type: 'button', class: 'btn' }, '🔊 내 문장 듣기');
  listen.addEventListener('click', () => {
    flush();
    if (!textarea.value.trim()) { toast('먼저 문장을 써주세요'); return; }
    ui.replay = textarea.value;
    speak(textarea.value);
  });

  return h('div', { class: 'my-sentence' },
    h('label', { for: 'my-sentence' }, '✍️ 내 이야기로 1문장 써보기'),
    textarea,
    h('div', { class: 'my-sentence-footer' }, indicator, listen));
}

function grading(grade) {
  if (!ui.cardId || !ui.flipped) return;
  if (ui.flushSentence) ui.flushSentence();
  ui.flushSentence = null;
  rateCard(ui.cardId, grade);
  resetCardUi();
  renderHome();
  window.scrollTo({ top: 0 });
}

/* ═════════════ 완료 화면 · Gemini Live ═════════════ */
function buildGeminiPrompt(level) {
  const cards = todayRecord().ids.map(getCard).filter(Boolean);
  const list = cards.map((c, i) => {
    const mine = c.mySentence.trim();
    return `${i + 1}. ${c.pattern} (${c.meaning})${mine ? `\n   - 내가 만든 문장: "${mine}"` : ''}`;
  }).join('\n');

  const style = level === 'beginner'
    ? [
      '- 초급자야. 천천히, 또박또박 말해 줘.',
      '- 쉬운 단어와 짧은 문장(10단어 안팎)만 써 줘.',
      '- 내가 막히면 한국어로 짧게 힌트를 줘.'
    ]
    : [
      '- 원어민 친구처럼 자연스러운 속도로 말해 줘.',
      "- 축약형(gonna, wanna)과 일상 구어 표현을 편하게 써 줘.",
      '- 대화는 되도록 영어로만 하고, 내가 요청할 때만 한국어를 써 줘.'
    ];

  return [
    '지금부터 너는 내 영어 회화 롤플레이 파트너야. 음성으로 대화하자.',
    '',
    `[난이도: ${level === 'beginner' ? '초급·천천히' : '일상·자연스럽게'}]`,
    ...style,
    '',
    '[오늘 연습한 패턴]',
    list,
    '',
    '[진행 방법]',
    '1. 위 패턴이 자연스럽게 나올 만한 일상 상황을 하나 정해서 한 줄로 알려 주고, 네가 먼저 영어로 말을 걸어 줘.',
    '2. 한 번에 1~2문장만 말하고 내 대답을 기다려 줘.',
    '3. 내가 패턴을 하나씩 직접 써 볼 수 있게 질문으로 유도해 줘.',
    '4. 내 문장이 어색하면 더 자연스러운 표현을 한 번만 짧게 알려 주고 대화를 이어가 줘.',
    "5. 내가 'finish'라고 하면 잘 쓴 패턴과 다시 연습할 패턴을 한국어로 정리해 줘."
  ].join('\n');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // http로 다른 기기에서 접속한 경우 등 clipboard API를 못 쓸 때
    const area = h('textarea', { readonly: true, style: 'position:fixed;opacity:0;top:0' });
    area.value = text;
    document.body.append(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    area.remove();
    return ok;
  }
}

function geminiCard() {
  const preview = h('pre', { class: 'prompt-preview' }, buildGeminiPrompt(state.settings.level));
  const levels = [['beginner', '🐢 초급·천천히'], ['natural', '💬 일상·자연스럽게']].map(([level, label]) => h('button', {
    type: 'button', class: 'btn', 'data-level': level, 'aria-pressed': String(state.settings.level === level),
    onclick: (event) => {
      state.settings.level = level;
      save();
      preview.textContent = buildGeminiPrompt(level);
      for (const b of event.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === event.currentTarget));
    }
  }, label));

  return h('section', { class: 'panel' },
    h('h2', {}, '🎙 Gemini Live로 실전 연습'),
    h('p', { class: 'muted small' }, '오늘 패턴과 내 문장을 담은 롤플레이 프롬프트를 복사해서 Gemini Live에 붙여넣으세요.'),
    h('div', { class: 'segmented', role: 'group', 'aria-label': '난이도' }, levels),
    h('details', {}, h('summary', { class: 'muted small' }, '프롬프트 미리보기'), preview),
    h('button', {
      type: 'button', class: 'btn btn-primary btn-block', id: 'copy-prompt-btn',
      onclick: async () => {
        const ok = await copyText(buildGeminiPrompt(state.settings.level));
        toast(ok ? '프롬프트를 복사했어요' : '복사하지 못했어요. 미리보기에서 직접 복사해 주세요');
      }
    }, '📋 프롬프트 복사하기'));
}

function doneScreen() {
  const record = todayRecord();
  const fresh = unstudiedCards().length;
  const upcoming = allCards()
    .filter((c) => !isUnstudied(c) && c.nextReviewDate > toDateStr() && !record.ids.includes(c.id))
    .sort((a, b) => a.nextReviewDate.localeCompare(b.nextReviewDate) || a.id.localeCompare(b.id));

  let more = null;
  if (fresh > 0) {
    more = h('button', {
      type: 'button', class: 'btn btn-block', id: 'more-btn',
      onclick: () => {
        const session = getSession();
        const introduced = allCards().filter((c) => c.introducedDate === toDateStr()).length;
        // 설정을 낮춘 뒤에도 정확히 2개가 더 나오도록 기준을 맞춘다
        session.extraNew = Math.max(0, introduced - state.settings.dailyNew) + EXTRA_BATCH;
        save();
        renderHome();
      }
    }, `➕ 새 패턴 ${Math.min(EXTRA_BATCH, fresh)}개 더 공부하기`);
  } else if (upcoming.length > 0) {
    more = h('button', {
      type: 'button', class: 'btn btn-block', id: 'more-btn',
      onclick: () => {
        getSession().ahead = upcoming.slice(0, EXTRA_BATCH).map((c) => c.id);
        save();
        renderHome();
      }
    }, `⏩ 예정된 복습 ${Math.min(EXTRA_BATCH, upcoming.length)}개 미리 하기`);
  }

  const studied = record.ids.length > 0;
  return [
    h('section', { class: 'panel done' },
      h('p', { class: 'emoji' }, studied ? '🎉' : '☕'),
      h('h2', {}, studied ? '오늘 학습 완료!' : '지금은 공부할 카드가 없어요'),
      h('p', { class: 'muted' }, studied
        ? `오늘 ${record.ids.length}개 패턴을 공부했어요.`
        : '패턴 사전에서 내 패턴을 추가할 수 있어요.')),
    record.ids.map(getCard).some(Boolean) ? geminiCard() : null,
    more
  ].filter(Boolean);
}

/* ═════════════ 패턴 사전 ═════════════ */
const normalizeSearch = (text) => text.toLowerCase().replace(/['’‘`]/g, '').replace(/\s+/g, ' ').trim();
const openItems = new Set();

function renderLibrary() {
  const query = normalizeSearch($('#search-input').value);
  const status = $('#filter-status').value;
  const category = $('#filter-category').value;
  const cards = allCards();

  const found = cards.filter((c) => {
    if (status !== 'all' && c.status !== status) return false;
    if (category !== 'all' && c.category !== category) return false;
    if (!query) return true;
    const haystack = [c.pattern, c.meaning, c.tip, c.mySentence, ...c.examples.flatMap((e) => [e.en, e.ko])].join(' \n ');
    return normalizeSearch(haystack).includes(query);
  });
  found.sort((a, b) => Number(b.isCustom) - Number(a.isCustom)); // 내 패턴을 위로

  $('#library-count').textContent = `${found.length}개 / 전체 ${cards.length}개`;
  $('#library-list').replaceChildren(...(found.length
    ? found.map(libraryItem)
    : [h('p', { class: 'empty' }, '조건에 맞는 패턴이 없어요.')]));
}

function libraryItem(card) {
  const say = (text) => h('button', {
    type: 'button', class: 'btn play-btn', 'aria-label': '듣기', onclick: () => speak(text)
  }, '🔊');

  const details = h('details', { class: 'library-item', 'data-id': card.id, open: openItems.has(card.id) },
    h('summary', {},
      h('span', { class: 'badges' },
        h('span', { class: 'badge badge-category' }, card.category),
        h('span', { class: `badge badge-${card.status}` }, STATUS_LABEL[card.status]),
        card.isCustom ? h('span', { class: 'badge' }, '내 패턴') : null),
      h('span', { class: 'en', lang: 'en' }, card.pattern),
      h('span', { class: 'ko' }, card.meaning)),
    h('div', { class: 'library-body' },
      card.tip ? h('p', { class: 'tip' }, card.tip) : null,
      h('ul', { class: 'examples' }, card.examples.filter((e) => e.en.trim()).map((e) => h('li', { class: 'example' },
        h('div', { class: 'example-text' },
          h('p', { class: 'en', lang: 'en' }, e.en),
          h('p', { class: 'ko' }, e.ko)),
        say(e.en)))),
      card.mySentence.trim() ? h('p', { class: 'mine' }, '✍️ ', card.mySentence) : null,
      card.nextReviewDate ? h('p', { class: 'muted small' }, `다음 복습 ${card.nextReviewDate} · 누적 ${card.reviewCount}회`) : null,
      h('div', { class: 'btn-row' },
        h('button', { type: 'button', class: 'btn', onclick: () => speak(card.pattern) }, '🔊 패턴'),
        card.isCustom ? h('button', { type: 'button', class: 'btn', onclick: () => openPatternDialog(card.id) }, '수정') : null,
        card.isCustom ? h('button', { type: 'button', class: 'btn btn-danger', onclick: () => deletePattern(card.id) }, '삭제') : null)));

  details.addEventListener('toggle', () => {
    if (details.open) openItems.add(card.id);
    else openItems.delete(card.id);
  });
  return details;
}

let editingId = null;

function openPatternDialog(id = null) {
  editingId = id;
  const form = $('#pattern-form');
  form.reset();
  $('#pattern-dialog-title').textContent = id ? '내 패턴 수정' : '내 패턴 추가';
  const card = id ? state.customPatterns.find((c) => c.id === id) : null;
  if (card) {
    for (const name of ['category', 'pattern', 'meaning', 'tip']) form.elements[name].value = card[name];
    card.examples.forEach((e, i) => {
      form.elements[`en${i + 1}`].value = e.en;
      form.elements[`ko${i + 1}`].value = e.ko;
    });
  }
  $('#pattern-dialog').showModal();
}

function submitPattern(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const value = (name) => form.elements[name].value.trim();
  if (!value('pattern') || !value('meaning')) { toast('영어 패턴과 한국어 뜻은 꼭 적어주세요'); return; }

  const item = {
    id: editingId || `custom_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    category: value('category'),
    pattern: value('pattern'),
    meaning: value('meaning'),
    tip: value('tip'),
    examples: [1, 2].map((i) => ({ en: value(`en${i}`), ko: value(`ko${i}`) })).filter((e) => e.en || e.ko),
    isCustom: true
  };
  const index = state.customPatterns.findIndex((c) => c.id === item.id);
  if (index >= 0) state.customPatterns[index] = item;
  else state.customPatterns.push(item);

  const saved = save();
  $('#pattern-dialog').close();
  resetCardUi();
  renderAll();
  if (saved) toast('패턴을 저장했어요');
}

async function deletePattern(id) {
  const card = getCard(id);
  if (!card) return;
  const ok = await confirmDialog('패턴 삭제', `"${card.pattern}" 패턴과 학습 상태를 삭제할까요? 되돌릴 수 없어요.`, '삭제');
  if (!ok) return;
  state.customPatterns = state.customPatterns.filter((c) => c.id !== id);
  delete state.progress[id];
  openItems.delete(id);
  save();
  resetCardUi();
  renderAll();
  toast('삭제했어요');
}

/* ═════════════ 기록 · 설정 ═════════════ */
function renderStats() {
  $('#stat-mastered').textContent = allCards().filter((c) => c.status === 'mastered').length;
  $('#stat-streak').textContent = currentStreak();
  $('#stat-longest').textContent = longestStreak();
  renderGrass();
  $('#setting-daily-new').value = String(state.settings.dailyNew);
  $('#setting-theme').value = state.settings.theme;
  $('#setting-rate').value = String(state.settings.rate);
}

function renderGrass() {
  const today = toDateStr();
  const start = addDays(today, -69);
  const cells = [];
  // 첫 열을 일요일부터 맞추기 위한 빈칸
  for (let i = 0; i < parseDateStr(start).getDay(); i += 1) cells.push(h('span', { class: 'cell blank' }));
  for (let i = 0; i < 70; i += 1) {
    const date = addDays(start, i);
    const record = state.history[date];
    const count = record?.ids.length || 0;
    const level = count === 0 ? 0 : record.completed ? 2 : 1;
    const label = `${date} · ${count}장${level === 2 ? ' · 목표 달성' : ''}`;
    cells.push(h('button', {
      type: 'button',
      class: `cell level-${level}${date === today ? ' today' : ''}`,
      title: label,
      'aria-label': label,
      tabindex: '-1',
      onclick: () => { $('#grass-detail').textContent = label; }
    }));
  }
  $('#grass').replaceChildren(...cells);
}

function applyTheme() {
  document.documentElement.dataset.theme = state.settings.theme;
  $('meta[name="theme-color"]').content = state.settings.theme === 'light' ? '#F1F5F9' : '#0F172A';
}

function backup() {
  const now = new Date();
  const payload = {
    app: 'patterndeck',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: `${toDateStr(now)} ${pad(now.getHours())}:${pad(now.getMinutes())}`,
    data: state
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  const link = h('a', { href: url, download: `patterndeck-backup-${toDateStr(now)}.json` });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('백업 파일을 내려받았어요');
}

/** 백업 파일 내용을 검사해 상태 객체로 바꾼다. 문제가 있으면 예외. */
function parseBackup(text) {
  let payload;
  try { payload = JSON.parse(text); } catch { throw new Error('JSON 파일이 아니에요.'); }
  if (!isObject(payload) || payload.app !== 'patterndeck') throw new Error('PatternDeck 백업 파일이 아니에요.');
  const data = migrate(payload.data);
  return normalizeState(data, { strict: true });
}

async function restore(file) {
  try {
    if (file.size > 2 * 1024 * 1024) throw new Error('파일이 너무 커요.');
    const restored = parseBackup(await file.text());
    const studied = Object.values(restored.progress).filter((p) => p.reviewCount > 0).length;
    const ok = await confirmDialog('백업 복원',
      `지금 기록을 지우고 백업(학습한 패턴 ${studied}개, 내 패턴 ${restored.customPatterns.length}개)으로 바꿀까요?`, '복원');
    if (!ok) return;
    state = restored;
    readOnly = false;
    const saved = save();
    applyTheme();
    resetCardUi();
    ui.flushSentence = null;
    renderAll();
    if (saved) toast('복원했어요');
  } catch (error) {
    toast(`복원 실패: ${error.message}`);
  }
}

async function resetRecords() {
  const ok = await confirmDialog('학습 기록 초기화',
    '복습 일정, 잔디, 연속일, 내가 쓴 문장이 모두 지워져요. 직접 추가한 패턴과 설정은 남아요. 되돌릴 수 없어요.', '초기화');
  if (!ok) return;
  const fresh = defaultState();
  state = { ...fresh, customPatterns: state.customPatterns, settings: state.settings };
  readOnly = false;
  save();
  resetCardUi();
  ui.flushSentence = null;
  renderAll();
  toast('기록을 초기화했어요');
}

/* ═════════════ 화면 전환 · 이벤트 ═════════════ */
function renderAll() {
  renderHeader();
  if (ui.view === 'home') renderHome();
  else if (ui.view === 'library') renderLibrary();
  else renderStats();
}

function switchView(view) {
  if (ui.flushSentence) ui.flushSentence();
  stopSpeech();
  ui.view = view;
  for (const name of ['home', 'library', 'stats']) $(`#view-${name}`).hidden = name !== view;
  for (const tab of document.querySelectorAll('.tab')) {
    const active = tab.dataset.view === view;
    tab.classList.toggle('active', active);
    if (active) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  renderAll();
  window.scrollTo({ top: 0 });
}

function isTyping(target) {
  return target instanceof Element && (target.closest('input, textarea, select') !== null || target.isContentEditable);
}

function onKeyDown(event) {
  if (ui.view !== 'home' || isTyping(event.target) || document.querySelector('dialog[open]')) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return; // Ctrl+R 새로고침 등은 그대로
  if (!ui.cardId) return;

  // event.code를 쓰면 한글 입력 상태에서도 동작한다
  const grades = { Digit1: 'again', Digit2: 'hard', Digit3: 'good', Numpad1: 'again', Numpad2: 'hard', Numpad3: 'good' };
  if (event.code === 'Space') {
    event.preventDefault();
    if (!event.repeat) flipCard();
  } else if (grades[event.code] && ui.flipped) {
    event.preventDefault();
    if (!event.repeat) grading(grades[event.code]);
  } else if (event.code === 'KeyR' && ui.flipped && ui.replay) {
    event.preventDefault();
    speak(ui.replay);
  }
}

// 포커스된 버튼이 Space로 함께 눌리는 것을 막는다(Firefox는 keyup에서 클릭이 발생).
function onKeyUp(event) {
  if (event.code === 'Space' && ui.view === 'home' && ui.cardId && !isTyping(event.target)
    && !document.querySelector('dialog[open]')) event.preventDefault();
}

/** 앱을 켜 둔 채 자정이 지나면 새 날짜로 다시 그린다. */
function checkDateChange() {
  if (ui.date === toDateStr()) return;
  if (isTyping(document.activeElement)) return; // 입력 중에는 방해하지 않는다
  ui.date = toDateStr();
  resetCardUi();
  renderAll();
}

function init() {
  for (const select of [$('#filter-category'), $('#form-category')]) {
    select.append(...CATEGORIES.map((c) => h('option', { value: c }, c)));
  }

  for (const tab of document.querySelectorAll('.tab')) {
    tab.addEventListener('click', () => switchView(tab.dataset.view));
  }

  $('#search-input').addEventListener('input', renderLibrary);
  $('#filter-status').addEventListener('change', renderLibrary);
  $('#filter-category').addEventListener('change', renderLibrary);
  $('#add-pattern-btn').addEventListener('click', () => openPatternDialog());
  $('#pattern-form').addEventListener('submit', submitPattern);
  $('#pattern-cancel').addEventListener('click', () => $('#pattern-dialog').close());
  $('#confirm-cancel').addEventListener('click', () => $('#confirm-dialog').close());
  $('#confirm-ok').addEventListener('click', () => $('#confirm-dialog').close('ok'));

  const onSetting = (selector, apply) => $(selector).addEventListener('change', (event) => {
    apply(event.target.value);
    if (save()) toast('설정을 저장했어요');
  });
  onSetting('#setting-daily-new', (v) => { state.settings.dailyNew = Number(v); });
  onSetting('#setting-theme', (v) => { state.settings.theme = v; applyTheme(); });
  onSetting('#setting-rate', (v) => { state.settings.rate = Number(v); });

  $('#backup-btn').addEventListener('click', backup);
  $('#restore-btn').addEventListener('click', () => $('#restore-input').click());
  $('#restore-input').addEventListener('change', (event) => {
    const [file] = event.target.files;
    event.target.value = ''; // 같은 파일을 다시 골라도 change가 발생하도록
    if (file) restore(file);
  });
  $('#reset-btn').addEventListener('click', resetRecords);

  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (ui.flushSentence) ui.flushSentence();
    } else checkDateChange();
  });
  window.addEventListener('pagehide', () => {
    if (ui.flushSentence) ui.flushSentence();
    stopSpeech();
  });
  setInterval(checkDateChange, 60 * 1000);

  // 다른 탭에서 바뀐 기록을 반영해 서로 덮어쓰지 않게 한다
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    state = loadState();
    ui.flushSentence = null;
    applyTheme();
    resetCardUi();
    renderAll();
  });

  $('#load-notice').remove();
  applyTheme();
  renderAll();
  if (startupMessage) toast(startupMessage);

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js').catch((error) => console.warn('서비스 워커 등록 실패', error));
  }
}

init();
