# Báo cáo bài thực hành CI/CD với GitHub Actions, Vercel và giám sát ứng dụng

## Thông tin

| Mục | Nội dung |
|---|---|
| Họ tên | Nguyễn Phi Nhung |
| MSSV | 24521282 |
| Repo GitHub | https://github.com/phn217/todo-app |
| Website production | https://todo-app-one-kappa-65.vercel.app/ |

## Phần 1: website và test

Ứng dụng Todo viết bằng Vite + React, lưu dữ liệu trong `localStorage` (khóa `todos`), có đủ 6 chức năng F1–F6: thêm (tên 1–100 ký tự sau khi bỏ khoảng trắng), đánh dấu hoàn thành, xóa, lọc (Tất cả / Chưa xong / Đã xong), đếm "Còn N việc", lưu lại sau khi tải trang. Logic danh sách tách riêng thành hàm thuần trong `src/lib/todo.js`; đọc / ghi `localStorage` ở `src/lib/storage.js`.

Số lượng test ở commit đầu tiên lên `main` (`fe7838c`):

| Mức | Thư mục | Số test | Nội dung chính |
|---|---|---|---|
| Unit | `src/lib/*.test.js` | 21 | `createTask` với giá trị biên 0, 1, 100, 101 ký tự và tên chỉ có khoảng trắng; `validateTitle`; `toggleTask`, `removeTask` (không sửa mảng gốc); `filterTasks` 3 bộ lọc; `countRemaining`; `loadTasks` / `saveTasks` |
| Giao diện (integration) | `src/*.test.jsx` | 6 | Thêm việc và bộ đếm; tên chỉ có khoảng trắng; tên 101 ký tự; hoàn thành + lọc; xóa; lưu và mở lại |
| E2E | `e2e/*.spec.js` | 3 | Thêm → hoàn thành; thêm → hoàn thành → lọc; tải lại trang vẫn còn dữ liệu |

Sau 3 pull request (#2, #3, #4), bộ test tăng lên **32 test Vitest** (23 unit + 9 giao diện) và **4 test E2E**: thêm test tiêu đề trang, đếm ký tự, `clearDone` và nút "Xóa việc đã xong".

Kết quả `npm test` (27 test, 3 file, tất cả xanh):

![Kết quả npm test](images/p1-npm-test.png)

Kết quả `npm run test:e2e` (3 test, tất cả xanh):

![Kết quả npm run test:e2e](images/p1-e2e.png)

## Phần 2: GitHub Actions

File `.github/workflows/ci.yml` chạy khi có pull request và khi `main` có commit mới. Job `unit-and-build` chạy `npm ci`, `npm test`, `npm run build`; job `e2e` (có `needs: unit-and-build`) cài Chromium và chạy `npm run test:e2e`.

Lần chạy đầu tiên trên `main` (commit `c262f1a`): cả `unit-and-build` (13 s) và `e2e` (38 s) đều xanh, tổng 58 s, 27/27 test qua.

![Workflow xanh ở tab Actions](images/p2-actions-xanh.png)

Pull request #1 (nhánh `thu-loi`): sửa sai một test trong `src/App.test.jsx`, đổi `'Còn 1 việc'` thành `'Còn 2 việc'`. CI báo đỏ ở job `unit-and-build`; job `e2e` không chạy vì phụ thuộc job đầu. Pull request được đóng, không merge.

![Log CI chỉ ra test sai](images/p2-log-test-sai.png)

Dòng log chỉ ra test sai:

```
FAIL  src/App.test.jsx > đánh dấu hoàn thành rồi lọc Chưa xong / Đã xong
TestingLibraryElementError: Unable to find an element with the text: Còn 2 việc.
❯ src/App.test.jsx:54:17
Tests  1 failed | 26 passed (27)
```

## Phần 3: bảo vệ nhánh main và pull request

Ruleset "Bảo vệ main" (Active, áp dụng cho nhánh mặc định `main`, danh sách bypass trống):

- Restrict deletions, Block force pushes
- Require a pull request before merging (số người duyệt bắt buộc: 0)
- Require status checks to pass: `unit-and-build` và `e2e`, bật "Require branches to be up to date before merging"

![Cấu hình bảo vệ nhánh main](images/p3-bao-ve-main.png)

Pull request #1 có test đỏ, nút merge bị khóa:

![Pull request đỏ, merge bị khóa](images/p3-pr-do-khoa-merge.png)

Thông báo khi push thẳng lên `main`:

```
remote: error: GH013: Repository rule violations found for refs/heads/main.
remote: - Changes must be made through a pull request.
remote: - 2 of 2 required status checks are expected.
 ! [remote rejected] main -> main (push declined due to repository rule violations)
error: failed to push some refs to 'https://github.com/phn217/todo-app.git'
```

![Push thẳng lên main bị chặn](images/p3-push-thang-bi-chan.png)

Danh sách pull request đã merge:

| # | Tiêu đề | Nhánh | Link |
|---|---|---|---|
| 2 | Đổi tiêu đề trang thành "Việc cần làm hôm nay" | `feature/tieu-de-trang` | https://github.com/phn217/todo-app/pull/2 |
| 3 | Đếm ký tự ngay khi gõ tên công việc | `feature/dem-ky-tu` | https://github.com/phn217/todo-app/pull/3 |
| 4 | Thêm nút "Xóa việc đã xong" | `feature/xoa-viec-da-xong` | https://github.com/phn217/todo-app/pull/4 |

![Danh sách pull request đã merge](images/p3-ds-pr-da-merge.png)

## Phần 4: Vercel

Repo được nối với Vercel (Framework Vite, build `npm run build`, thư mục `dist`). Mỗi lần `main` thay đổi, production tự cập nhật; mỗi pull request có một bản preview riêng.

| Mục | Giá trị |
|---|---|
| Link bản preview (pull request #2) | https://todo-app-git-feature-tieu-de-trang-phn217.vercel.app/ |
| Link production | https://todo-app-one-kappa-65.vercel.app/ |
| Thời điểm bấm merge pull request #2 | 00:16:14 ngày 17/12/2026 |
| Thời điểm Vercel bắt đầu deploy | 00:16:24 |
| Thời gian build / post-build | 5 s / 11 s |
| Thời điểm production sẵn sàng | khoảng 00:16:40 |
| Thời gian từ merge đến production cập nhật | **khoảng 26 giây** |

Cách đo: giờ merge lấy từ commit merge `39c1989` (`git log --format="%h %cd %s"`, chính xác đến giây); giờ bắt đầu deploy và thời gian build lấy trên trang deployment Production của Vercel. Production sẵn sàng = giờ bắt đầu deploy + build + post-build. Vercel bắt đầu deploy 10 giây sau khi merge.

So sánh bản preview (tiêu đề mới) với production (tiêu đề cũ) trước khi merge:

![Preview và production trước khi merge](images/p4-preview-vs-production.png)

Giờ merge và thông tin deployment trên Vercel:

![Giờ merge từ git log](images/p4-gio-merge.png)

![Thông tin deployment trên Vercel](images/p4-vercel-deploy.png)

## Mở rộng A: Firebase Crashlytics

Chưa thực hiện.

## Mở rộng B: Firebase Analytics

Chưa thực hiện.
