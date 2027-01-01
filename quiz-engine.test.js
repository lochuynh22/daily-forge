import test from 'node:test';
import assert from 'node:assert/strict';
import { createRound, normalizeQuiz, submitAnswer, rateAnswer } from './quiz-engine.js';

const cards = [
  { id: 'j1', track: 'java' }, { id: 'j2', track: 'java' }, { id: 'j3', track: 'java' },
  { id: 'm1', track: 'micro' }, { id: 'm2', track: 'micro' }
];
const records = {
  j1: { rating: 'known', attempts: 1, answer: 'Đã học' },
  j3: { rating: 'again', attempts: 2, answer: 'Cần ôn' },
  m2: { rating: 'again', attempts: 1, answer: 'Thử lại' }
};
const round = { ids: ['j3', 'j1'], index: 0, draft: '  Dùng transaction  ', submitted: false };

test('mixed rounds reorder within priority groups, apply track filters and cap the queue', () => {
  assert.deepEqual(createRound([...cards, cards[1]], records, { size: 4 }, () => 0), ['m1', 'j2', 'm2', 'j3']);
  assert.deepEqual(createRound(cards, records, { track: 'java' }), ['j2', 'j3', 'j1']);
  assert.deepEqual(createRound(cards, records, { size: 0 }), []);
});

test('review only includes difficult cards from the chosen track', () => {
  assert.deepEqual(createRound(cards, records, { track: 'micro', mode: 'review' }), ['m2']);
  assert.deepEqual(createRound(cards, {}, { mode: 'review' }), []);
});

test('restoring a draft, submitted answer or finished round preserves the correct phase', () => {
  for (const phase of [round, { ...round, submitted: true }, { ...round, index: 2, draft: '' }]) {
    const state = { records, round: phase };
    assert.deepEqual(normalizeQuiz(JSON.parse(JSON.stringify(state)), cards), state);
  }
  const finished = normalizeQuiz({ records, round: { ...round, index: 2, submitted: true } }, cards);
  assert.equal(finished.round.submitted, false);
  assert.equal(finished.round.draft, '');
});

test('rejects malformed queues without losing valid records', () => {
  const corrupted = [
    null, {}, { ...round, ids: [] }, { ...round, ids: ['j3', 'j3'] },
    { ...round, ids: ['j3', 'removed'] }, { ...round, index: -1 },
    { ...round, index: '0' }, { ...round, index: 3 }
  ];
  for (const invalid of corrupted) {
    assert.deepEqual(normalizeQuiz({ records, round: invalid }, cards), { records, round: null });
  }
  assert.deepEqual(normalizeQuiz(null, cards), { records: {}, round: null });
  assert.deepEqual(normalizeQuiz({
    records: { j1: { rating: 'known', attempts: -3, answer: 42 }, j2: { rating: 'typo' }, removed: records.j3 }
  }, cards).records, { j1: { rating: 'known', attempts: 1, answer: '' } });
});

test('blank answers stay locked on submit and restoration; ratings require a submitted draft', () => {
  const blank = { records, round: { ...round, draft: ' \n\t ' } };
  assert.equal(submitAnswer(blank), blank);
  assert.equal(normalizeQuiz({ records, round: { ...blank.round, submitted: true } }, cards).round.submitted, false);
  assert.equal(rateAnswer(blank, 'again'), blank);
  const submitted = submitAnswer({ records, round });
  assert.equal(rateAnswer(submitted, 'typo'), submitted);
});

test('rating records the submitted answer once and starts the next question with a blank draft', () => {
  const submitted = submitAnswer({ records, round });
  assert.equal(round.submitted, false);
  assert.equal(submitAnswer(submitted), submitted);
  const updated = rateAnswer(submitted, 'known', 100);
  assert.deepEqual(updated.records.j3, { rating: 'known', attempts: 3, answer: 'Dùng transaction', interval: 1, dueDay: 101 });
  assert.equal(records.j3.rating, 'again');
  assert.deepEqual(updated.round, { ids: round.ids, index: 1, draft: '', submitted: false });
  assert.equal(rateAnswer(updated, 'again'), updated);
  assert.deepEqual(createRound(cards, updated.records, { mode: 'review' }), ['m2']);
});
