const assert = require('node:assert/strict');
const test = require('node:test');
const { updateQuantity } = require('./solution.cjs');

const product = Object.freeze({ name: 'Кружка' });
const first = Object.freeze({ id: 'a', quantity: 1, product });
const second = Object.freeze({ id: 'b', quantity: 2, product });
const items = Object.freeze([first, second]);
const cart = Object.freeze({ items, currency: 'RUB' });
const state = Object.freeze({ cart, customer: { id: 'user' } });

test('обновляет строку и сохраняет ссылки остальных ветвей', () => {
  const next = updateQuantity(state, 'a', 3);
  assert.notEqual(next, state);
  assert.notEqual(next.cart, cart);
  assert.notEqual(next.cart.items, items);
  assert.equal(next.cart.items[0].quantity, 3);
  assert.equal(next.cart.items[0].product, product);
  assert.equal(next.cart.items[1], second);
  assert.equal(next.customer, state.customer);
  assert.equal(first.quantity, 1);
});

test('сохраняет снимок при отсутствии изменения', () => {
  assert.equal(updateQuantity(state, 'a', 1), state);
  assert.equal(updateQuantity(state, 'x', 3), state);
});
