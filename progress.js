export const storageKey = 'daily-forge-progress-v1';

export function normalizeProgress(raw) {
  const result = {};
  for (const [key, entry] of Object.entries(raw ?? {})) {
    if (!/^(algo|java|web)-([1-9]|1[0-4])$/.test(key) || !entry || typeof entry !== 'object') continue;
    result[key] = { done: entry.done === true, note: typeof entry.note === 'string' ? entry.note : '' };
    if (typeof entry.reply === 'string') result[key].reply = entry.reply;
    if (entry.revealed === true && result[key].reply?.trim()) result[key].revealed = true;
  }
  return result;
}

export function nextLesson(days, progress) {
  return days.find(day => !progress[day.id]?.done) || days[0];
}
