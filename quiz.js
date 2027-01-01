import { cards } from './cards.js';
import { calendarDay, createRound, eligibleCards, normalizeQuiz, submitAnswer, rateAnswer, questionOfTheDay } from './quiz-engine.js';
import { buildNotebook } from './notebook.js';
import { renderFeedback, renderQuestion, renderResults } from './quiz-view.js';
import { interviewJournal } from './journal.js';
import { practiceClock } from './practice-timer.js';

const el = id => document.getElementById(id);
const key = 'daily-forge-quiz-v1';
const settingsKey = 'daily-forge-quiz-settings-v1';
const filters = ['track', 'mode', 'size', 'difficulty'];
const byId = new Map(cards.map(card => [card.id, card]));
const linkedCard = byId.get(new URLSearchParams(location.search).get('question'));
let state = normalizeQuiz(null, cards);
const renderJournal = interviewJournal(cards, () => state.records, begin);
const renderClock = practiceClock(() => state.round, persist);
try {
  state = normalizeQuiz(JSON.parse(localStorage.getItem(key)), cards);
  const saved = JSON.parse(localStorage.getItem(settingsKey));
  for (const id of filters) {
    if (Array.from(el(id).options).some(option => option.value === saved?.[id])) el(id).value = saved[id];
  }
} catch {
  el('storage-status').textContent = 'Không đọc được phiên trước trên trình duyệt này.';
}
const requestedTrack = new URLSearchParams(location.search).get('track');
if (requestedTrack === 'java' || requestedTrack === 'micro') {
  el('track').value = requestedTrack;
  el('mode').value = 'mix';
}

function persist() {
  let message = 'Đã lưu trên thiết bị này.';
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    message = 'Không thể lưu trên thiết bị. Hãy sao chép câu trả lời trước khi rời trang.';
  }
  if (el('storage-status').textContent !== message) el('storage-status').textContent = message;
}

function options() {
  return { track: el('track').value, level: el('difficulty').value, mode: el('mode').value, size: Number(el('size').value) };
}

function updateSettings(active) {
  const pool = eligibleCards(cards, state.records, options()).length;
  el('settings-title').textContent = active ? 'Phiên đang luyện' : 'Thiết lập phiên';
  el('settings').hidden = active;
  el('pool').textContent = active ? 'Đã tự đánh giá ' + state.round.index + ' / ' + state.round.ids.length + ' câu.' :
    pool ? pool + ' câu phù hợp với lựa chọn của bạn.' : el('mode').value === 'due' ?
      'Hôm nay chưa có câu đến lịch ôn với bộ lọc này.' : 'Chưa có câu cần ôn với bộ lọc này.';
  el('start').disabled = active || !pool;
  el('stop').hidden = !active;
}

function render(focus = false) {
  const { round, records } = state;
  const entries = Object.values(records);
  el('seen').textContent = entries.length;
  el('known').textContent = entries.filter(record => record.rating === 'known').length;
  el('again').textContent = entries.filter(record => record.rating === 'again').length;
  el('export').hidden = !entries.length;
  const active = Boolean(round && round.index < round.ids.length);
  renderJournal(active);
  renderClock();
  updateSettings(active);
  el('daily').hidden = active && (!linkedCard || linkedCard.id === round.ids[round.index]);
  el('daily').textContent = linkedCard ? 'Luyện câu được chia sẻ · ' + linkedCard.title + ' →' : 'Luyện câu hôm nay →';
  el('copy-status').textContent = '';
  el('welcome').hidden = Boolean(round);
  el('session').hidden = !active;
  el('summary').hidden = !round || active;
  const card = active ? byId.get(round.ids[round.index]) : null;
  const revealed = active && round.submitted;
  renderFeedback(card, round, records);
  if (active) renderQuestion(card, round);
  else if (round) renderResults(round, records, byId);
  if (focus) el(revealed ? 'feedback-title' : 'quiz-card').focus();
}

function begin(ids) {
  if (!ids.length) return;
  state.round = { ids, index: 0, draft: '', submitted: false };
  persist();
  render(true);
}
el('daily').onclick = () => {
  const round = state.round;
  if (round && round.index < round.ids.length &&
      !confirm('Mở câu được chia sẻ và kết thúc phiên đang luyện? Các câu đã đánh giá vẫn được lưu.')) return;
  begin([(linkedCard || questionOfTheDay(cards)).id]);
};
el('copy-question').onclick = async () => {
  const round = state.round;
  if (!round?.submitted) return;
  const url = new URL('./quiz.html', location.href);
  url.searchParams.set('question', round.ids[round.index]);
  try {
    await navigator.clipboard.writeText(url.href);
    el('copy-status').textContent = 'Đã sao chép liên kết câu hỏi.';
  } catch {
    const link = document.createElement('a');
    link.href = url.href;
    link.textContent = url.href;
    el('copy-status').replaceChildren('Liên kết để sao chép: ', link);
  }
};
el('settings').onchange = () => {
  updateSettings(false);
  try {
    const selected = Object.fromEntries(filters.map(id => [id, el(id).value]));
    localStorage.setItem(settingsKey, JSON.stringify(selected));
  } catch {
    el('storage-status').textContent = 'Bộ lọc chỉ được giữ trong lần mở trang này.';
  }
};
el('settings').onsubmit = event => {
  event.preventDefault();
  if (!el('start').disabled) begin(createRound(cards, state.records, options()));
};
el('draft').oninput = event => {
  if (!state.round || state.round.submitted) return;
  state.round.draft = event.target.value;
  el('submit').disabled = !state.round.draft.trim();
  persist();
};
el('answer-form').onsubmit = event => {
  event.preventDefault();
  state = submitAnswer(state);
  persist();
  render(true);
};
el('extra-draft').oninput = event => {
  if (!state.round?.submitted || state.round.followup?.submitted) return;
  state.round.followup = {draft:event.target.value, submitted:false};
  el('extra-submit').disabled = !event.target.value.trim();
  persist();
};
el('extra-form').onsubmit = event => {
  event.preventDefault();
  const extra = state.round?.followup;
  if (!state.round?.submitted || !extra?.draft.trim() || extra.submitted) return;
  extra.submitted = true;
  persist();
  render();
  el('extra-model').focus();
};
el('criteria').onchange = () => {
  if (!state.round?.submitted) return;
  const inputs = [...el('criteria').querySelectorAll('input')];
  const matched = inputs.filter(input => input.checked).map(input => Number(input.value));
  state.round.matched = matched;
  el('rubric-status').textContent = matched.length + ' / ' + inputs.length + ' ý đã nêu.';
  persist();
};
for (const [id, rating] of [['retry', 'again'], ['master', 'known']]) {
  el(id).onclick = () => {
    state = rateAnswer(state, rating);
    persist();
    render(true);
  };
}
el('review').onclick = () => begin(state.round.ids.filter(id => state.records[id]?.rating === 'again'));
el('export').onclick = () => {
  const file = new Blob([buildNotebook(cards, state.records)], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'daily-forge-so-on-phong-van.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
el('stop').onclick = () => {
  if (!confirm('Kết thúc phiên này? Các câu đã đánh giá vẫn được lưu. Câu đang viết sẽ được bỏ qua.')) return;
  state.round = null;
  persist();
  render(true);
};
function refreshQuiz() {
  try {
    state = normalizeQuiz(JSON.parse(localStorage.getItem(key)), cards);
    render();
    el('storage-status').textContent = 'Đã cập nhật tiến độ từ bộ nhớ của trình duyệt.';
  } catch {
    el('storage-status').textContent = 'Không đọc được thay đổi từ thẻ khác.';
  }
}
window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) refreshQuiz();
});
window.addEventListener('pageshow', event => { if (event.persisted) refreshQuiz(); });
let displayedDay = calendarDay();
function refreshCalendar() {
  const today = calendarDay();
  if (today === displayedDay || document.hidden) return;
  displayedDay = today;
  const active = Boolean(state.round && state.round.index < state.round.ids.length);
  renderJournal(active);
  updateSettings(active);
}
document.addEventListener('visibilitychange', refreshCalendar);
setInterval(refreshCalendar, 60000);
render();
el('quiz-filters').disabled = false;
