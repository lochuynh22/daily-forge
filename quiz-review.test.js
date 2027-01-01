import assert from 'node:assert/strict';
import test from 'node:test';
import { cards } from './cards.js';
import { calendarDay, createRound, eligibleCards, normalizeQuiz, questionOfTheDay, rateAnswer } from './quiz-engine.js';
import { buildNotebook } from './notebook.js';
import { normalizeProgress } from './progress.js';
import { days } from './plan.js';

test('interview bank is balanced by topic and difficulty, with three concrete criteria per scenario', () => {
  assert.equal(new Set(cards.map(card => card.id)).size, 24);
  for (const track of ['java', 'micro']) {
    for (const level of ['Nền tảng', 'Chuyên sâu']) {
      assert.equal(eligibleCards(cards, {}, {track, level}).length, 6);
    }
  }
  for (const card of cards) {
    assert.ok(card.prompt.trim() && card.answer.trim());
    assert.ok(card.followup.trim() && card.followupAnswer.trim());
    assert.equal(new URL(card.reading.url).protocol, 'https:');
    assert.ok(card.reading.title.trim());
    if (card.lessonId) assert.ok(days.some(day => day.id === card.lessonId));
    assert.equal(new Set(card.criteria).size, 3);
  }
});

test('review uses local calendar days across month and year boundaries', () => {
  const before = calendarDay(new Date(2026, 11, 31, 23, 59));
  const after = calendarDay(new Date(2027, 0, 1, 0, 1));
  assert.equal(after - before, 1);
});

test('daily warm-up alternates topics and covers all cards once per cycle', () => {
  const cycle = Array.from({length:24}, (_, i) => questionOfTheDay(cards, 100+i));
  assert.equal(new Set(cycle.map(card => card.id)).size, 24);
  assert.ok(cycle.slice(1).every((card, i) => card.track !== cycle[i].track));
  assert.equal(questionOfTheDay(cards, 100), questionOfTheDay(cards, 124));
  assert.equal(questionOfTheDay([], 100), null);
});

test('correct recall increases the interval only on or after the due date, a miss resets it', () => {
  const card = cards[0];
  const round = {ids:[card.id], index:0, draft:'Tôi sẽ đối chiếu kết quả.', submitted:true};
  let records = {};
  function rate(rating, day) {
    records = rateAnswer({round, records}, rating, day).records;
    return records[card.id].dueDay;
  }
  assert.equal(rate('known', 10), 11);
  assert.equal(rate('known', 10), 11);
  assert.deepEqual(createRound(cards, records, {mode:'due', today:10}), []);
  assert.deepEqual(createRound(cards, records, {mode:'due', today:11}), [card.id]);
  assert.equal(rate('known', 11), 14);
  assert.equal(rate('known', 14), 21);
  assert.equal(rate('again', 15), 16);
  assert.deepEqual(normalizeQuiz({records}, cards).records, records);
});

test('notebook lists only assessed cards, quotes multiline user content and prioritizes review', () => {
  const [a,b,c] = cards;
  const md = buildNotebook(cards, {
    [a.id]:{rating:'known',answer:'Dòng 1\nDòng 2',attempts:2},
    [b.id]:{rating:'again',answer:'Cần ôn',attempts:1}
  });
  assert.ok(md.indexOf(b.title) < md.indexOf(a.title));
  assert.ok(!md.includes(c.prompt));
  assert.ok(md.includes('> Dòng 1\n> Dòng 2'));
});

test('blank or damaged lesson drafts cannot restore a revealed model answer', () => {
  const restored = normalizeProgress({
    'java-1':{reply:' ',revealed:true}, 'java-2':{reply:'Cách của tôi',revealed:true}, 'java-3':{note:'Ghi chú cũ'}
  });
  assert.ok(!restored['java-1'].revealed);
  assert.ok(restored['java-2'].revealed);
  assert.equal(restored['java-3'].note, 'Ghi chú cũ');
});
