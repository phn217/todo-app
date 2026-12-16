// Logic xử lý danh sách công việc: toàn hàm thuần (nhận dữ liệu, trả dữ liệu mới),
// không đụng tới giao diện hay localStorage, nên unit test được nhanh và chính xác.

export const MAX_TITLE_LENGTH = 100

export const FILTERS = ['all', 'active', 'done']

function newId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

/**
 * Kiểm tra tên công việc theo quy tắc F1: sau khi bỏ khoảng trắng hai đầu phải dài 1–100 ký tự.
 * Trả về { ok: true, title } hoặc { ok: false, reason: 'empty' | 'too_long' }.
 */
export function validateTitle(raw) {
  const title = String(raw ?? '').trim()
  if (title.length === 0) return { ok: false, reason: 'empty' }
  if (title.length > MAX_TITLE_LENGTH) return { ok: false, reason: 'too_long' }
  return { ok: true, title }
}

/** Tạo một công việc mới. Tên sai quy tắc thì ném lỗi (err.reason = 'empty' | 'too_long'). */
export function createTask(raw) {
  const result = validateTitle(raw)
  if (!result.ok) {
    const err = new Error(
      result.reason === 'empty'
        ? 'Tên công việc không được để trống.'
        : `Tên công việc tối đa ${MAX_TITLE_LENGTH} ký tự.`,
    )
    err.reason = result.reason
    throw err
  }
  return { id: newId(), title: result.title, done: false }
}

/** Đảo trạng thái hoàn thành của việc có id cho trước. */
export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

/** Bỏ việc có id cho trước khỏi danh sách. */
export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id)
}

/** Lọc theo 'all' (tất cả), 'active' (chưa xong), 'done' (đã xong). */
export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((t) => !t.done)
  if (filter === 'done') return tasks.filter((t) => t.done)
  return tasks
}

/** Số việc chưa xong. */
export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length
}

/** Bỏ mọi việc đã xong, giữ các việc chưa xong theo đúng thứ tự. */
export function clearDone(tasks) {
  return tasks.filter((t) => !t.done)
}
