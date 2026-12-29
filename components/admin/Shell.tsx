import Link from "next/link";

export function Shell({ tab, children }: { tab?: "bai" | "hoc-vien"; children: React.ReactNode }) {
  return (
    <div className="wrap admin" data-goc>
      <nav className="admin-nav" aria-label="Quản trị">
        <Link href="/quan-tri" aria-current={tab === "bai" ? "page" : undefined}>Bài học</Link>
        <Link href="/quan-tri/hoc-vien" aria-current={tab === "hoc-vien" ? "page" : undefined}>Học viên</Link>
      </nav>
      {children}
    </div>
  );
}

export function NoAccess() {
  return (
    <div className="wrap admin" data-goc>
      <h1>Chưa có quyền quản trị</h1>
      <p className="lead">Tài khoản đang đăng nhập chưa được cấp quyền, hoặc cơ sở dữ liệu chưa được cài đặt. Cách cấp quyền nằm trong file docs/TRANG-QUAN-TRI.md.</p>
      <Link className="btn" href="/tai-khoan">Về tài khoản</Link>
    </div>
  );
}
