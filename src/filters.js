function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
/**
 * Phần A. Lọc danh sách việc theo trạng thái.
 * @param {Array} tasks danh sách việc
 * @param {string} status 'all', 'active' hoặc 'done'
 * @returns {Array} danh sách việc sau khi lọc
 */
function filterByStatus(tasks, status) {
  const list = Array.isArray(tasks) ? tasks : [];
  // Chuẩn hóa status: bỏ khoảng trắng hai đầu và không phân biệt hoa thường; giá trị lạ coi như 'all'
  const key = typeof status === 'string' ? status.trim().toLowerCase() : 'all';

  if (key === 'done') {
    // Theo quy ước chung: chỉ done === true mới tính là đã xong
    return list.filter(t => t && t.done === true);
  }
  if (key === 'active') {
    // Mọi giá trị khác true (false, 'false', 1, thiếu trường) đều là chưa xong
    return list.filter(t => !t || t.done !== true);
  }
  // Luôn trả mảng mới để giữ nguyên mảng gốc
  return [...list];
}
module.exports = { todayLocal, overdue, filterByStatus };
