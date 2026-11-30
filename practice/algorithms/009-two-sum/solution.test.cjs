const assert = require('node:assert/strict');
const test = require('node:test');
const { twoSum } = require('./solution.cjs');

test('использует разные индексы для равных чисел', () => {
  assert.deepEqual(twoSum(Object.freeze([3, 3]), 6), [0, 1]);
});

test('возвращает null без подходящей пары', () => {
  assert.equal(twoSum([1, 2, 3], 8), null);
  assert.equal(twoSum([], 0), null);
});
