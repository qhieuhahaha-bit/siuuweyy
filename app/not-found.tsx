import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap page">
      <h1>Không có trang này</h1>
      <p className="lead">Đường dẫn có thể đã đổi, hoặc bài học chưa được đăng.</p>
      <Link className="btn" href="/lo-trinh">Xem các bài đang có</Link>
    </div>
  );
}
