import { algoDays } from './algo.js';
import { javaDays } from './java.js';
import { fullstackDays } from './fullstack.js';

const relatedProblems = [
  'best-time-to-buy-and-sell-stock', 'first-unique-character-in-a-string', 'two-sum-ii-input-array-is-sorted',
  'maximum-average-subarray-i', 'range-sum-query-immutable', 'search-insert-position',
  'valid-parentheses', 'daily-temperatures', 'non-overlapping-intervals', 'shortest-path-in-binary-matrix',
  'number-of-islands', 'course-schedule', 'house-robber', 'kth-largest-element-in-an-array'
];
export const tracks = { algo: 'Thuật toán', java: 'Java backend', web: 'Full-stack' };
const tracksByDay = { algo: algoDays, java: javaDays, web: fullstackDays };
export const days = algoDays.flatMap((_, i) => Object.entries(tracksByDay).map(([track, lessons], j) => ({
  ...lessons[i], id: track + '-' + (i + 1), track, number: 3 * i + j + 1,
  link: track === 'algo' ? 'https://leetcode.com/problems/' + relatedProblems[i] + '/' : null
})));
