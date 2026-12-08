const { filterByStatus } = require('./filters');

/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const list = Array.isArray(tasks) ? tasks : [];

  // Chuẩn hóa current giống phần A: bỏ khoảng trắng hai đầu, không phân biệt hoa thường; giá trị khác chọn 'all'
  let selected = 'all';
  if (typeof current === 'string') {
    const key = current.trim().toLowerCase();
    if (key === 'active' || key === 'done') {
      selected = key;
    }
  }

  const tabs = [
    { key: 'all', label: 'Tất cả' },
    { key: 'active', label: 'Đang làm' },
    { key: 'done', label: 'Đã xong' },
  ];

  return tabs
    .map(tab => {
      const text = `${tab.label} (${filterByStatus(list, tab.key).length})`;
      // Thẻ đang chọn đặt trong ngoặc vuông
      return tab.key === selected ? `[${text}]` : text;
    })
    .join(' · ');
}
module.exports = { renderTabs };
