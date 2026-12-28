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

Để bật đăng nhập và phần trò chuyện với AI, làm theo `docs/BAT-DANG-NHAP.md`.

## Sửa nội dung

Cách chính là dùng trang quản trị, xem `docs/TRANG-QUAN-TRI.md`. Khi chưa cài Supabase thì sửa trong code:

- `content/bai-hoc`: 44 bài đã duyệt. Sửa xong chạy `npm run bai-hoc` để tạo lại `lib/lessons-more.ts`, file SQL và bản đọc.
- `lib/curriculum.ts`: các chặng, chủ đề và tên bài.
- `lib/lessons.ts`: nội dung từng bài. Bài nào có nội dung ở đây sẽ tự mở trên website.
- `content/tu-vung`: kho 5.001 từ, mỗi dòng gồm từ, nghĩa, câu ví dụ và bản dịch. Sửa xong chạy `npm run tu-vung`, lệnh này báo lỗi nếu trùng từ hoặc thiếu ví dụ.
- `scripts/tranh`: tranh minh họa vẽ bằng mã. Sửa xong chạy `npm run tranh` để tạo lại `public/tranh`.
- `components/Logo.tsx`: dấu tạm ở góc trên bên trái, thay bằng logo chính thức tại đây.
- `app/globals.css`: màu và kiểu chữ, khai báo ở đầu file.

## Chưa làm

- Logo chính thức

## Lộ trình cá nhân

Trang `/lo-trinh/cua-toi` hỏi người học về mục tiêu, trình độ, chủ đề, điểm yếu và thời gian, rồi xếp việc cho từng buổi. Cách xếp nằm trong `lib/plan.ts`, không dùng AI. Khách lưu trên trình duyệt; người đã đăng nhập lưu trong bảng `study_plan` (migration `0005`). Trang `/lo-trinh/tien-do` hiện bài đã học, từ đã học, chuỗi ngày và thời gian học (bảng `study_activity`, migration `0006`).
