const assert = require('node:assert/strict');
const test = require('node:test');
const { runWithLimit } = require('./solution.cjs');

test('сохраняет порядок результатов', async () => {
  let finishFirst;
  const first = new Promise(resolve => { finishFirst = resolve; });
  const result = runWithLimit([
    () => first,
    () => Promise.resolve('b'),
    () => { finishFirst('a'); return 'c'; },
  ], 2);

  assert.deepEqual(await result, ['a', 'b', 'c']);
});

test('обрабатывает пустой вход и невалидный лимит', async () => {
  await assert.rejects(runWithLimit([], 0), RangeError);
  assert.deepEqual(await runWithLimit([], 2), []);
});
