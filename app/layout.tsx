import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { BackToPlan } from "@/components/MyPlan";
import { Sidebar } from "@/components/Sidebar";
import { StudyClock } from "@/components/StudyClock";
import localFont from "next/font/local";
import Link from "next/link";

// Phông gốc từ Google Fonts (giấy phép OFL), giữ đủ dấu tiếng Việt trong một tệp.
const display = localFont({ src: "./fonts/viaoda-libre.woff2", variable: "--font-display", weight: "400" });
const script = localFont({ src: "./fonts/send-flowers.woff2", variable: "--font-script", weight: "400" });
const body = localFont({ src: "./fonts/arima.woff2", variable: "--font-body", weight: "100 700" });

const name = "Học tiếng Anh cùng RonalHieu";
export const metadata: Metadata = {
  title: { default: name, template: `%s | ${name}` },
  description: "Học tiếng Anh giao tiếp hằng ngày miễn phí theo chủ đề: nghe hội thoại, học từ, luyện nói và làm bài kiểm tra ngắn.",
};
export const viewport: Viewport = { themeColor: "#fefefe" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${script.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#noi-dung">Đến nội dung chính</a>
                <div className="shell">
          <Header name={name} />
          <Sidebar />
          <main id="noi-dung" tabIndex={-1}><StudyClock /><BackToPlan />{children}</main>
          <footer className="site-foot wrap">
            <p>{name}</p>
            <p>Miễn phí cho mọi người học. <Link href="/tu-vung#nguon">Nguồn từ vựng</Link></p>
          </footer>
        </div>
      </body>
    </html>
  );
}
