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

Vào Vercel, chọn **Add New > Project**, nhập repo này rồi bấm **Deploy**. Bản hiện tại chưa cần biến môi trường.

## Sửa nội dung

- `lib/curriculum.ts`: các chặng, chủ đề và tên bài.
- `lib/lessons.ts`: nội dung từng bài. Bài nào có nội dung ở đây sẽ tự mở trên website.
- `app/globals.css`: màu và kiểu chữ, khai báo ở đầu file.

## Chưa làm

- Đăng nhập bằng email và Google, đồng bộ tiến độ (Supabase)
- Trang quản trị bài học
- Trò chuyện với AI (Google Gemini)
- Logo
