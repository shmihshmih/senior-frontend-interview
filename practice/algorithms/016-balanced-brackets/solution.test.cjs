const assert = require('node:assert/strict');
const test = require('node:test');
const { hasBalancedBrackets } = require('./solution.cjs');

test('сопоставляет виды скобок и порядок вложения', () => {
  assert.equal(hasBalancedBrackets('{[]()}'), true);
  assert.equal(hasBalancedBrackets('([)]'), false);
});

test('обрабатывает пустую строку и неполные пары', () => {
  assert.equal(hasBalancedBrackets(''), true);
  assert.equal(hasBalancedBrackets('['), false);
  assert.equal(hasBalancedBrackets(']'), false);
});
