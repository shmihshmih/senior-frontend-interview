const assert = require('node:assert/strict');
const test = require('node:test');
const { mergeIntervals } = require('./solution.cjs');

test('объединяет вложенность и общую границу', () => {
  const input = Object.freeze([[6, 8], [1, 3], [3, 5], [2, 4]].map(pair => Object.freeze(pair)));
  assert.deepEqual(mergeIntervals(input), [[1, 5], [6, 8]]);
});

test('обрабатывает пустой вход и отдельные точки', () => {
  assert.deepEqual(mergeIntervals([]), []);
  assert.deepEqual(mergeIntervals([[2, 2], [3, 3]]), [[2, 2], [3, 3]]);
});
