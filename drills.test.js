import test from 'node:test';
import assert from 'node:assert/strict';
import { drills } from './drill-bank.js';
import { topics, isCorrect } from './drill-topics.js';
import { createBackup, parseBackup } from './backup.js';

// Recompute each answer from the values learners see, independently of the written solution.
const numbers = text => [...text.matchAll(/-?\d+/g)].map(match => Number(match[0]));
const sum = values => values.reduce((a,b) => a+b, 0);
const solvers = {
  stock([initial,...orders]) { return orders.reduce((left,n) => left >= n ? left - n : left, initial); },
  pool([capacity], text) {
    let used = 0, failed = 0;
    for (const op of text.match(/[+−]/g)) {
      if (op === '−') used--;
      else if (used < capacity) used++;
      else failed++;
    }
    return failed;
  },
  batch([n,b]) { return Math.ceil(n/b); },
  page([n,size,page]) { return Math.max(0, Math.min(size,n-(page-1)*size)); },
  deadline([budget,...costs]) { return Math.max(0,budget-sum(costs)); },
  retry([limit], text) {
    const stream = text.match(/\b(T|V|OK)\b/g).slice(0,limit);
    const stop = stream.findIndex(result => result !== 'T');
    return stop < 0 ? stream.length : stop+1;
  },
  cache([ttl,...reads]) {
    let expiry = -Infinity, misses = 0;
    for (const at of reads) if (at >= expiry) { misses++; expiry = at+ttl; }
    return misses;
  },
  dedup(_, text) {
    const ledger = new Map();
    for (const [,id,value] of text.matchAll(/([A-Z]):(-?\d+)/g)) {
      if (!ledger.has(id)) ledger.set(id, Number(value));
    }
    return sum([...ledger.values()]);
  },
  version([version,...writes]) {
    const start = version;
    for (const expected of writes) if (expected === version) version++;
    return version-start;
  },
  window([width,limit,...requests]) {
    const counts = new Map();
    for (const at of requests) {
      const index = Math.floor(at/width);
      counts.set(index,(counts.get(index)||0)+1);
    }
    return sum([...counts.values()].map(n => Math.max(0,n-limit)));
  },
  quorum([needed,...acks]) { return acks.filter(n => n >= needed).length; },
  latency([start,...rest]) { const end = rest.pop(); return start+Math.max(...rest)+end; }
};

test('every case has a stable link and the correct result for its published inputs', () => {
  assert.equal(new Set(drills.map(d => d.id)).size,96);
  assert.equal(Object.keys(topics).length,12);
  for (const topic of Object.keys(topics)) assert.equal(drills.filter(d => d.topic === topic).length,8);
  for (const item of drills) {
    assert.equal(solvers[item.topic](numbers(item.input),item.input),item.answer,item.id);
    assert.ok(item.why.trim() && item.title.trim());
  }
});

test('integer grading accepts zero and negative answers and rejects non-integers', () => {
  for (const value of ['', ' ', '0.5', '0x0', '1e2']) assert.equal(isCorrect(value,0),false);
  assert.ok(isCorrect(' 0 ',0));
  assert.ok(isCorrect('-5',-5));
});

test('backup round-trip retains solved cases and rejects invalid IDs', () => {
  const snapshot = createBackup({},null,[],['stock-1','dedup-8','stock-1']);
  assert.deepEqual(parseBackup(JSON.stringify(snapshot),[]).solved,['stock-1','dedup-8']);
  assert.throws(() => parseBackup(JSON.stringify({...snapshot,solved:['unknown']}),[]));
});
