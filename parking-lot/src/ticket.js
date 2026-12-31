// Một dòng vé để in: mã, biển số, loại xe, giờ vào → giờ ra, phí.
const { money } = require('./money');
const { calculateFee } = require('./fee');

function formatTicketLine(t) {
  const type = t.type === 'motorbike' ? 'xe máy' : 'xe đạp';
  const times = t.time_out ? `${t.time_in} → ${t.time_out}  ${money(calculateFee(t.type, t.time_in, t.time_out))}` : `${t.time_in} → (đang gửi)`;
  return `${t.code}  ${t.plate}  ${type}  ${times}`;
}

module.exports = { formatTicketLine };
