const assert = require('node:assert/strict');
const test = require('node:test');
const { uniqueProducts } = require('./solution.cjs');

test('сохраняет первые ссылки и порядок', () => {
  const first = { id: 'b', price: 10 };
  const second = { id: 'a', price: 20 };
  const repeat = { id: 'b', price: 30 };
  const input = Object.freeze([first, second, repeat]);

  const result = uniqueProducts(input);
  assert.deepEqual(result, [first, second]);
  assert.equal(result[0], first);
  assert.equal(result[1], second);
});

test('обрабатывает пустой массив', () => {
  assert.deepEqual(uniqueProducts([]), []);
});
