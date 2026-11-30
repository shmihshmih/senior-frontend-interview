const assert = require('node:assert/strict');
const test = require('node:test');
const { longestUniqueWindow } = require('./solution.cjs');

test('учитывает повтор внутри окна и различает типы значений', () => {
  assert.equal(longestUniqueWindow(['a', 'b', 'b', 'c', 'd']), 3);
  assert.equal(longestUniqueWindow([1, '1', 1]), 2);
});

test('обрабатывает пустой массив и одинаковые значения', () => {
  assert.equal(longestUniqueWindow([]), 0);
  assert.equal(longestUniqueWindow([5, 5, 5]), 1);
});
