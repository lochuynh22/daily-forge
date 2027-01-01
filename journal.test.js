import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewWeek, searchRecords } from './journal.js';
import { cards } from './cards.js';

test('review calendar includes overdue cards today and counts each due day once', () => {
  const records = {a:{dueDay:80},b:{dueDay:100},c:{dueDay:101},d:{dueDay:106},e:{dueDay:107},f:{}};
  assert.deepEqual(reviewWeek(records, 100), [2,1,0,0,0,0,1]);
});

test('journal searches answered cards and Vietnamese drafts without accents', () => {
  const records = {[cards[0].id]:{answer:'Đối chiếu mức độ tải.', dueDay:102},
    [cards[1].id]:{answer:'Đo tải',dueDay:100,followup:{draft:'Phương án đối soát.'}}};
  assert.deepEqual(searchRecords(cards,records,'dOI soAt').map(c=>c.id), [cards[1].id]);
  assert.deepEqual(searchRecords(cards,records,'tai').map(c=>c.id), [cards[1].id,cards[0].id]);
  assert.deepEqual(searchRecords(cards,{},''), []);
});
