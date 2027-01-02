import test from 'node:test';
import assert from 'node:assert/strict';
import {traceCases} from './trace-cases.js';
import {traceTopics} from './trace-topics.js';
import {createBackup,parseBackup} from './backup.js';

test('875 distinct Java inputs span 25 expressions, each with seven signed operands and five right operands', () => {
  const ids = new Set();
  for (const [topic,a,b,result] of traceCases) {
    const key = [topic,a,b].join('/');
    assert.ok(!ids.has(key));
    ids.add(key);
    assert.ok(Object.hasOwn(traceTopics,topic));
    assert.ok(Number.isInteger(result) && result >= -2147483648 && result <= 2147483647);
  }
  assert.equal(ids.size,875);
  for (const topic of Object.keys(traceTopics)) {
    const rows = traceCases.filter(row => row[0] === topic);
    assert.equal(rows.length,35);
    assert.equal(new Set(rows.map(row => row[1])).size,7);
    assert.equal(new Set(rows.map(row => row[2])).size,5);
    assert.ok(rows.some(row => row[1] < 0) && rows.some(row => row[1] > 0));
  }
});

test('Java progress round-trips with validation while older backups omit the new key', () => {
  const id = traceCases[0].slice(0,3).join('/');
  const snapshot = createBackup({}, null, [], [], [id,id,'unknown']);
  assert.deepEqual(parseBackup(JSON.stringify(snapshot),[]).traces,[id]);
  assert.throws(() => parseBackup(JSON.stringify({...snapshot,traces:['unknown']}),[]));
  assert.equal(parseBackup(JSON.stringify(createBackup({},null,[],[])),[]).traces,undefined);
});
