// Test giao diện (integration): render App, thao tác như người dùng, kiểm tra kết quả trên màn hình
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, beforeEach } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())

async function addTask(user, title) {
  await user.type(screen.getByLabelText('Tên công việc'), title)
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
}

it('thêm việc mới và cập nhật bộ đếm', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Mua sữa')
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  expect(screen.getByLabelText('Tên công việc')).toHaveValue('')
})

it('tên chỉ có khoảng trắng: hiện lỗi và không thêm việc', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, '   ')
  expect(screen.getByRole('alert')).toHaveTextContent('Tên công việc không được để trống.')
  expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('tên 101 ký tự: hiện lỗi; sửa lại cho đúng thì lỗi biến mất', async () => {
  const user = userEvent.setup()
  render(<App />)
  const input = screen.getByLabelText('Tên công việc')
  await user.click(input)
  await user.paste('a'.repeat(101))
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
  expect(screen.getByRole('alert')).toHaveTextContent('Tên công việc tối đa 100 ký tự.')
  expect(input).toHaveAttribute('aria-invalid', 'true')

  await user.clear(input)
  await addTask(user, 'Việc hợp lệ')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(screen.getByText('Việc hợp lệ')).toBeInTheDocument()
})

it('đánh dấu hoàn thành rồi lọc Chưa xong / Đã xong', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Mua sữa')
  await addTask(user, 'Nộp báo cáo')
  await user.click(screen.getByRole('checkbox', { name: 'Nộp báo cáo' }))
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.queryByText('Nộp báo cáo')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Đã xong' }))
  expect(screen.getByText('Nộp báo cáo')).toBeInTheDocument()
  expect(screen.queryByText('Mua sữa')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Tất cả' }))
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
})

it('xóa một việc, việc còn lại vẫn giữ nguyên', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Mua sữa')
  await addTask(user, 'Gọi điện')
  const row = screen.getByText('Mua sữa').closest('li')
  await user.click(within(row).getByRole('button', { name: 'Xóa' }))
  expect(screen.queryByText('Mua sữa')).not.toBeInTheDocument()
  expect(screen.getByText('Gọi điện')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('danh sách được lưu vào localStorage và hiện lại khi mở trang lần sau', async () => {
  const user = userEvent.setup()
  const first = render(<App />)
  await addTask(user, 'Mua sữa')
  first.unmount()

  render(<App />)
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('todos'))).toHaveLength(1)
})

it('hiện tiêu đề trang "Việc cần làm hôm nay"', () => {
  render(<App />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Việc cần làm hôm nay')
})

it('đếm ký tự ngay khi gõ (không tính khoảng trắng hai đầu) và báo khi vượt 100', async () => {
  const user = userEvent.setup()
  render(<App />)
  expect(screen.getByText('0/100 ký tự')).toBeInTheDocument()
  await user.type(screen.getByLabelText('Tên công việc'), '  Mua sữa  ')
  expect(screen.getByText('7/100 ký tự')).toBeInTheDocument()

  await user.clear(screen.getByLabelText('Tên công việc'))
  await user.click(screen.getByLabelText('Tên công việc'))
  await user.paste('a'.repeat(101))
  expect(screen.getByText('101/100 ký tự')).toHaveClass('over')
})

it('nút "Xóa việc đã xong" chỉ hiện khi có việc đã xong và chỉ xóa các việc đó', async () => {
  const user = userEvent.setup()
  render(<App />)
  await addTask(user, 'Mua sữa')
  await addTask(user, 'Nộp báo cáo')
  expect(screen.queryByRole('button', { name: 'Xóa việc đã xong' })).not.toBeInTheDocument()

  await user.click(screen.getByRole('checkbox', { name: 'Nộp báo cáo' }))
  await user.click(screen.getByRole('button', { name: 'Xóa việc đã xong' }))

  expect(screen.queryByText('Nộp báo cáo')).not.toBeInTheDocument()
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Xóa việc đã xong' })).not.toBeInTheDocument()
})
