// Đọc / ghi danh sách công việc trong localStorage (khóa 'todos').

export const STORAGE_KEY = 'todos'

// Phần 1: viết theo cách đơn giản nhất, CHƯA xử lý lỗi.
// Phần mở rộng A dùng đúng chỗ này để tạo một lỗi thật (dữ liệu hỏng làm sập trang).
export function loadTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}
