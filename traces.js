import {traceCases} from './trace-cases.js';
import {traceTopics} from './trace-topics.js';

const el = id => document.getElementById(id);
const storageKey = 'daily-forge-traces-v1';
const caseKey = ([topic,a,b]) => [topic,a,b].join('/');
const choices = new Map(traceCases.map(row => [caseKey(row),row]));
let solved = new Set();
let current;

function restore() {
  try {
    solved = new Set((JSON.parse(localStorage.getItem(storageKey)) || []).filter(id => choices.has(id)));
  } catch { /* Keep the in-memory progress if storage is unavailable. */ }
}
function refreshProgress() {
  el('score').textContent = solved.size + ' / ' + choices.size;
  el('meter').value = solved.size;
  el('shuffle').disabled = !traceCases.some(row => row[0] === current[0] && !solved.has(caseKey(row)));
}
function show(row, focus = true) {
  current = row;
  const [id,a,b] = row;
  const topic = traceTopics[id];
  const group = traceCases.filter(item => item[0] === id);
  el('topic').value = id;
  el('variant').replaceChildren(...group.map(item => new Option('a = ' + item[1] + ' · b = ' + item[2],caseKey(item))));
  el('variant').value = caseKey(row);
  el('position').textContent = 'JAVA 21 · CA ' + (group.indexOf(row)+1) + ' / ' + group.length;
  el('title').textContent = topic.title;
  el('code').textContent = 'int a = ' + a + ';\nint b = ' + b + ';\nSystem.out.println(' + topic.expression + ');';
  el('guess').value = '';
  el('feedback').textContent = '';
  el('next').disabled = row === traceCases.at(-1);
  history.replaceState(null,'','#' + caseKey(row));
  refreshProgress();
  if (focus) el('trace').focus();
}
restore();
for (const [id,topic] of Object.entries(traceTopics)) el('topic').add(new Option(topic.title,id));
el('topic').onchange = () => {
  const group = traceCases.filter(row => row[0] === el('topic').value);
  show(group.find(row => !solved.has(caseKey(row))) || group[0],false);
};
el('variant').onchange = () => show(choices.get(el('variant').value),false);
el('shuffle').onclick = () => {
  const group = traceCases.filter(row => row[0] === current[0] && !solved.has(caseKey(row)));
  const others = group.filter(row => row !== current);
  const pool = others.length ? others : group;
  if (pool.length) show(pool[Math.floor(Math.random()*pool.length)]);
};
el('next').onclick = () => show(traceCases[traceCases.indexOf(current)+1]);
el('grade').onsubmit = event => {
  event.preventDefault();
  const guess = el('guess').value.trim();
  if (!/^[+-]?\d+$/.test(guess)) {
    el('feedback').textContent = 'Nhập một số nguyên thập phân, ví dụ -3.';
    return;
  }
  const [topic,,,answer] = current;
  const correct = Number(guess) === answer;
  let feedback = (correct ? 'Đúng. ' : 'Kết quả là ' + answer + '. ') + traceTopics[topic].rule;
  if (correct) {
    restore();
    solved.add(caseKey(current));
    try { localStorage.setItem(storageKey,JSON.stringify([...solved])); }
    catch { feedback += ' Trình duyệt chỉ giữ tiến độ trong trang này.'; }
    refreshProgress();
  }
  el('feedback').textContent = feedback;
};
window.addEventListener('storage', event => {
  if (event.key === storageKey || event.key === null) { restore(); refreshProgress(); }
});
show(choices.get(location.hash.slice(1)) || traceCases.find(row => !solved.has(caseKey(row))) || traceCases[0],false);
