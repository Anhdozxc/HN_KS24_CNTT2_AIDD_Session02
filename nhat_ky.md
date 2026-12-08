# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `b2b0488` | Auto (Antigravity) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm filterByStatus trong src/filters.js; 3 test phần A và 4 test cũ qua; node -e kiểm tra ' Done ' -> T3, null/số/undefined trả mảng mới 6 việc, done='false'/1/thiếu trường vào 'active', mảng gốc không đổi (EDGE_A_OK) |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

PHẦN A (src/filters.js): filterByStatus(tasks, status): 'all' mọi việc, 'active' việc chưa xong, 'done' việc đã xong. status trim hai đầu, không phân biệt hoa thường; giá trị khác (không truyền, null, số...) thì lấy mọi việc, không báo lỗi. Luôn trả mảng mới, giữ thứ tự.
