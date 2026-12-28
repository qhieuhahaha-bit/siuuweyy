import Link from "next/link";
import { Water } from "./Water";

export function AuthPage({ title, lead, tab, next, children }: { title: string; lead?: string; tab?: "login" | "signup"; next?: string; children: React.ReactNode }) {
  return (
    <div className="auth">
      <div className="auth-water"><Water mode="shore" /></div>
      <div className="auth-body">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {tab && (
          <nav className="steps auth-tabs" aria-label="Đăng nhập hoặc tạo tài khoản">
            {([["login", "/dang-nhap", "Đăng nhập"], ["signup", "/dang-ky", "Tạo tài khoản"]] as const).map(([id, href, label]) => (
              <Link key={id} href={next ? `${href}?tiep=${encodeURIComponent(next)}` : href} aria-current={id === tab ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
        )}
        {children}
        {tab && <Link className="link" href="/tai-khoan">Xem tiến độ đang lưu trên trình duyệt này</Link>}
      </div>
    </div>
  );
}
