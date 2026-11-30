const assert = require('node:assert/strict');
const test = require('node:test');
const { memoizeByIdentity } = require('./solution.cjs');

test('кеширует undefined по ссылке', () => {
  let calls = 0;
  const read = memoizeByIdentity(() => {
    calls += 1;
    return undefined;
  });
  const key = { id: 1 };

  assert.equal(read(key), undefined);
  assert.equal(read(key), undefined);
  assert.equal(read({ id: 1 }), undefined);
  assert.equal(calls, 2);
});

test('повторяет вычисление после исключения', () => {
  let calls = 0;
  const reason = new Error('failed');
  const read = memoizeByIdentity(() => {
    calls += 1;
    if (calls === 1) throw reason;
    return 'ok';
  });
  const key = {};

  assert.throws(() => read(key), error => error === reason);
  assert.equal(read(key), 'ok');
  assert.equal(calls, 2);
});
