const assert = require('node:assert/strict');
const test = require('node:test');
const { collectOutcomes } = require('./solution.cjs');

test('собирает синхронный сбой и успех в исходном порядке', async () => {
  const reason = new Error('offline');
  const result = await collectOutcomes([
    () => { throw reason; },
    () => Promise.resolve(2),
  ]);
  assert.deepEqual(result, [
    { status: 'rejected', reason },
    { status: 'fulfilled', value: 2 },
  ]);
  assert.equal(result[0].reason, reason);
});

test('возвращает пустой список для пустого ввода', async () => {
  assert.deepEqual(await collectOutcomes([]), []);
});
