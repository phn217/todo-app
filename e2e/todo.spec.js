// E2E: chạy trên trình duyệt thật, với bản build giống hệt bản deploy
import { test, expect } from '@playwright/test'

async function addTask(page, title) {
  await page.getByLabel('Tên công việc').fill(title)
  await page.getByRole('button', { name: 'Thêm' }).click()
}

test('thêm rồi hoàn thành một việc', async ({ page }) => {
  await page.goto('/')
  await addTask(page, 'Nộp báo cáo')
  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
})

// exact: true vì Playwright so tên theo kiểu "chứa chuỗi": 'Đã xong' cũng khớp nút 'Xóa việc đã xong'.
test('thêm → hoàn thành → lọc', async ({ page }) => {
  await page.goto('/')
  await addTask(page, 'Mua sữa')
  await addTask(page, 'Nộp báo cáo')
  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()

  await page.getByRole('button', { name: 'Đã xong', exact: true }).click()
  await expect(page.getByRole('listitem')).toHaveCount(1)
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()

  await page.getByRole('button', { name: 'Chưa xong', exact: true }).click()
  await expect(page.getByRole('listitem')).toHaveCount(1)
  await expect(page.getByText('Mua sữa')).toBeVisible()
})

test('tải lại trang vẫn còn danh sách và trạng thái hoàn thành', async ({ page }) => {
  await page.goto('/')
  await addTask(page, 'Mua sữa')
  await addTask(page, 'Gọi điện')
  await page.getByRole('checkbox', { name: 'Gọi điện' }).check()

  await page.reload()

  await expect(page.getByRole('listitem')).toHaveCount(2)
  await expect(page.getByRole('checkbox', { name: 'Gọi điện' })).toBeChecked()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('tab trình duyệt hiện đúng tiêu đề trang', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Việc cần làm hôm nay')
})
