// Dòng lệnh của bãi gửi xe: node src/app.js <lệnh> ...
const { calculateFee } = require('./fee');
const { money } = require('./money');

const TIME_FORMAT = /^\d{2}:\d{2}$/;

function main(args) {
  const [command, ...rest] = args;
  if (command === 'tickets') {
    const { openDb, listTickets } = require('./db');
    const { formatTicketLine } = require('./ticket');
    const tickets = listTickets(openDb());
    console.log(`Vé trong sổ: ${tickets.length}`);
    for (const t of tickets) console.log(formatTicketLine(t));
    return 0;
  }
  if (command === 'fee') {
    const [type, timeIn, timeOut] = rest;
    if (!['motorbike', 'bicycle'].includes(type) || !TIME_FORMAT.test(timeIn || '') || !TIME_FORMAT.test(timeOut || '')) {
      console.error('Cách dùng: node src/app.js fee <motorbike|bicycle> <giờ vào HH:MM> <giờ ra HH:MM>');
      return 1;
    }
    console.log(`Phí: ${money(calculateFee(type, timeIn, timeOut))}`);
    return 0;
  }
  console.error(`Lệnh không có: ${command === undefined ? '(trống)' : command}. Các lệnh: tickets, fee`);
  return 1;
}

process.exitCode = main(process.argv.slice(2));
