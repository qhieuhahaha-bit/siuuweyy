# Học tiếng Anh cùng RonalHieu

Website học tiếng Anh giao tiếp hằng ngày miễn phí, xây bằng Next.js (Node.js) và TypeScript.

## Chạy trên máy

Cần Node.js 20.9 trở lên.

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Deploy lên Vercel

Vào Vercel, chọn **Add New > Project**, nhập repo này rồi bấm **Deploy**. Website chạy được ngay cả khi chưa có biến môi trường, lúc đó phần đăng nhập tự ẩn.

Để bật đăng nhập, làm theo `docs/BAT-DANG-NHAP.md`.

## Sửa nội dung

Cách chính là dùng trang quản trị, xem `docs/TRANG-QUAN-TRI.md`. Khi chưa cài Supabase thì sửa trong code:

- `content/bai-hoc`: 44 bài đã duyệt. Sửa xong chạy `npm run bai-hoc` để tạo lại `lib/lessons-more.ts`, file SQL và bản đọc.
- `lib/curriculum.ts`: các chặng, chủ đề và tên bài.
- `lib/lessons.ts`: nội dung từng bài. Bài nào có nội dung ở đây sẽ tự mở trên website.
- `app/globals.css`: màu và kiểu chữ, khai báo ở đầu file.

## Chưa làm

- Trò chuyện với AI (Google Gemini)
- Logo
