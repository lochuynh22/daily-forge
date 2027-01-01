import test from 'node:test';
import assert from 'node:assert/strict';
import { restoreTimer, elapsedTime, pauseTimer, timerText } from './practice-timer.js';
import { submitAnswer, rateAnswer, normalizeQuiz } from './quiz-engine.js';

test('paused and resumed clocks accumulate active time only', () => {
  const running = {goal:120, elapsed:5000, since:10000};
  const paused = pauseTimer(running, 13000);
  assert.deepEqual(paused, {goal:120, elapsed:8000, since:null});
  assert.equal(elapsedTime(paused, 99999), 8000);
  assert.equal(elapsedTime({...paused,since:14000}, 17000), 11000);
  assert.equal(elapsedTime(running, 9000), 5000);
  assert.equal(timerText(125234), '02:05');
});

test('exceeding the timer never unlocks an empty answer, submitting freezes the clock', () => {
  const cards = [{id:'clock'}];
  const round = {ids:['clock'],index:0,draft:' ',submitted:false,timer:{goal:120,elapsed:0,since:100}};
  let state = normalizeQuiz({round}, cards);
  assert.equal(submitAnswer(state, 301100), state);
  state.round.draft = 'Hoàn thành câu trả lời';
  state = submitAnswer(state, 301100);
  assert.deepEqual(state.round.timer, {goal:120,elapsed:301000,since:null});
  const rated = rateAnswer(state, 'known', 1000);
  assert.deepEqual(rated.records.clock.timer, state.round.timer);
  assert.deepEqual(normalizeQuiz(rated, cards), rated);
});

test('invalid clock data is discarded without discarding quiz content', () => {
  for (const timer of [{goal:0,elapsed:0,since:null}, {goal:120,elapsed:-1,since:5}, {goal:120,elapsed:0,since:'yesterday'}]) {
    assert.equal(restoreTimer(timer), null);
    const state = normalizeQuiz({round:{ids:['j1'],index:0,draft:'Bản nháp',submitted:false,timer}}, [{id:'j1'}]);
    assert.equal(state.round.draft, 'Bản nháp');
    assert.equal(state.round.timer, undefined);
  }
});
