// Tính phí gửi xe. Viết từ 2023, chưa có test. Hỏi cô Ngọc trước khi sửa.
function calculateFee(l, v, r) {
  var a = v.split(':'), b = r.split(':');
  var t = (b[0] * 60 + +b[1]) - (a[0] * 60 + +a[1]);
  var p = 0;
  if (l == 'motorbike') {
    if (t <= 240) {
      p = 3000;
    } else {
      var x = Math.ceil((t - 240) / 60);
      p = 3000 + x * 1000;
    }
    if (+b[0] >= 22 || +b[0] < 6) {
      p = p + 5000;
    }
    if (p > 15000) p = 15000;
  } else if (l == 'bicycle') {
    if (t <= 240) {
      p = 2000;
    } else {
      var y = Math.ceil((t - 240) / 60);
      p = 2000 + y * 500;
    }
    if (+b[0] >= 22 || +b[0] < 6) {
      p = p + 3000;
    }
    if (p > 8000) p = 8000;
  } else {
    p = 3000;
  }
  return p;
}

module.exports = { calculateFee };
