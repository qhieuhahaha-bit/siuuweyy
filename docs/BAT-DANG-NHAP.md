# Bật đăng nhập bằng Supabase

Khi chưa làm các bước này, website vẫn chạy bình thường và tự ẩn phần đăng nhập.
Tên menu trên Supabase, Google và Vercel có thể thay đổi đôi chút.

## 1. Tạo dự án và bảng dữ liệu
1. Vào https://supabase.com, tạo tài khoản rồi tạo một dự án mới. Chọn khu vực gần Việt Nam, ví dụ Singapore.
2. Mở **SQL Editor**, dán toàn bộ file `supabase/cai-dat.sql`, bấm **Run**. File này gộp `0001` đến `0010` và chỉ dùng cho dự án mới, chạy một lần. Kết quả đúng là `so_bang` 10 và `so_bai` 48. Dự án đã chạy vài file trước đó thì chạy tiếp từng file còn thiếu trong `supabase/migrations`, theo thứ tự.

## 2. Đưa website lên Vercel
1. Vào Vercel, chọn **Add New > Project**, chọn repo này. Tên miền đặt trong **Settings > Domains**: `giaotiepcungronalhieu.vercel.app`.
2. Trong **Environment Variables**, thêm hai giá trị lấy từ Supabase (bấm **Connect**, xem khung `.env.local` ở bước **Add files**):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (khóa bắt đầu bằng `sb_publishable_`)
3. Bấm **Deploy**. Nếu thêm hoặc sửa biến sau khi đã deploy, phải **Redeploy**.

Không dùng khóa `sb_secret_` hay `service_role` cho hai biến này: khóa đó bỏ qua mọi giới hạn quyền. Khóa `sb_secret_` chỉ dùng ở bước 7.

## 3. Khai báo địa chỉ website
Trong Supabase, mở **Authentication > URL Configuration**. Thay địa chỉ bên dưới bằng địa chỉ Vercel thật của bạn:
- **Site URL**: `https://giaotiepcungronalhieu.vercel.app`
- **Redirect URLs**: thêm `https://giaotiepcungronalhieu.vercel.app/auth/callback**` và `http://localhost:3000/auth/callback**`

## 4. Đăng nhập bằng Google
1. Trong Supabase, mở **Authentication**, phần nhà cung cấp đăng nhập, chọn **Google** và chép **Callback URL** (kết thúc bằng `/auth/v1/callback`).
2. Trong Google Cloud Console, tạo dự án, mở **Google Auth Platform**, điền thông tin ứng dụng, rồi tạo **Client** loại **Web application**:
   - **Authorized JavaScript origins**: địa chỉ website của bạn
   - **Authorized redirect URIs**: Callback URL vừa chép, đúng từng ký tự
3. Chép **Client ID** và **Client Secret** vào trang Google trong Supabase, bật lên và lưu.
4. Trong Google Auth Platform, chuyển ứng dụng sang trạng thái công khai (**Publish app**) để ai cũng đăng nhập được.

## 5. Gửi email cho học viên
Dịch vụ email có sẵn của Supabase **chỉ gửi tới thành viên trong dự án** và tối đa 2 thư mỗi giờ. Chọn một cách:

- **Dùng thật:** mở **Authentication > Emails > SMTP Settings** và nhập SMTP của một dịch vụ gửi thư. Khi đó xác nhận email và quên mật khẩu hoạt động cho mọi người.
- **Tạm thời:** tắt yêu cầu xác nhận email trong phần nhà cung cấp **Email**. Học viên đăng ký là dùng được ngay, nhưng quên mật khẩu chưa hoạt động, và có thể có người đăng ký bằng email không phải của họ.

Đăng nhập bằng Google không cần bước này.

## 6. Bật Giao tiếp với AI
Phần này cần học viên đăng nhập để đếm lượt mỗi ngày, nên phải xong bước 1 đến 3 trước.
1. Vào https://aistudio.google.com, tạo khóa API Gemini.
2. Trên Vercel, thêm biến `GEMINI_API_KEY`, đánh dấu **Sensitive**, rồi **Redeploy**. Không đặt tên có `NEXT_PUBLIC_` vì khi đó ai cũng xem được khóa.

Google yêu cầu người dùng từ 18 tuổi. Với gói miễn phí, Google có thể dùng nội dung trò chuyện để cải thiện sản phẩm. Trang trò chuyện đã ghi rõ hai điều này.

## 7. Bật email nhắc giữ chuỗi
Mỗi ngày khoảng 20 giờ (giờ Việt Nam, có thể trễ tới gần 21 giờ), website gửi một thư cho người đã bật nhắc, đang có chuỗi và hôm đó chưa học. Vercel tự gọi `/api/nhac-hoc` theo `vercel.json`.
1. Trong Supabase, mở **SQL Editor**, chạy `supabase/migrations/0010_nhac_hoc.sql`.
2. Trong tài khoản Google dùng để gửi thư, bật **Xác minh 2 bước**, rồi vào https://myaccount.google.com/apppasswords tạo một **Mật khẩu ứng dụng** gồm 16 chữ.
3. Trên Vercel, thêm bốn biến, đều đánh dấu **Sensitive**, rồi **Redeploy**. Không đặt tên có `NEXT_PUBLIC_`:
   - `GMAIL_USER`: địa chỉ Gmail gửi thư
   - `GMAIL_APP_PASSWORD`: mật khẩu ứng dụng vừa tạo
   - `SUPABASE_SECRET_KEY`: khóa bắt đầu bằng `sb_secret_` trong Supabase, **Project Settings > API Keys**
   - `CRON_SECRET`: một chuỗi ngẫu nhiên dài, tự đặt
4. Thử ngay: trên Vercel, mở **Settings > Cron Jobs**, bấm **Run**.

Khi chưa đủ bốn biến, trang vẫn chạy bình thường và ghi rõ phần nhắc chưa được bật.

## Chạy trên máy
Chép `.env.example` thành `.env.local`, điền hai giá trị ở bước 2, rồi chạy `npm run dev`.
