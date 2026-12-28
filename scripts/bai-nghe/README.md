# Làm bài nghe dài từ VOA Learning English

Các lệnh chạy trong một thư mục làm việc riêng, ngoài kho mã, có cài `@huggingface/transformers` và mô hình Whisper base bản ONNX int8 (`WHISPER` trỏ tới thư mục chứa `model/`). Python cần `cefrpy`. Máy cần `ffmpeg`.

1. `trang.py`: đọc `U.json` (`{id: [chuyên mục, đường dẫn, tên]}`), tải chữ của từng bài vào `t/<id>.json`. Bài lấy từ hãng tin khác thì trường `why` có ghi, không dùng những bài đó.
2. `nghe.mjs danh-sach.txt 0/1`: mỗi dòng `id đường-dẫn-mp3`. Tải tiếng vào `m/`, nhận chữ và khoảng lặng vào `a/`. Tạo sẵn các thư mục `a m t k v`.
3. `vong.py`: khớp chữ của bài với tiếng, chọn một đoạn liền từ 121 giây, ghi `k/<id>.json`, và viết `chot.txt` gồm các bài cần nghe lại.
4. `nghiem.mjs 0/1`: nghe lại những câu có ranh giới chưa chắc. Sau đó chạy lại `vong.py` để tránh ranh giới sai. Lặp bước 3 và 4 đến khi `chot.txt` không còn giảm.
5. `phat.py`: cắt mp3 vào `public/bai-nghe`, viết JSON từng bài và `lib/library-index.ts` theo các thư mục trong `content/thu-vien`. Bài chưa đạt bị bỏ.

Trình độ của bài ước tính từ tỉ lệ từ B1 trở lên (dữ liệu cefrpy) và độ dài câu. Từ mới chọn tự động từ kho từ của website nên nghĩa ghi ở đó là nghĩa hay gặp, có thể khác nghĩa trong bài.

6. `chu.py`: chạy sau cùng, và sau `bai-de.py`. Thêm nghĩa từng câu (lấy ở `content/thu-vien/dich/<id>.json`; chưa có thì lấy bản máy dịch ở `dich-may`, dịch bằng mô hình Anh–Việt của Mozilla, MPL 2.0, và website có ghi rõ), mốc từng chữ và phiên âm từng chữ, để bấm vào chữ nào nghe đúng chữ đó. Bài ngắn ghi vào `public/chu`.

Bài dài A1 (`content/bai-de/a1.txt`) do website tự soạn, thu bằng giọng máy với `bai-de.py`, mã bài bắt đầu bằng `de-`.
