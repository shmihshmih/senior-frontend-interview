const assert = require('node:assert/strict');
const test = require('node:test');
const { lowerBound } = require('./solution.cjs');

test('находит первый дубликат и позицию между значениями', () => {
  assert.equal(lowerBound([1, 2, 2, 4], 2), 1);
  assert.equal(lowerBound([1, 2, 2, 4], 3), 3);
});

test('обрабатывает позиции на границах', () => {
  assert.equal(lowerBound([], 5), 0);
  assert.equal(lowerBound([1, 2], 0), 0);
  assert.equal(lowerBound([1, 2], 3), 2);
});
