# RonalHieu English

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
- `public/giong`: giọng đọc thu sẵn bằng Kokoro-82M (Apache 2.0). Tên tệp tính từ câu và giọng, nên sửa hay thêm câu thì cần thu bổ sung (từ đơn của trang phát âm có cách đọc riêng trong `tu-don.json`): `npm run -s giong-doc > cau.jsonl`, rồi chạy `scripts/giong-doc/doc.py` (cách dùng ở đầu tệp). Câu chưa thu vẫn nghe được bằng giọng của máy. Cả website dùng một giọng nữ (`af_heart`); riêng nhân vật nam trong hội thoại dùng một giọng nam (`am_fenrir`), chọn ở `lib/voices.ts`. Mô hình gốc đọc khá ngang, nên trước khi thu phải chạy `scripts/giong-doc/nhan-nha.py` một lần để có bản mô hình lên xuống rõ hơn, rồi đưa bản đó cho `doc.py` và `bai-de.py`. Riêng tên Nguyễn Quốc Hiếu trong lời chào được đọc bằng giọng tiếng Việt của Supertonic 3 (OpenRAIL-M) rồi ghép vào.
- `public/tu-vung/moc.json`: chỗ hết từ trong từng bản thu "từ. câu ví dụ", để bài kiểm tra chỉ phát riêng từ đó. Thêm từ thì chạy lại `scripts/bai-nghe/tu-vung.py`.
- `lib/ipa.ts`, `lib/shadowing.ts`, `lib/dictation.ts`, `lib/grammar.ts`: bài phát âm, shadowing, nghe chép và ngữ pháp. Thêm hay đổi tên bài xong chạy `npm run muc-luc` để lộ trình thấy bài mới.
- `lib/ipa-words.ts`, `lib/ipa-rules.ts`: từ và câu ví dụ thêm cho trang phát âm. `lib/ipa-drill.ts` ra đề các bài luyện tự chấm và giữ link video YouTube của từng âm.
- `content/thu-vien`: danh sách bài nghe dài lấy từ VOA Learning English, xếp theo thư mục. `lib/library-index.ts` và `public/bai-nghe` được tạo từ danh sách này, xem `scripts/bai-nghe/README.md`.
- `lib/scores.ts`: điểm từng bài shadowing, nghe chép và phát âm. Khách lưu trên trình duyệt; người đã đăng nhập đồng bộ qua bảng `study_score` (migration `0007`).
- `public/giong-that`: đoạn cắt từ VOA Learning English (phạm vi công cộng, phải ghi nguồn), dùng cho bài nghe chép B1 và B2.
- `components/Logo.tsx` và `public/logo`: logo chính thức.
- `app/globals.css`: màu và kiểu chữ, khai báo ở đầu file.


## Lộ trình cá nhân

Trang `/lo-trinh/cua-toi` hỏi người học về mục tiêu, trình độ, chủ đề, điểm yếu và thời gian, rồi xếp việc cho từng buổi. Người học tự đánh giá và làm tối đa 12 câu ngắn (`placement` trong `lib/plan.ts`) để vào một trong bốn giai đoạn ở `lib/phases.ts`. Cách xếp nằm trong `lib/plan.ts`, không dùng AI. Khách lưu trên trình duyệt; người đã đăng nhập lưu trong bảng `study_plan` (migration `0005`). Trang `/lo-trinh/tien-do` hiện bài đã học, từ đã học, chuỗi ngày và thời gian học (bảng `study_activity`, migration `0006`).
