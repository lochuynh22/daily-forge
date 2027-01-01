import test from 'node:test';
import assert from 'node:assert/strict';
import { createBackup, parseBackup, backupCounts } from './backup.js';

const cards = [{ id: 'topic-one' }, { id: 'topic-two' }];
const progress = {
  'java-1': { done: true, note: 'Đọc lại ví dụ' },
  'java-2': { done: false, note: '  ', reply: 'Dùng outbox', revealed: true }
};
const quiz = {
  records: {
    'topic-one': { rating: 'again', attempts: 2, answer: 'Bổ sung timeout', dueDay: 21000, interval: 1 }
  },
  round: { ids: ['topic-one', 'topic-two'], index: 1, draft: 'Giữ dữ liệu nháp', submitted: false }
};

test('backup round-trip preserves legacy lesson notes, replies, review dates and a live draft', () => {
  const snapshot = createBackup(progress, quiz, cards);
  assert.deepEqual(parseBackup(JSON.stringify(snapshot), cards), { progress, quiz });
  assert.deepEqual(backupCounts(snapshot), { lessons: 1, notes: 1, assessed: 1, draft: true });
});

test('empty profiles round-trip and completed sessions do not count as pending', () => {
  const snapshot = createBackup(undefined, undefined, cards);
  assert.deepEqual(parseBackup(JSON.stringify(snapshot), cards), { progress: {}, quiz: { records: {}, round: null } });
  assert.deepEqual(backupCounts(snapshot), { lessons: 0, notes: 0, assessed: 0, draft: false });
  const finished = { ids: ['topic-one'], index: 1, draft: '', submitted: false };
  assert.equal(backupCounts(createBackup({}, { ...quiz, round: finished }, cards)).draft, false);
});

test('invalid JSON, another application, unsupported versions and oversized inputs are rejected', () => {
  const snapshot = createBackup(progress, quiz, cards);
  for (const text of ['', 'null', '[]', JSON.stringify({ ...snapshot, app: 'other' }),
    JSON.stringify({ ...snapshot, version: 2 }), ' '.repeat(16 * 1024 * 1024 + 1)]) {
    assert.throws(() => parseBackup(text, cards));
  }
});

test('reject damaged contents instead of silently discarding records or reassigning drafts', () => {
  const snapshot = createBackup(progress, quiz, cards);
  const corruptions = [
    { progress: [] }, { progress: { 'java-1': { done: 'yes', note: '' } } },
    { progress: { 'unknown-1': { done: true, note: '' } } },
    { quiz: {} }, { quiz: { ...quiz, records: { 'topic-one': { ...quiz.records['topic-one'], attempts: 0 } } } },
    { quiz: { ...quiz, round: { ...quiz.round, ids: ['topic-one', 'removed'] } } },
    { quiz: { ...quiz, round: { ...quiz.round, draft: ' ', submitted: true } } }
  ];
  for (const change of corruptions) {
    assert.throws(() => parseBackup(JSON.stringify({ ...snapshot, ...change }), cards));
  }
});

test('older quiz records without scheduling and JSON properties in a different order are accepted', () => {
  const oldQuiz = { round: null, records: { 'topic-one': { answer: 'Giữ thứ tự', attempts: 1, rating: 'known' } } };
  const snapshot = { ...createBackup({}, null, cards), quiz: oldQuiz };
  assert.deepEqual(parseBackup(JSON.stringify(snapshot), cards).quiz, oldQuiz);
});
