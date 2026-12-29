# Trang quản trị

Địa chỉ: `/quan-tri`. Cần bật đăng nhập trước, theo `BAT-DANG-NHAP.md`.

## Cài đặt, chỉ làm một lần
1. Trong Supabase, mở **SQL Editor**, dán toàn bộ file `supabase/migrations/0002_admin.sql` và bấm **Run**. File `0001_lesson_progress.sql` phải chạy trước. File này cũng chép 4 bài đang có vào cơ sở dữ liệu.
2. Đăng ký tài khoản của bạn trên website.
3. Quay lại **SQL Editor**, thay email bên dưới bằng email của bạn rồi chạy:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'email-cua-ban@gmail.com';
```

Nếu dùng đăng ký bằng email và mật khẩu, hãy bật xác nhận email trước khi cấp quyền, hoặc dùng tài khoản Google.

4. Mở trang **Hồ sơ**, trong phần **Cài đặt** bấm **Mở trang quản trị**.

Để thu lại quyền:

```sql
delete from public.admins
where user_id = (select id from auth.users where email = 'email-can-thu@gmail.com');
```

## Nạp 44 bài đã duyệt
Chạy ngay sau file `0002_admin.sql`: trong **SQL Editor**, dán toàn bộ file `supabase/migrations/0003_bai_hoc.sql` và bấm **Run**. Nếu bỏ qua bước này, website chỉ hiện 4 bài đầu, vì khi đã có bảng bài học thì website đọc bài từ cơ sở dữ liệu.

Chạy lại file này không ghi đè bài bạn đã sửa. Nếu trước đó bạn đã nạp 44 bài ở dạng bản nháp (file `0003_bai_nhap.sql`), hãy đăng tất cả bằng lệnh:

```sql
update public.lessons set status = 'published' where status = 'draft';
```

Lệnh này đăng mọi bản nháp, kể cả bài bạn đang soạn dở. Bài đăng bằng SQL có thể mất khoảng 10 phút mới hiện. Muốn hiện ngay, mở một bài đã đăng trong trang quản trị và bấm **Đăng bản mới**.

## Soạn và duyệt bài
- **Lưu bản nháp:** chỉ quản trị viên thấy. Được phép lưu khi chưa điền đủ.
- **Xem thử:** học thử bài như học viên, không tính vào tiến độ.
- **Đăng bài:** học viên thấy ngay. Website kiểm tra bài đã đủ nội dung chưa.
- **Gỡ xuống thành bản nháp:** ẩn khỏi học viên nhưng giữ nội dung.
- **Xóa bài này:** mất hẳn nội dung bài.

Sau khi cài xong, nội dung trong cơ sở dữ liệu là bản chính; `lib/lessons.ts` và `lib/lessons-more.ts` chỉ còn là bản dự phòng.
