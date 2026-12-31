const test = require('node:test');
const assert = require('node:assert');
const { openDb, listTickets } = require('../src/db');
const { formatTicketLine } = require('../src/ticket');

test('sổ vé thật có 6 vé, xếp theo mã', () => {
  assert.deepStrictEqual(listTickets(openDb()).map((t) => t.code), ['V001', 'V002', 'V003', 'V004', 'V005', 'V006']);
});

test('formatTicketLine in vé đang gửi không có phí', () => {
  const t = { code: 'V002', plate: '30F2-678.90', type: 'motorbike', time_in: '08:15', time_out: null };
  assert.strictEqual(formatTicketLine(t), 'V002  30F2-678.90  xe máy  08:15 → (đang gửi)');
});
