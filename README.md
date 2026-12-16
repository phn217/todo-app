# Việc cần làm — Todo app (Vite + React)

Ứng dụng quản lý công việc chạy hoàn toàn trên trình duyệt, lưu dữ liệu trong `localStorage` (khóa `todos`).
Bài thực hành CI/CD với GitHub Actions, Vercel và Firebase.

## Chức năng

| Mã | Chức năng | Quy tắc |
|---|---|---|
| F1 | Thêm công việc | Ô "Tên công việc", nút "Thêm". Tên sau khi bỏ khoảng trắng dài 1–100 ký tự; sai thì báo lỗi, không thêm |
| F2 | Đánh dấu hoàn thành | Checkbox gắn nhãn bằng chính tên việc |
| F3 | Xóa công việc | Mỗi việc có nút "Xóa" |
| F4 | Lọc | "Tất cả", "Chưa xong", "Đã xong" |
| F5 | Đếm việc còn lại | Dòng "Còn N việc" |
| F6 | Lưu trữ | Tải lại trang vẫn còn danh sách |

## Chạy trên máy

```bash
npm install
npx playwright install chromium   # lần đầu, để chạy E2E
npm run dev                       # http://localhost:5173
```

## Kiểm thử

| Lệnh | Mức | File |
|---|---|---|
| `npm test` | Unit + giao diện (Vitest, jsdom) | `src/lib/*.test.js`, `src/*.test.jsx` |
| `npm run test:e2e` | E2E (Playwright, tự build và bật bản preview ở cổng 4173) | `e2e/*.spec.js` |

Logic danh sách nằm ở `src/lib/todo.js` dưới dạng hàm thuần, phần đọc / ghi `localStorage` ở `src/lib/storage.js`.

## CI/CD

- `.github/workflows/ci.yml`: mỗi pull request và mỗi lần `main` thay đổi chạy job `unit-and-build` (unit test + build), rồi job `e2e`.
- Nhánh `main` chỉ nhận code qua pull request có hai status check trên xanh.
- Vercel deploy `main` thành bản production, mỗi pull request có một bản preview.

Báo cáo: [`docs/BAO_CAO.md`](docs/BAO_CAO.md).
