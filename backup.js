import { normalizeProgress } from './progress.js';
import { normalizeQuiz } from './quiz-engine.js';

const application = 'daily-forge';
const version = 1;
const maxCharacters = 16 * 1024 * 1024;

export function createBackup(progress, quiz, cards) {
  return {
    app: application,
    version,
    progress: normalizeProgress(progress),
    quiz: normalizeQuiz(quiz, cards)
  };
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

// Verify against the normalized, bounded schema. Import must report data loss before replacement.
function matches(normalized, input) {
  if (normalized === input) return true;
  if (Array.isArray(normalized)) {
    return Array.isArray(input) && input.length === normalized.length &&
      normalized.every((value, i) => matches(value, input[i]));
  }
  if (!isObject(normalized) || !isObject(input)) return false;
  const keys = Object.keys(normalized);
  return keys.length === Object.keys(input).length &&
    keys.every(key => Object.hasOwn(input, key) && matches(normalized[key], input[key]));
}

export function parseBackup(text, cards) {
  if (typeof text !== 'string' || text.length > maxCharacters) {
    throw new Error('Tệp sao lưu vượt giới hạn hoặc không phải văn bản.');
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Tệp JSON không đọc được. Hãy chọn lại tệp sao lưu.');
  }
  if (!isObject(data) || data.app !== application) throw new Error('Hãy chọn tệp sao lưu của Daily Forge.');
  if (data.version !== version) throw new Error('Phiên bản sao lưu này chưa được hỗ trợ.');
  if (!isObject(data.progress) || !isObject(data.quiz)) throw new Error('Tệp sao lưu thiếu dữ liệu học tập.');
  const { progress, quiz } = createBackup(data.progress, data.quiz, cards);
  if (!matches(progress, data.progress) || !matches(quiz, data.quiz)) {
    throw new Error('Dữ liệu bài học hoặc phiên quiz trong tệp không hợp lệ.');
  }
  return { progress, quiz };
}

export function backupCounts({ progress, quiz }) {
  const entries = Object.values(progress);
  return {
    lessons: entries.filter(entry => entry.done).length,
    notes: entries.filter(entry => entry.note.trim()).length,
    assessed: Object.keys(quiz.records).length,
    draft: !!quiz.round && quiz.round.index < quiz.round.ids.length
  };
}
