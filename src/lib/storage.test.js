// Unit test cho phần đọc / ghi localStorage
import { describe, it, expect, beforeEach } from 'vitest'
import { loadTasks, saveTasks, STORAGE_KEY } from './storage'

beforeEach(() => localStorage.clear())

describe('loadTasks / saveTasks', () => {
  it('chưa có dữ liệu thì trả về danh sách rỗng', () => {
    expect(loadTasks()).toEqual([])
  })

  it('ghi rồi đọc lại được đúng danh sách, dưới khóa "todos"', () => {
    const tasks = [{ id: '1', title: 'Mua sữa', done: true }]
    saveTasks(tasks)
    expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(tasks))
    expect(loadTasks()).toEqual(tasks)
  })
})
