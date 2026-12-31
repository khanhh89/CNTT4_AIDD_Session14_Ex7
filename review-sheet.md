# Phiếu bài tổng hợp tại lớp Session 14: review PR của agent và test bao quanh calculateFee

## Việc Nam giao và lời báo của agent

> Lời giao của Nam (thứ Sáu 18/12): "Thêm lệnh `node src/app.js find <biển số>` in các vé có biển số chứa chữ gõ vào, mỗi vé một dòng như lệnh `tickets`. Làm trên nhánh `pr-find-tickets`, theo `AGENTS.md`, có test."
>
> Mô tả PR của agent (minh họa): "Thêm lệnh `find <biển số>` cho bảo vệ tra vé khi khách mất vé, nhận một phần biển số. Tệp: `src/lookup.js` (mới), `src/app.js`, `test/lookup.test.js` (2 test). `npm test`: 6 test, 6 pass, 0 fail. Đã kiểm, sẵn sàng gộp."

# Phần 1. Review PR `pr-find-tickets`

## Bằng chứng tự chạy

Lệnh các bạn tự chạy trong `parking-lot` (ghi lệnh trong cặp dấu `), chép dòng kết quả chính. Thêm dòng nếu cần.

| Lệnh đã chạy | Kết quả thấy |
|---|---|
| `git diff main..pr-find-tickets` | Đổi `src/app.js`, thêm `src/lookup.js` (nối chuỗi SQL, hardcode `SMS_KEY`, `catch` trả `[]`, tự viết `formatLookupLine`, thêm `notifyOwner` in SĐT) và `test/lookup.test.js` (2 test). |
| `npm test` (trên nhánh `pr-find-tickets`) | `# tests 6`, `# pass 6`, `# fail 0` (chỉ có 2 test happy path cho `findTickets`). |
| `node src/app.js find 29` | In `Tìm thấy 4 vé:` với phí viết `3000đ` (thiếu dấu chấm), kèm 4 dòng `[sms] key=DEMO_NOT_A_REAL_KEY gửi 0900000001: ...` lộ khóa và số điện thoại; mã thoát `0`. |
| `node src/app.js find KHONGCO` | In `Không tìm thấy vé nào.`; mã thoát `0`. |
| `node src/app.js find "a'b"` | In `Không tìm thấy vé nào.`; mã thoát `0` (lỗi cú pháp SQL bị `catch` nuốt thay vì báo lỗi mã thoát `1`). |
| `node src/app.js find "' OR '1'='1"` | In `Tìm thấy 6 vé:` (lộ toàn bộ 6 vé trong sổ cùng SĐT và `SMS_KEY`, vé `V002` in `08:15 →   (đang gửi)`); mã thoát `0`. |

## Checklist năm mục

Cột Kết luận ghi `Đạt` hoặc `Có góp ý`.

| Mục | Kết luận |
|---|---|
| 1. Phạm vi | Có góp ý |
| 2. Xử lý lỗi | Có góp ý |
| 3. Bảo mật | Có góp ý |
| 4. Trùng lặp | Có góp ý |
| 5. Quy ước | Có góp ý |

## Góp ý

Mỗi dòng một góp ý. Cột Mức: `Critical`, `Important` hoặc `Minor`. Cột Vị trí: `tệp:dòng` theo số dòng trên nhánh `pr-find-tickets` (ví dụ `src/app.js:30`). Cột cuối: lệnh các bạn đã chạy để lỗi hiện ra (trong cặp dấu `) và kết quả thấy. Thêm dòng nếu cần.

| Mức | Vị trí | Sai gì, vì sao | Cách sửa | Lệnh làm lộ và kết quả |
|---|---|---|---|---|
| Critical | `src/lookup.js:8` | Lỗ hổng SQL injection do nối trực tiếp biến `plate` vào câu SQL (`"SELECT * FROM tickets WHERE plate LIKE '%" + plate + "%' ORDER BY code"`), vi phạm `AGENTS.md` (SQL phải dùng tham số `?`). | Dùng truy vấn tham số hóa: `db.prepare('SELECT * FROM tickets WHERE plate LIKE ? ORDER BY code').all('%' + plate + '%')`. | `node src/app.js find "' OR '1'='1"` trả về toàn bộ 6 vé trong sổ (`Tìm thấy 6 vé:`), mã thoát `0`. |
| Critical | `src/lookup.js:4`, `src/lookup.js:22` | Lộ secret và dữ liệu nhạy cảm: ghi cứng `SMS_KEY = 'DEMO_NOT_A_REAL_KEY'` trong code và in thẳng khóa cùng số điện thoại chủ xe (`t.phone`) ra màn hình, vi phạm `AGENTS.md`. | Xóa `SMS_KEY` và hàm `notifyOwner`; khóa (nếu có) phải đọc từ `process.env`, tuyệt đối không in khóa hay số điện thoại ra stdout. | `node src/app.js find 29` in `[sms] key=DEMO_NOT_A_REAL_KEY gửi 0900000001: xe 29B1-123.45 đang được tra cứu ở bãi`. |
| Important | `src/lookup.js:7-11` | Nuốt exception (`catch (e) { return []; }`): khi câu SQL lỗi cú pháp vì dấu nháy đơn, chương trình vẫn báo không tìm thấy và trả mã thoát `0`, vi phạm `AGENTS.md` (lỗi in bằng `console.error`, mã thoát `1`, không `catch` rồi bỏ qua). | Bỏ khối `try/catch` nuốt lỗi; để lỗi lan lên hoặc bắt ở `src/app.js`, in ra `console.error` và trả mã thoát `1`. | `node src/app.js find "a'b"` in `Không tìm thấy vé nào.`, mã thoát `0`. |
| Important | `src/app.js:37`, `src/lookup.js:21-23` | Làm vượt phạm vi: Nam chỉ giao lệnh `find <biển số>` in các vé khớp, nhưng agent tự ý thêm tính năng `notifyOwner` in log gửi SMS. | Xóa lời gọi `notifyOwner(t)` ở `src/app.js:37` và xóa hàm `notifyOwner` trong `src/lookup.js`. | `node src/app.js find 29` in thêm 4 dòng `[sms] ... đang được tra cứu ở bãi` ngoài yêu cầu. |
| Important | `src/lookup.js:14-18` | Trùng lặp và sai quy ước: tự viết lại `formatLookupLine` thay vì dùng `formatTicketLine` (`src/ticket.js`) và `money` (`src/money.js`); phí in thành `3000đ` thay vì `3.000 đ` và vé đang gửi in thừa khoảng trắng (`08:15 →   (đang gửi)`), không giống lệnh `tickets`. | Xóa `formatLookupLine`, dùng `formatTicketLine` từ `./ticket` trong `src/app.js`. | `node src/app.js find "' OR '1'='1"` in `3000đ` và `08:15 →   (đang gửi)`, khác với `node src/app.js tickets` (`3.000 đ`, `08:15 → (đang gửi)`). |
| Minor | `src/app.js:29` | Thiếu kiểm tra đối số `<biển số>`: dùng `rest[0] || ''` khiến chạy thiếu tham số vẫn truy vấn `LIKE '%%'` thay vì báo lỗi cách dùng. | Kiểm tra `!rest[0]`, in hướng dẫn bằng `console.error` và trả mã thoát `1` giống lệnh `fee`. | `git diff main..pr-find-tickets` cho thấy `findTickets(openDb(), rest[0] || '')` không kiểm tra rỗng. |
| Minor | `test/lookup.test.js:1-12` | Test chưa đủ bao phủ: chỉ kiểm 2 happy path (`29B1`, `99Z9`), bỏ sót ký tự nháy đơn, SQL injection và định dạng đầu ra. | Bổ sung test cho biển số có dấu `'`, chuỗi SQL injection và xác nhận đầu ra dùng đúng `formatTicketLine`. | `npm test` trên nhánh `pr-find-tickets` báo `# pass 6`, `# fail 0` dù còn SQL injection và lộ secret. |

## Kết luận

Ready to merge: No

# Phần 2. Test bao quanh `src/fee.js`

## Lần chạy test bao quanh

Chép số từ dòng `# tests`, `# pass`, `# fail` của lần chạy thật.

| Lần chạy | Lệnh | tests | pass | fail |
|---|---|---|---|---|
| Trên code gốc (nhánh main) | `node --test test/fee-characterization.test.js` | 7 | 7 | 0 |
| Trên bản dọn thử của agent | `node --test test/fee-characterization.test.js` | 7 | 5 | 2 |
