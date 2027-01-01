import { cards } from './cards.js';
import { createRound, eligibleCards, normalizeQuiz, submitAnswer, rateAnswer } from './quiz-engine.js';
import { buildNotebook } from './notebook.js';
import { interviewJournal } from './journal.js';

const el = id => document.getElementById(id);
const key = 'daily-forge-quiz-v1';
const settingsKey = 'daily-forge-quiz-settings-v1';
const topics = { java: 'Java backend', micro: 'Microservices' };
const byId = new Map(cards.map(card => [card.id, card]));
let state = normalizeQuiz(null, cards);
const renderJournal = interviewJournal(cards, () => state.records, begin);
try {
  state = normalizeQuiz(JSON.parse(localStorage.getItem(key)), cards);
  const saved = JSON.parse(localStorage.getItem(settingsKey));
  for (const id of ['track', 'mode', 'size', 'difficulty']) {
    if (Array.from(el(id).options).some(option => option.value === saved?.[id])) el(id).value = saved[id];
  }
} catch {
  el('storage-status').textContent = 'Không đọc được phiên trước trên trình duyệt này.';
}

function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    const settings = options();
    localStorage.setItem(settingsKey, JSON.stringify({ ...settings, size: String(settings.size), difficulty: settings.level }));
    el('storage-status').textContent = 'Đã lưu trên thiết bị này.';
  } catch {
    el('storage-status').textContent = 'Không thể lưu trên thiết bị. Hãy sao chép câu trả lời trước khi rời trang.';
  }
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
  updateSettings(active);
  el('welcome').hidden = Boolean(round);
  el('session').hidden = !active;
  el('summary').hidden = !round || active;
  const card = active ? byId.get(round.ids[round.index]) : null;
  const revealed = active && round.submitted;
  el('model').textContent = revealed ? card.answer : '';
  el('criteria').replaceChildren(...(revealed ? card.criteria : []).map(item => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
  el('feedback').hidden = !revealed;
  const previous = revealed ? records[card.id]?.answer : '';
  el('previous').hidden = !previous;
  el('previous').open = false;
  el('old-answer').textContent = previous || '';
  const extra = revealed ? round.followup : null;
  el('deeper').open = Boolean(extra?.draft);
  el('extra-prompt').textContent = revealed ? card.followup : '';
  el('extra-draft').value = extra?.draft || '';
  el('extra-draft').readOnly = Boolean(extra?.submitted);
  el('extra-submit').disabled = !extra?.draft.trim();
  el('extra-submit').hidden = Boolean(extra?.submitted);
  el('extra-model').hidden = !extra?.submitted;
  el('extra-model').textContent = extra?.submitted ? card.followupAnswer : '';
  if (active) {
    el('position').textContent = 'CÂU ' + (round.index + 1) + ' / ' + round.ids.length;
    el('round-progress').max = round.ids.length;
    el('round-progress').value = round.index;
    el('subject').textContent = topics[card.track];
    el('level').textContent = card.level;
    el('card-title').textContent = card.title;
    el('prompt').textContent = card.prompt;
    el('draft').value = round.draft;
    el('draft').readOnly = revealed;
    el('submit').hidden = revealed;
    el('submit').disabled = revealed || !round.draft.trim();
  } else if (round) {
    const needsReview = round.ids.filter(id => records[id]?.rating === 'again').length;
    el('result').textContent = round.ids.length + ' câu đã luyện · ' + (round.ids.length - needsReview) + ' câu đã nắm · ' + needsReview + ' câu cần ôn.';
    el('results').replaceChildren(...round.ids.map(id => {
      const li = document.createElement('li');
      const record = records[id];
      li.textContent = byId.get(id).title + ' — ' + (record?.rating === 'known' ? 'Đã nắm' : 'Cần ôn lại');
      if (Number.isInteger(record?.dueDay)) {
        const date = new Date(record.dueDay * 86400000).toLocaleDateString('vi-VN', { timeZone: 'UTC' });
        li.append(document.createElement('br'), 'Ôn tiếp ngày ' + date);
      }
      return li;
    }));
    el('review').hidden = !needsReview;
  }
  if (focus) el(revealed ? 'feedback-title' : 'quiz-card').focus();
}

function begin(ids) {
  if (!ids.length) return;
  state.round = { ids, index: 0, draft: '', submitted: false };
  persist();
  render(true);
}
el('settings').onchange = () => updateSettings(false);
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
render();
