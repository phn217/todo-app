// Unit test cho các hàm thuần trong todo.js
import { describe, it, expect } from 'vitest'
import {
  clearDone,
  countRemaining,
  createTask,
  filterTasks,
  removeTask,
  toggleTask,
  validateTitle,
} from './todo'

const sample = () => [
  { id: '1', title: 'Mua sữa', done: false },
  { id: '2', title: 'Nộp báo cáo', done: true },
  { id: '3', title: 'Gọi điện', done: false },
]

describe('createTask — giá trị biên của tên (1–100 ký tự sau khi bỏ khoảng trắng)', () => {
  it('từ chối tên rỗng (0 ký tự)', () => {
    expect(() => createTask('')).toThrow('không được để trống')
  })

  it('từ chối tên chỉ có khoảng trắng', () => {
    expect(() => createTask('   ')).toThrow()
  })

  it('chấp nhận tên 1 ký tự', () => {
    expect(createTask('a').title).toBe('a')
  })

  it('chấp nhận tên đúng 100 ký tự', () => {
    expect(createTask('a'.repeat(100)).title).toHaveLength(100)
  })

  it('từ chối tên 101 ký tự', () => {
    expect(() => createTask('a'.repeat(101))).toThrow('tối đa 100 ký tự')
  })

  it('bỏ khoảng trắng hai đầu trước khi đếm: "  " + 100 ký tự + "  " vẫn hợp lệ', () => {
    expect(createTask(`  ${'a'.repeat(100)}  `).title).toBe('a'.repeat(100))
  })

  it('việc mới chưa hoàn thành và mỗi việc có id riêng', () => {
    const a = createTask('Mua sữa')
    const b = createTask('Mua sữa')
    expect(a.done).toBe(false)
    expect(a.id).not.toBe(b.id)
  })
})

describe('validateTitle — mã lý do dùng cho Analytics', () => {
  it.each([
    ['', 'empty'],
    ['   ', 'empty'],
    ['a'.repeat(101), 'too_long'],
  ])('%j → reason %s', (input, reason) => {
    expect(validateTitle(input)).toEqual({ ok: false, reason })
  })
})

describe('toggleTask', () => {
  it('đảo trạng thái đúng việc được chọn, việc khác giữ nguyên', () => {
    const result = toggleTask(sample(), '1')
    expect(result.find((t) => t.id === '1').done).toBe(true)
    expect(result.find((t) => t.id === '2').done).toBe(true)
  })

  it('không sửa mảng gốc (hàm thuần)', () => {
    const tasks = sample()
    toggleTask(tasks, '1')
    expect(tasks[0].done).toBe(false)
  })
})

describe('removeTask', () => {
  it('bỏ đúng việc có id cho trước', () => {
    const result = removeTask(sample(), '2')
    expect(result.map((t) => t.id)).toEqual(['1', '3'])
  })

  it('id không tồn tại thì danh sách giữ nguyên', () => {
    expect(removeTask(sample(), 'khong-co')).toHaveLength(3)
  })
})

describe('filterTasks', () => {
  it.each([
    ['all', ['1', '2', '3']],
    ['active', ['1', '3']],
    ['done', ['2']],
  ])('bộ lọc %s', (filter, ids) => {
    expect(filterTasks(sample(), filter).map((t) => t.id)).toEqual(ids)
  })
})

describe('countRemaining', () => {
  it('đếm số việc chưa xong', () => {
    expect(countRemaining(sample())).toBe(2)
  })

  it('danh sách rỗng thì còn 0 việc', () => {
    expect(countRemaining([])).toBe(0)
  })
})

describe('clearDone', () => {
  it('bỏ mọi việc đã xong, giữ thứ tự các việc chưa xong', () => {
    expect(clearDone(sample()).map((t) => t.id)).toEqual(['1', '3'])
  })

  it('không có việc đã xong thì danh sách giữ nguyên', () => {
    const tasks = sample().filter((t) => !t.done)
    expect(clearDone(tasks)).toEqual(tasks)
  })
})
