import { days, tracks } from './plan.js';
import { normalizeProgress, nextLesson, storageKey } from './progress.js';

const el = id => document.getElementById(id);
let progress = {};
let storageMessage = '';
try {
  progress = normalizeProgress(JSON.parse(localStorage.getItem(storageKey)));
} catch {
  storageMessage = 'Không đọc được tiến độ đã lưu trên trình duyệt này.';
}
const findHash = () => days.find(day => '#' + day.id === location.hash);
let active = findHash() || nextLesson(days, progress);
const visibleDays = () => days.filter(day => !el('track').value || day.track === el('track').value);

function save(change) {
  try {
    const latest = localStorage.getItem(storageKey);
    if (latest) progress = normalizeProgress(JSON.parse(latest));
    progress[active.id] = { ...progress[active.id], ...change };
    localStorage.setItem(storageKey, JSON.stringify(progress));
    storageMessage = 'Đã lưu trên trình duyệt này.';
  } catch {
    progress[active.id] = { ...progress[active.id], ...change };
    storageMessage = 'Trình duyệt không thể lưu. Hãy sao chép ghi chú trước khi đóng trang.';
  }
  el('save').textContent = storageMessage;
}

function choose(day, focus = true) {
  active = day;
  history.replaceState(null, '', '#' + day.id);
  render();
  if (focus) el('lesson').focus();
}

function lessonButton(day) {
  const button = document.createElement('button');
  const number = document.createElement('span');
  number.className = 'num';
  number.textContent = String(day.number).padStart(2, '0') + (progress[day.id]?.done ? ' ✓' : '');
  button.append(number, document.createTextNode(day.title));
  if (day === active) button.setAttribute('aria-current', 'step');
  button.onclick = () => choose(day);
  return button;
}

function renderSchedule(visible) {
  const weeks = new Map();
  for (const day of visible) {
    const week = Math.ceil(day.number / 7);
    if (!weeks.has(week)) weeks.set(week, []);
    weeks.get(week).push(day);
  }
  const sections = [];
  for (const [week, lessons] of weeks) {
    const section = document.createElement('details');
    const summary = document.createElement('summary');
    const count = document.createElement('small');
    const completed = lessons.filter(day => progress[day.id]?.done).length;
    count.textContent = completed + ' / ' + lessons.length + ' buổi';
    summary.append('Tuần ' + week, count);
    section.open = lessons.includes(active);
    section.append(summary, ...lessons.map(lessonButton));
    sections.push(section);
  }
  el('schedule').replaceChildren(...sections);
}

function render() {
  const visible = visibleDays();
  const completed = days.filter(day => progress[day.id]?.done).length;
  el('count').textContent = completed + ' / ' + days.length;
  el('meter').value = completed;
  renderSchedule(visible);
  el('day').textContent = 'TUẦN ' + Math.ceil(active.number / 7) + ' / BUỔI ' + active.number;
  el('category').textContent = tracks[active.track];
  const practice = el('interview-link');
  practice.hidden = active.track !== 'java';
  if (!practice.hidden) {
    const micro = Number(active.id.slice(5)) >= 10;
    practice.href = './quiz.html?track=' + (micro ? 'micro' : 'java');
    practice.textContent = 'Luyện phỏng vấn ' + (micro ? 'microservices' : 'Java backend') + ' →';
  }
  for (const [id, key] of Object.entries({ title:'title', concept:'lesson', exercise:'exercise', question:'question' })) {
    el(id).textContent = active[key];
  }
  if (active.link) {
    const link = document.createElement('a');
    link.href = active.link;
    link.textContent = 'Luyện dạng tương tự trên LeetCode ↗';
    link.target = '_blank';
    link.rel = 'noopener';
    el('exercise').append(document.createElement('br'), link);
  }
  el('reply').value = progress[active.id]?.reply || '';
  renderLessonAnswer();
  el('note').value = progress[active.id]?.note || '';
  el('save').textContent = storageMessage;
  el('complete').textContent = progress[active.id]?.done ? '✓ Đã học · đánh dấu học lại' : 'Đánh dấu đã học';
  el('next').disabled = visible.at(-1) === active;
}
function renderLessonAnswer() {
  const revealed = Boolean(progress[active.id]?.revealed && el('reply').value.trim());
  el('answer').hidden = !revealed;
  el('answer').textContent = revealed ? active.answer : '';
  el('reveal').disabled = !el('reply').value.trim();
  el('reveal').setAttribute('aria-expanded', String(revealed));
  el('reveal').textContent = revealed ? 'Ẩn gợi ý' : 'Xem gợi ý sau khi trả lời';
}
el('reveal').setAttribute('aria-controls', 'answer');
el('reply').oninput = () => {
  save({ reply: el('reply').value, revealed: false });
  renderLessonAnswer();
};
el('reveal').onclick = () => {
  save({ revealed: !progress[active.id]?.revealed && Boolean(el('reply').value.trim()) });
  renderLessonAnswer();
};
el('note').oninput = () => save({ note:el('note').value });
el('complete').onclick = () => { save({ done:!progress[active.id]?.done }); render(); };
el('next').onclick = () => { const list = visibleDays(); choose(list[list.indexOf(active) + 1]); };
el('resume').onclick = () => choose(nextLesson(visibleDays(), progress));
el('track').onchange = () => choose(nextLesson(visibleDays(), progress), false);
window.addEventListener('hashchange', () => {
  if (location.hash === '#lesson') return;
  el('track').value = '';
  choose(findHash() || nextLesson(days, progress));
});
function refreshProgress() {
  try {
    progress = normalizeProgress(JSON.parse(localStorage.getItem(storageKey)));
    render();
  } catch {
    el('save').textContent = 'Không đọc được thay đổi từ thẻ khác.';
  }
}
window.addEventListener('storage', event => {
  if (event.key === storageKey || event.key === null) refreshProgress();
});
window.addEventListener('pageshow', event => { if (event.persisted) refreshProgress(); });
render();
el('lesson').inert = false;
el('lesson').setAttribute('aria-busy', 'false');
