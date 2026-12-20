import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartTotal } from '../src/checkout/total.js';

test('adds up a cart', () => {
  assert.equal(cartTotal([{ price: 2.5, qty: 2 }, { price: 1, qty: 1 }]), 6);
});
