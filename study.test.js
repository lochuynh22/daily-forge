import test from 'node:test';
import assert from 'node:assert/strict';
import { days, tracks } from './plan.js';
import { normalizeProgress, nextLesson } from './progress.js';

test('42 unique sessions cover each track in order and include an interview answer', () => {
  assert.equal(new Set(days.map(d => d.id)).size, 42);
  assert.deepEqual(days.map(d => d.number), Array.from({length:42}, (_, i) => i + 1));
  for (const track of Object.keys(tracks)) {
    const lessons = days.filter(d => d.track === track);
    assert.equal(lessons.length, 14);
    for (const day of lessons) {
      for (const key of ['title', 'lesson', 'exercise', 'question', 'answer']) assert.ok(day[key].trim());
      if (track === 'algo') assert.equal(new URL(day.link).hostname, 'leetcode.com');
    }
  }
});

test('notes and completion survive serialization while invalid entries are ignored', () => {
  const data = { 'java-1':{ done:true, note:'Ôn transaction' }, 'web-2':{ done:'yes', note:4 }, unknown:{} };
  assert.deepEqual(normalizeProgress(JSON.parse(JSON.stringify(data))), {
    'java-1':data['java-1'], 'web-2':{ done:false, note:'' }
  });
  assert.deepEqual(normalizeProgress(null), {});
});

test('resume chooses the first unfinished session within the selected track', () => {
  const java = days.filter(d => d.track === 'java');
  assert.equal(nextLesson(java, { 'java-1':{done:true} }).id, 'java-2');
  assert.equal(nextLesson(java, Object.fromEntries(java.map(d => [d.id,{done:true}]))), java[0]);
});
