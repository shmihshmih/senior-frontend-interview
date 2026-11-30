const assert = require('node:assert/strict');
const test = require('node:test');
const { shortestRoute } = require('./solution.cjs');

const graph = new Map([
  ['a', ['b', 'c']],
  ['b', ['a', 'c']],
  ['c', ['a', 'b']],
  ['d', []],
]);

test('выбирает кратчайший путь в графе с циклом', () => {
  assert.deepEqual(shortestRoute(graph, 'a', 'c'), ['a', 'c']);
  assert.deepEqual(shortestRoute(graph, 'a', 'a'), ['a']);
});

test('обрабатывает недостижимую и отсутствующую вершины', () => {
  assert.equal(shortestRoute(graph, 'a', 'd'), null);
  assert.equal(shortestRoute(graph, 'x', 'x'), null);
});
