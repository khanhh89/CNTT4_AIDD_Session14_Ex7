// Tiền để in: "3.000 đ" (nhóm ba chữ số bằng dấu chấm).
function money(amount) {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;
}

module.exports = { money };
