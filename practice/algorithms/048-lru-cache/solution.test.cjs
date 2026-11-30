const assert = require('node:assert/strict');
const test = require('node:test');
const { LruCache } = require('./solution.cjs');

test('чтение влияет на вытеснение', () => {
  const cache = new LruCache(2);
  cache.set('a', undefined);
  cache.set('b', 2);
  assert.deepEqual(cache.get('a'), { found: true, value: undefined });
  cache.set('c', 3);
  assert.deepEqual(cache.get('b'), { found: false });
});

test('нулевая ёмкость и невалидное значение', () => {
  const cache = new LruCache(0);
  cache.set('a', 1);
  assert.deepEqual(cache.get('a'), { found: false });
  assert.throws(() => new LruCache(-1), RangeError);
});
