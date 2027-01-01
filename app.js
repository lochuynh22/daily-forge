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
  progress[active.id] = { ...progress[active.id], ...change };
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    storageMessage = 'Đã lưu trên trình duyệt này.';
  } catch {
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

function render() {
  const visible = visibleDays();
  const completed = days.filter(day => progress[day.id]?.done).length;
  el('count').textContent = completed + ' / ' + days.length;
  el('meter').value = completed;
  el('schedule').replaceChildren(...visible.map(day => {
    const button = document.createElement('button');
    const number = document.createElement('span');
    number.className = 'num';
    number.textContent = String(day.number).padStart(2, '0') + (progress[day.id]?.done ? ' ✓' : '');
    button.append(number, document.createTextNode(day.title));
    if (day === active) button.setAttribute('aria-current', 'step');
    button.onclick = () => choose(day);
    return button;
  }));
  el('day').textContent = 'TUẦN ' + Math.ceil(active.number / 7) + ' / BUỔI ' + active.number;
  el('category').textContent = tracks[active.track];
  for (const [id, key] of Object.entries({ title:'title', concept:'lesson', exercise:'exercise', question:'question', answer:'answer' })) {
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
  el('solution').open = false;
  el('note').value = progress[active.id]?.note || '';
  el('save').textContent = storageMessage;
  el('complete').textContent = progress[active.id]?.done ? '✓ Đã học · đánh dấu học lại' : 'Đánh dấu đã học';
  el('next').disabled = visible.at(-1) === active;
}
el('note').oninput = () => save({ note:el('note').value });
el('complete').onclick = () => { save({ done:!progress[active.id]?.done }); render(); };
el('next').onclick = () => { const list = visibleDays(); choose(list[list.indexOf(active) + 1]); };
el('resume').onclick = () => choose(nextLesson(visibleDays(), progress));
el('track').onchange = () => choose(nextLesson(visibleDays(), progress), false);
window.addEventListener('hashchange', () => {
  el('track').value = '';
  choose(findHash() || nextLesson(days, progress));
});
render();
