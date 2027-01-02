import { drills } from './drill-bank.js';
import { topics, isCorrect } from './drill-topics.js';

const key = 'daily-forge-drills-v1';
const el = id => document.getElementById(id);
let solved = new Set();
function loadSolved() {
  try { solved = new Set(JSON.parse(localStorage.getItem(key)) || []); } catch { /* Keep this page's progress. */ }
}
loadSolved();
const firstPending = () => drills.find(item => !solved.has(item.id)) || drills[0];
let current = drills.find(item => '#' + item.id === location.hash) || firstPending();
for (const [id, topic] of Object.entries(topics)) el('topic').add(new Option(topic.name, id));

function renderProgress() {
  const count = drills.filter(item => solved.has(item.id)).length;
  el('meter').value = count;
  el('score').textContent = count + ' / ' + drills.length;
  el('resume').disabled = count === drills.length;
  const group = drills.filter(item => item.topic === current.topic);
  el('numbers').replaceChildren(...group.map((item, index) => {
    const button = document.createElement('button');
    button.textContent = String(index + 1) + (solved.has(item.id) ? '✓' : '');
    button.setAttribute('aria-label', (index + 1) + '. ' + item.title + (solved.has(item.id) ? ', đã làm đúng' : ''));
    if (item === current) button.setAttribute('aria-current', 'step');
    button.onclick = () => choose(item);
    return button;
  }));
}

function choose(item, focus = true) {
  current = item;
  history.replaceState(null, '', '#' + item.id);
  el('topic').value = item.topic;
  el('location').textContent = topics[item.topic].name + ' / Bài ' + item.id.split('-').at(-1);
  el('title').textContent = item.title;
  el('rule').textContent = topics[item.topic].rule;
  el('input').textContent = item.input;
  el('guess').value = '';
  el('result').textContent = '';
  el('next').disabled = item === drills.at(-1);
  renderProgress();
  if (focus) el('problem').focus();
}

el('topic').onchange = event => {
  const group = drills.filter(item => item.topic === event.target.value);
  choose(group.find(item => !solved.has(item.id)) || group[0], false);
};
el('grade').onsubmit = event => {
  event.preventDefault();
  const value = el('guess').value.trim();
  if (!/^-?\d+$/.test(value)) {
    el('result').textContent = 'Hãy nhập số nguyên, ví dụ 0 hoặc −5 (gõ -5).';
    return;
  }
  const correct = isCorrect(value, current.answer);
  let message = (correct ? 'Đúng. ' : 'Kết quả đúng là ' + current.answer + '. ') + current.why;
  if (correct) {
    loadSolved();
    solved.add(current.id);
    try { localStorage.setItem(key, JSON.stringify([...solved])); }
    catch { message += ' Trình duyệt chỉ giữ tiến độ trong trang đang mở.'; }
    renderProgress();
  }
  el('result').textContent = message;
};
el('next').onclick = () => choose(drills[drills.indexOf(current) + 1]);
el('resume').onclick = () => choose(firstPending());
window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) { loadSolved(); renderProgress(); }
});
choose(current, false);
