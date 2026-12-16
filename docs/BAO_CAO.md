# Báo cáo bài thực hành CI/CD với GitHub Actions, Vercel và giám sát ứng dụng

> Mọi chỗ ghi `(điền)` phải là số liệu, ảnh chụp và kết quả **của chính bạn**, lấy từ repo và website của bạn.
> Ảnh đặt trong `docs/images/`, chèn bằng `![mô tả](images/ten-anh.png)`.

## Thông tin

| Mục | Nội dung |
|---|---|
| Họ tên | (điền) |
| MSSV | (điền) |
| Repo GitHub | (điền: https://github.com/…/…) |
| Website production | (điền: https://….vercel.app) |

## Phần 1: website và test

Số lượng test (đếm ở commit đầu tiên lên `main`, trước các pull request):

| Mức | Thư mục | Số test | Nội dung chính |
|---|---|---|---|
| Unit | `src/lib/*.test.js` | 21 | `createTask` với giá trị biên 0, 1, 100, 101 ký tự và tên chỉ có khoảng trắng; `validateTitle`; `toggleTask`, `removeTask` (không sửa mảng gốc); `filterTasks` 3 bộ lọc; `countRemaining`; `loadTasks` / `saveTasks` |
| Giao diện (integration) | `src/*.test.jsx` | 6 | Thêm việc và bộ đếm; tên rỗng; tên 101 ký tự; hoàn thành + lọc; xóa; lưu và mở lại |
| E2E | `e2e/*.spec.js` | 3 | Thêm → hoàn thành; thêm → hoàn thành → lọc; tải lại trang vẫn còn dữ liệu |

Sau các pull request, số test tăng lên: (điền số cuối cùng, xem kết quả `npm test` và `npm run test:e2e` mới nhất).

Ảnh chạy `npm test`: (điền ảnh)

Ảnh chạy `npm run test:e2e`: (điền ảnh)

## Phần 2: GitHub Actions

Ảnh workflow xanh ở tab Actions (cả `unit-and-build` và `e2e`): (điền ảnh)

Ảnh pull request `thu-loi` bị CI báo đỏ, kèm dòng log chỉ ra test sai: (điền ảnh)

Dòng log chỉ ra test sai (chép lại): (điền)

## Phần 3: bảo vệ nhánh main và pull request

Ảnh cấu hình bảo vệ nhánh `main`: (điền ảnh)

Thông báo GitHub trả về khi push thẳng lên `main` (chép nguyên văn): (điền)

Ảnh pull request có test đỏ, nút merge bị khóa: (điền ảnh)

Danh sách pull request đã merge (ít nhất 3):

| # | Tiêu đề | Nhánh | Link |
|---|---|---|---|
| (điền) | | | |

## Phần 4: Vercel

| Mục | Giá trị |
|---|---|
| Link một bản preview (của pull request nào) | (điền) |
| Link production | (điền) |
| Thời điểm bấm merge | (điền, giờ:phút:giây) |
| Thời điểm production đổi tiêu đề | (điền) |
| Thời gian đo được | (điền) giây |

Cách đo: (điền, ví dụ: bấm merge lúc …, tải lại trang production mỗi 5 giây đến khi tiêu đề đổi; đối chiếu thời gian "Ready" của deployment trên Vercel).

## Mở rộng A: Firebase Crashlytics

| Mục | Kết quả |
|---|---|
| Lỗi thử (`?debug=1`, nút "Gây lỗi thử") | (điền ảnh) — thời gian chờ thực tế đến khi hiện trong Issues: (điền) phút |
| Issue crash từ dữ liệu hỏng `{hỏng` (có mã phiên bản) | (điền ảnh) — phiên bản: (điền mã commit) |
| Pull request sửa lỗi kèm test hồi quy | (điền link) |
| Lỗi đã bắt (handled) sau khi sửa | (điền ảnh) — phiên bản: (điền mã commit) |

**Vì sao test ở Phần 1 không phát hiện lỗi này?** (điền bằng lời của bạn)

**Bạn biết bản sửa đã có hiệu lực nhờ thông tin nào trên Crashlytics?** (điền bằng lời của bạn)

## Mở rộng B: Firebase Analytics

Ảnh DebugView có các sự kiện của bạn: (điền ảnh)

Số người đã dùng: (điền). Ngày đọc số liệu: (điền).

| Sự kiện | Số lần | Ghi chú (tham số) |
|---|---|---|
| `add_task` | (điền) | |
| `task_invalid` | (điền) | `reason`: empty (điền) / too_long (điền) |
| `complete_task` | (điền) | |
| `delete_task` | (điền) | `was_done`: true (điền) / false (điền) |
| `change_filter` | (điền) | `filter`: all (điền) / active (điền) / done (điền) |

| # | Nhận xét (có con số thật) | Đề xuất thay đổi |
|---|---|---|
| 1 | (điền) | (điền) |
| 2 | (điền) | (điền) |
| 3 | (điền) | (điền) |
