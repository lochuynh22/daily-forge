import { createBackup, parseBackup, backupCounts } from './backup.js';
import { cards } from './cards.js';
import { storageKey } from './progress.js';

const keys = [storageKey, 'daily-forge-quiz-v1', 'daily-forge-drills-v1', 'daily-forge-traces-v1'];
const el = id => document.getElementById(id);
const rawValues = () => keys.map(key => localStorage.getItem(key));
const write = (key, value) => value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value);
const status = text => { el('data-status').textContent = text; };
let preview;
let undo;
let selection = 0;

function snapshot() {
  const [progress, quiz, solved, traces] = rawValues().map(value => JSON.parse(value));
  return createBackup(progress, quiz, cards, solved || [], traces || []);
}

function showCounts(id, data) {
  const counts = backupCounts(data);
  const labels = { lessons:'Buổi đã hoàn thành', notes:'Ghi chú bài học', assessed:'Câu đã tự đánh giá', draft:'Phiên đang luyện' };
  if (data.solved) {
    labels.solved = 'Bài nhanh đã làm đúng';
    counts.solved = data.solved.length;
  }
  if (data.traces) {
    labels.traces = 'Ca Java đã làm đúng';
    counts.traces = data.traces.length;
  }
  el(id).replaceChildren(...Object.entries(labels).flatMap(([key, label]) => {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = key === 'draft' ? (counts.draft ? 'Có' : 'Chưa có') : counts[key];
    return [dt, dd];
  }));
}

function refresh() {
  try {
    showCounts('current-counts', snapshot());
  } catch {
    status('Không đọc được dữ liệu trên máy này.');
  }
}
function replace(values) {
  const old = rawValues();
  let changed = 0;
  try {
    for (; changed < keys.length; changed++) write(keys[changed], values[changed]);
  } catch {
    for (let i = changed - 1; i >= 0; i--) write(keys[i], old[i]);
    throw new Error('Trình duyệt không thể lưu bản sao. Kiểm tra dung lượng và quyền lưu trữ.');
  }
  return old;
}
function clearPreview() {
  selection++;
  preview = null;
  el('preview').hidden = true;
  el('backup-file').value = '';
}
el('download').onclick = () => {
  try {
    const blob = new Blob([JSON.stringify(snapshot(), null, 2)], {type:'application/json'});
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'daily-forge-backup.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    status('Không thể tạo bản sao từ dữ liệu hiện tại.');
  }
};
el('backup-file').onchange = async event => {
  const token = ++selection;
  const [file] = event.target.files;
  preview = null;
  el('preview').hidden = true;
  if (!file) return;
  try {
    if (file.size > 64 * 1024 * 1024) throw new Error('Tệp quá lớn.');
    const data = parseBackup(await file.text(), cards);
    if (token !== selection) return;
    preview = data;
    showCounts('preview-counts', data);
    el('file-name').textContent = file.name;
    el('preview').hidden = false;
    el('preview-heading').focus();
    status('Đã đọc tệp. Hãy kiểm tra trước khi khôi phục.');
  } catch (error) {
    if (token === selection) status(error.message);
  }
};
el('cancel-preview').onclick = () => {
  clearPreview();
  status('Đã hủy nhập bản sao.');
  el('backup-file').focus();
};
el('restore').onclick = () => {
  if (!preview) return;
  try {
    const after = [JSON.stringify(preview.progress), JSON.stringify(preview.quiz),
      preview.solved ? JSON.stringify(preview.solved) : localStorage.getItem(keys[2]),
      preview.traces ? JSON.stringify(preview.traces) : localStorage.getItem(keys[3])];
    undo = { before:replace(after), after };
    clearPreview();
    el('undo').hidden = false;
    refresh();
    status('Đã khôi phục tiến độ. Bạn có thể hoàn tác trước khi rời trang.');
    el('data-status').focus();
  } catch (error) {
    status(error.message);
  }
};
el('undo').onclick = () => {
  if (!undo) return;
  try {
    if (rawValues().some((value, i) => value !== undo.after[i])) throw new Error('Dữ liệu đã thay đổi sau khi nhập. Hãy tải bản sao hiện tại trước khi khôi phục lại.');
    replace(undo.before);
    undo = null;
    el('undo').hidden = true;
    refresh();
    status('Đã hoàn tác và khôi phục dữ liệu trước khi nhập.');
    el('data-status').focus();
  } catch (error) {
    status(error.message);
  }
};
window.addEventListener('storage', refresh);
refresh();
el('download').disabled = false;
el('backup-file').disabled = false;
