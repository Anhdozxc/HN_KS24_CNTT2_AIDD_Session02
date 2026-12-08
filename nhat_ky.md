# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `b2b0488` | Auto (Antigravity) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm filterByStatus trong src/filters.js; 3 test phần A và 4 test cũ qua; node -e kiểm tra ' Done ' -> T3, null/số/undefined trả mảng mới 6 việc, done='false'/1/thiếu trường vào 'active', mảng gốc không đổi (EDGE_A_OK) |
| 2 | B | `f7597a4` | Auto (Antigravity) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm formatLocalDate, isValidDateString và thân countOverdueByAssignee trong src/report.js; 2 test phần B, phần A và test cũ qua; node -e với TZ=Asia/Tokyo (-540) và TZ=America/Los_Angeles (480) ở 00:30, now lỗi/null/chuỗi ném 'Thời điểm không hợp lệ', due sai định dạng/2026-02-30/hôm nay bỏ qua, assignee trim và mặc định 'Chưa giao', dữ liệu gốc nguyên vẹn |
| 3 | C | `d1cafa0` | Auto (Antigravity) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ sửa thân hàm renameTask trong src/tasks.js; 3 test phần C, phần A, B và test cũ qua; node -e kiểm tra trim tiêu đề, tối đa 60 ký tự sau trim, thứ tự ném lỗi với null/undefined/số/rỗng/61 ký tự/mã T9, mảng gốc và phần tử gốc không đổi (EDGE_C_OK) |
| - | D | `3579f3f` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Hoàn thành renderTabs trong src/tabs.js dùng filterByStatus (CommonJS require/module.exports); 14/14 test qua; node -e kiểm tra 'ACTIVE', '  Done  ', null/undefined/số/chuỗi lạ và mảng gốc không đổi (EDGE_D_OK) |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

PHẦN A (src/filters.js): filterByStatus(tasks, status): 'all' mọi việc, 'active' việc chưa xong, 'done' việc đã xong. status trim hai đầu, không phân biệt hoa thường; giá trị khác (không truyền, null, số...) thì lấy mọi việc, không báo lỗi. Luôn trả mảng mới, giữ thứ tự.

### Lượt 2

PHẦN B (src/report.js): countOverdueByAssignee(tasks, now) trả object {tên: số việc quá hạn}, chỉ gồm người có >= 1 việc quá hạn, không ai thì {}. Quá hạn = chưa xong VÀ có due (YYYY-MM-DD) trước ngày của now theo giờ máy (getFullYear/getMonth/getDate, tự ghép chuỗi YYYY-MM-DD rồi so sánh chuỗi; không dùng new Date(due) vì lệch múi giờ). Due đúng hôm nay chưa quá hạn. Due trống (null, '', thiếu trường) hoặc sai định dạng không tính. Tên người trim; trống/null/thiếu/không phải chuỗi thì ghi 'Chưa giao'. now không phải Date hợp lệ (null, chuỗi, Invalid Date...) thì throw new Error('Thời điểm không hợp lệ'). Không đổi dữ liệu vào.

### Lượt 3

PHẦN C (src/tasks.js): renameTask(list, id, newTitle) trả danh sách mới, việc có mã id mang tiêu đề đã trim; trường khác và việc khác giữ nguyên (không đổi list gốc, tạo object mới cho việc được đổi). Kiểm tra theo thứ tự, throw new Error đúng thông báo: newTitle không phải chuỗi hoặc rỗng sau trim -> 'Tiêu đề phải là chuỗi khác rỗng'; dài hơn 60 ký tự sau trim -> 'Tiêu đề tối đa 60 ký tự'; không có việc mã id -> `Không có việc ${id}`.
