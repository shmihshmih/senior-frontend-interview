const assert = require('node:assert/strict');
const test = require('node:test');
const { runInOrder } = require('./solution.cjs');

test('returns results from synchronous and asynchronous tasks in input order', async () => {
  const tasks = Object.freeze([() => 2, () => Promise.resolve('done'), () => undefined]);
  const pendingResult = runInOrder(tasks);

  assert.ok(pendingResult instanceof Promise);
  assert.deepEqual(await pendingResult, [2, 'done', undefined]);
});

test('waits for a pending task before calling the next task', async () => {
  const calls = [];
  let startFirst;
  let finishFirst;
  const firstStarted = new Promise((resolve) => {
    startFirst = resolve;
  });
  const firstResult = new Promise((resolve) => {
    finishFirst = resolve;
  });

  const pendingResult = runInOrder([
    () => {
      calls.push('first');
      startFirst();
      return firstResult;
    },
    () => {
      calls.push('second');
      return 'done';
    },
  ]);

  await Promise.race([
    firstStarted,
    pendingResult.then(() => assert.fail('The run finished before the first task started')),
  ]);
  await new Promise(setImmediate);
  assert.deepEqual(calls, ['first']);
  finishFirst('ready');

  assert.deepEqual(await pendingResult, ['ready', 'done']);
  assert.deepEqual(calls, ['first', 'second']);
});

test('returns an empty array for an empty input', async () => {
  assert.deepEqual(await runInOrder([]), []);
});

test('rejects with the original reason and skips later tasks', async () => {
  let laterCalls = 0;
  const reason = 'offline';
  const pendingResult = runInOrder([
    () => Promise.reject(reason),
    () => {
      laterCalls += 1;
    },
  ]);

  await assert.rejects(pendingResult, (error) => error === reason);
  assert.equal(laterCalls, 0);
});

test('converts a synchronous throw to a rejection with the same error', async () => {
  let laterCalls = 0;
  const reason = new Error('invalid data');
  const pendingResult = runInOrder([
    () => {
      throw reason;
    },
    () => {
      laterCalls += 1;
    },
  ]);

  await assert.rejects(pendingResult, (error) => error === reason);
  assert.equal(laterCalls, 0);
});
