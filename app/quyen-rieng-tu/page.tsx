import type { Metadata } from "next";
import { contact } from "@/lib/contact";

export const metadata: Metadata = { title: "Quyền riêng tư", description: "RonalHieu English lưu dữ liệu gì, dùng để làm gì và cách yêu cầu xóa." };
export default function Page() {
  return (
    <div className="wrap simple policy">
      <h1>Quyền riêng tư</h1>
      <p className="lead">Trang này nói rõ RonalHieu English lưu dữ liệu gì và dùng để làm gì. Cập nhật ngày 29 tháng 12 năm 2026.</p>

      <h2>Khi bạn học mà không đăng nhập</h2>
      <p>Tiến độ, từ đã học, điểm luyện tập và lộ trình được lưu ngay trên trình duyệt của bạn. Xóa dữ liệu trình duyệt là xóa hết.</p>

      <h2>Khi bạn tạo tài khoản</h2>
      <ul>
        <li>Website lưu email của bạn. Nếu bạn đăng ký bằng mật khẩu, mật khẩu chỉ được lưu ở dạng mã hóa một chiều.</li>
        <li>Nếu bạn đăng nhập bằng Google, website nhận tên, email và ảnh đại diện từ Google. Website không xem được Gmail, danh bạ, tệp hay mật khẩu Google của bạn.</li>
        <li>Website lưu tiến độ, từ đã học, điểm luyện tập, lộ trình, thời gian học và số lượt dùng AI mỗi ngày, để bạn học tiếp được trên máy khác.</li>
        <li>Nếu bạn điền hồ sơ, website lưu biệt danh, số điện thoại, tiểu sử, đường dẫn mạng xã hội, ảnh đại diện và ảnh nền. Các phần này không bắt buộc. Học viên khác không xem được, nhưng người vận hành website có thể xem trong cơ sở dữ liệu.</li>
        <li>Nếu bạn bật nhắc học, website dùng email của bạn để gửi tối đa một thư nhắc mỗi ngày qua Gmail. Bạn tắt được bất cứ lúc nào trong trang Việc học của bạn.</li>
        <li>Trình duyệt lưu cookie để giữ bạn ở trạng thái đăng nhập.</li>
      </ul>
      <p>Người quản trị website xem được email, ngày tham gia và tiến độ học của học viên.</p>

      <h2>Micro và giọng nói</h2>
      <p>Website chỉ dùng micro khi bạn bấm nút ghi âm. Bản ghi không được lưu trên máy chủ của website. Phần nhận chữ từ giọng nói do trình duyệt thực hiện, và trình duyệt có thể gửi âm thanh tới nhà cung cấp của nó, ví dụ Google với Chrome.</p>

      <h2>Trò chuyện và nhận xét bằng AI</h2>
      <p>Khi bạn đồng ý dùng AI, tin nhắn hoặc bản ghi câu nói được gửi tới Google Gemini để tạo câu trả lời. Google có thể dùng nội dung đó để cải thiện dịch vụ, nên đừng gửi thông tin riêng tư. Website không lưu nội dung trò chuyện trong cơ sở dữ liệu.</p>

      <h2>Dịch vụ website sử dụng</h2>
      <p>Vercel chạy website, Supabase giữ tài khoản và tiến độ, Google cung cấp đăng nhập và Gemini. Các dịch vụ này có thể ghi lại thông tin kỹ thuật như địa chỉ IP để vận hành và bảo mật. Website không bán dữ liệu của bạn và không dùng dữ liệu đó để quảng cáo.</p>

      <h2>Xem hoặc xóa dữ liệu</h2>
      <p>Để xem hoặc xóa tài khoản và toàn bộ dữ liệu học, hãy viết tới <a href={`mailto:${contact.email}`}>{contact.email}</a> bằng email bạn dùng để đăng nhập. Bạn cũng có thể gỡ quyền của website trong phần cài đặt tài khoản Google.</p>
    </div>
  );
}
