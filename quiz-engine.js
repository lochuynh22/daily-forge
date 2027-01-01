import { restoreTimer, pauseTimer, elapsedTime } from './practice-timer.js';

function isRating(value) {
  return value === 'again' || value === 'known';
}

function restoreFollowup(source) {
  if (typeof source?.draft !== 'string' || !source.draft.trim()) return undefined;
  return { draft: source.draft, submitted: source.submitted === true };
}

function validCriteria(indices, count) {
  return Array.isArray(indices) && indices.every(i => Number.isInteger(i) && i >= 0 && i < count) &&
    new Set(indices).size === indices.length;
}

function shuffle(ids, random) {
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

const intervals = [1, 3, 7, 14, 30];

// Count local calendar days so a daylight-saving transition never shifts a due date.
export function calendarDay(date = new Date()) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}

// Alternate the two topics over the 24-day cycle using the same question on a given local date.
export function questionOfTheDay(cards, day = calendarDay()) {
  const tracks = ['java', 'micro'].map(track => cards.filter(card => card.track === track));
  const cycle = [];
  for (let i = 0; i < Math.max(...tracks.map(group => group.length)); i++) {
    for (const group of tracks) if (group[i]) cycle.push(group[i]);
  }
  return cycle.length ? cycle[((day % cycle.length) + cycle.length) % cycle.length] : null;
}

export function eligibleCards(cards, records, {track = 'all', mode = 'mix', level = 'all', today = calendarDay()} = {}) {
  return cards.filter(card => {
    if (track !== 'all' && card.track !== track || level !== 'all' && card.level !== level) return false;
    const record = records[card.id];
    if (mode === 'review') return record?.rating === 'again';
    if (mode === 'due') return record?.dueDay <= today;
    return true;
  });
}

export function createRound(cards, records = {}, options = {}, random = Math.random) {
  const { size = 5 } = options;
  const ids = new Set(eligibleCards(cards, records, options).map(card => card.id));
  const unseen = [];
  const again = [];
  const known = [];
  for (const id of ids) {
    const rating = records[id]?.rating;
    if (rating === 'again') again.push(id);
    else if (rating === 'known') known.push(id);
    else unseen.push(id);
  }
  const groups = [unseen, again, known];
  const limit = Number.isSafeInteger(size) && size >= 0 ? size : 5;
  return groups.flatMap(group => shuffle(group, random)).slice(0, limit);
}

export function normalizeQuiz(raw, cards) {
  const cardById = new Map(cards.map(card => [card.id, card]));
  const validIds = new Set(cardById.keys());
  const records = {};
  for (const id of validIds) {
    const entry = raw?.records?.[id];
    if (entry && isRating(entry.rating)) {
      records[id] = {
        rating: entry.rating,
        attempts: Number.isSafeInteger(entry.attempts) && entry.attempts > 0 ? entry.attempts : 1,
        answer: typeof entry.answer === 'string' ? entry.answer : ''
      };
      if (Number.isSafeInteger(entry.dueDay) && entry.dueDay >= 0 && entry.dueDay < 3000000) {
        records[id].dueDay = entry.dueDay;
        records[id].interval = intervals.includes(entry.interval) ? entry.interval : 1;
      }
      const followup = restoreFollowup(entry.followup);
      if (followup) records[id].followup = followup;
      if (validCriteria(entry.matched, cardById.get(id).criteria?.length || 0)) records[id].matched = [...entry.matched];
      const timer = restoreTimer(entry.timer);
      if (timer && timer.since === null) records[id].timer = timer;
    }
  }

  const round = raw?.round;
  // Reject a damaged queue as a unit so a draft cannot be attached to another question.
  if (!Array.isArray(round?.ids) || !round.ids.length || round.ids.length > validIds.size ||
      !round.ids.every(id => validIds.has(id)) || new Set(round.ids).size !== round.ids.length ||
      !Number.isSafeInteger(round.index) || round.index < 0 || round.index > round.ids.length ||
      !round.ids.slice(0, round.index).every(id => records[id])) {
    return { records, round: null };
  }
  const draft = round.index < round.ids.length && typeof round.draft === 'string' ? round.draft : '';
  const submitted = round.submitted === true && draft.trim().length > 0;
  const followup = submitted && restoreFollowup(round.followup);
  const matched = submitted && validCriteria(round.matched, cardById.get(round.ids[round.index])?.criteria?.length || 0);
  const timer = round.index < round.ids.length && restoreTimer(round.timer);
  return {
    records,
    round: {
      ids: [...round.ids], index: round.index, draft,
      submitted, ...(followup ? { followup } : {}), ...(matched ? {matched:[...round.matched]} : {}),
      ...(timer ? {timer: submitted ? pauseTimer(timer) : timer} : {})
    }
  };
}

export function submitAnswer(state, now = Date.now()) {
  const { round } = state;
  if (!round || round.index >= round.ids.length || round.submitted || !round.draft.trim()) return state;
  const submitted = { ...round, submitted: true };
  if (round.timer) submitted.timer = pauseTimer(round.timer, now);
  return { ...state, round: submitted };
}

export function rateAnswer(state, rating, today = calendarDay()) {
  const { round, records } = state;
  if (!round?.submitted || !round.draft.trim() || round.index >= round.ids.length || !isRating(rating)) return state;
  const id = round.ids[round.index];
  const attempts = Math.min(Number.MAX_SAFE_INTEGER, (records[id]?.attempts ?? 0) + 1);
  const last = records[id];
  let interval = 1;
  if (rating === 'known' && last?.rating === 'known' && intervals.includes(last.interval)) {
    // Practising twice on the same day should not lengthen the interval.
    interval = today < last.dueDay ? last.interval : intervals[Math.min(intervals.indexOf(last.interval) + 1, intervals.length - 1)];
  }
  const dueDay = rating === 'known' && last?.rating === 'known' && today < last.dueDay ? last.dueDay : today + interval;
  const record = { rating, attempts, answer: round.draft.trim(), interval, dueDay };
  const followup = restoreFollowup(round.followup);
  if (followup) record.followup = followup;
  if (Array.isArray(round.matched)) record.matched = [...round.matched];
  if (round.timer) record.timer = {...round.timer, elapsed:elapsedTime(round.timer), since:null};
  return {
    records: { ...records, [id]: record },
    round: { ids: round.ids, index: round.index + 1, draft: '', submitted: false }
  };
}
