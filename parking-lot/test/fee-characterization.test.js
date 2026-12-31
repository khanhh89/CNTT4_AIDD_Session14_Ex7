const test = require('node:test');
const assert = require('node:assert');
const { calculateFee } = require('../src/fee');

test('motorbike 07:30 -> 11:30 (đúng 4 giờ đầu)', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '11:30'), 3000);
});

test('motorbike 07:30 -> 12:10 (quá 4 giờ, làm tròn lên 1 giờ thêm)', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '12:10'), 4000);
});

test('motorbike 18:00 -> 22:00 (lấy xe đúng 22:00, cộng phụ phí đêm)', () => {
  assert.strictEqual(calculateFee('motorbike', '18:00', '22:00'), 8000);
});

test('motorbike 06:00 -> 23:00 (chạm mức tối đa một lượt)', () => {
  assert.strictEqual(calculateFee('motorbike', '06:00', '23:00'), 15000);
});

test('bicycle 07:00 -> 13:00 (6 giờ ban ngày)', () => {
  assert.strictEqual(calculateFee('bicycle', '07:00', '13:00'), 3000);
});

test('bicycle 21:00 -> 23:30 (lấy xe sau 22:00, cộng phụ phí đêm)', () => {
  assert.strictEqual(calculateFee('bicycle', '21:00', '23:30'), 5000);
});

test('chỗ lạ: motorbike gửi qua đêm 20:00 -> 07:00 (giờ ra sớm hơn giờ vào, code cũ tính 3000 khác bảng giá)', () => {
  assert.strictEqual(calculateFee('motorbike', '20:00', '07:00'), 3000);
});
