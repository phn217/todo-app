import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

// Vitest không bật biến toàn cục (globals) nên Testing Library không tự dọn DOM sau mỗi test.
// Thiếu dòng này, App của test trước còn nằm trên trang và test sau thấy 2 nút "Thêm".
afterEach(() => cleanup())
