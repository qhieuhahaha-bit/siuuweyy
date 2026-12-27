import "@fontsource/trirong/200.css";
import "@fontsource/trirong/300.css";
import "@fontsource/meow-script/400.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";

const name = "Học tiếng anh cùng RonalHieu";
export const metadata: Metadata = {
  title: { default: name, template: `%s | ${name}` },
  description: "Học tiếng Anh giao tiếp hằng ngày miễn phí theo chủ đề: nghe hội thoại, học từ, luyện nói và làm bài kiểm tra ngắn.",
};
export const viewport: Viewport = { themeColor: "#fefefe" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <a className="skip" href="#noi-dung">Đến nội dung chính</a>
        <header className="site-head wrap">
          <Link href="/" className="brand">{name}</Link>
          <nav aria-label="Chính"><Link href="/lo-trinh">Lộ trình</Link></nav>
        </header>
        <main id="noi-dung" tabIndex={-1}>{children}</main>
        <footer className="site-foot wrap">
          <p>{name}</p>
          <p>Miễn phí. Tiến độ được lưu trên trình duyệt này.</p>
        </footer>
      </body>
    </html>
  );
}
