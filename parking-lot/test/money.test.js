const test = require('node:test');
const assert = require('node:assert');
const { money } = require('../src/money');

test('money nhóm ba chữ số bằng dấu chấm', () => {
  assert.strictEqual(money(3000), '3.000 đ');
  assert.strictEqual(money(15000), '15.000 đ');
});

test('money số nhỏ hơn 1.000', () => {
  assert.strictEqual(money(500), '500 đ');
});
