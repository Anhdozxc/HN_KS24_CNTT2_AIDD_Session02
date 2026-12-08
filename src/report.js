/**
 * Ghép ngày YYYY-MM-DD theo giờ máy từ đối tượng Date.
 * @param {Date} now thời điểm cần lấy ngày
 * @returns {string} chuỗi ngày dạng YYYY-MM-DD
 */
function formatLocalDate(now) {
  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Kiểm tra chuỗi hạn có đúng dạng YYYY-MM-DD và là ngày lịch hợp lệ không.
 * @param {*} str giá trị due cần kiểm tra
 * @returns {boolean} true nếu hợp lệ
 */
function isValidDateString(str) {
  if (typeof str !== 'string') return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1) return false;

  // Kiểm tra số ngày tối đa của tháng (kể cả năm nhuận) để loại ngày sai như 2026-02-30
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const maxDays = [31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  return day <= maxDays;
}

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const list = Array.isArray(tasks) ? tasks : [];
  // So sánh chuỗi YYYY-MM-DD theo giờ máy để tránh lệch múi giờ khi dùng new Date(due)
  const today = formatLocalDate(now);
  const counts = {};

  for (const task of list) {
    if (!task || typeof task !== 'object') continue;
    // Quy ước chung: chỉ done === true mới là đã xong
    if (task.done === true) continue;
    if (!isValidDateString(task.due)) continue;
    // Due đúng hôm nay (task.due === today) chưa quá hạn
    if (task.due >= today) continue;

    const assignee =
      typeof task.assignee === 'string' && task.assignee.trim() !== ''
        ? task.assignee.trim()
        : 'Chưa giao';

    counts[assignee] = (Object.prototype.hasOwnProperty.call(counts, assignee) ? counts[assignee] : 0) + 1;
  }

  return counts;
}
module.exports = { countOverdueByAssignee };
