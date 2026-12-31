# parking-lot: bãi gửi xe của cô Ngọc

## Lệnh
- Chạy cả bộ test: `npm test` (phải qua hết trước khi báo xong)
- Xem sổ vé: `node src/app.js tickets`
- Tính phí một lượt: `node src/app.js fee <motorbike|bicycle> <giờ vào HH:MM> <giờ ra HH:MM>`

## Cấu trúc thư mục
- `src/app.js`: đọc đối số dòng lệnh, gọi hàm, in kết quả, đặt mã thoát
- `src/db.js`: `openDb` (nạp `data/tickets.json` vào SQLite trong bộ nhớ), `listTickets`, `findTicketByCode`
- `src/ticket.js`: `formatTicketLine` (một dòng vé để in)
- `src/fee.js`: `calculateFee` (code cũ, chưa có test)
- `src/money.js`: `money` (in `3.000 đ`)
- `data/tickets.json`: sổ vé thật; `docs/price-list.md`: bảng giá dán ở cổng bãi

## Quy ước code
- CommonJS (`require`, `module.exports`); test bằng `node:test` và `node:assert`
- Câu SQL luôn dùng tham số `?` (ví dụ `db.prepare('SELECT * FROM tickets WHERE code = ?').get(code)`); không nối chữ người gõ vào câu SQL
- Khóa, mật khẩu không ghi trong code, không in ra màn hình; đọc từ biến môi trường (`process.env`), tệp `.env` đã có trong `.gitignore`
- Lỗi thì in bằng `console.error`, mã thoát 1; không `catch` rồi bỏ qua
- Tiền in bằng `money`, một dòng vé in bằng `formatTicketLine`; không viết hàm mới làm lại việc này
- Số điện thoại chủ xe chỉ nằm trong sổ, không in ra màn hình

## Không được làm
- Không sửa `data/`, `docs/price-list.md`
- Không cài thêm gói npm
- Không sửa, không xóa, không bỏ qua test đã commit
- Không sửa `src/fee.js` khi chưa có test bao quanh
- Agent làm trên nhánh riêng `pr-...`, không commit lên `main`; Nam đọc diff rồi mới gộp
