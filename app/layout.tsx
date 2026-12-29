import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { BackToPlan } from "@/components/MyPlan";
import { Sidebar } from "@/components/Sidebar";
import { Translate } from "@/components/Translate";
import { LangPicker } from "@/components/LangPicker";
import { StudyClock } from "@/components/StudyClock";
import localFont from "next/font/local";
import Link from "next/link";

// Phông gốc từ Google Fonts (giấy phép OFL), phông chữ Việt giữ đủ dấu trong một tệp.
const display = localFont({ src: "./fonts/viaoda-libre.woff2", variable: "--font-display", weight: "400" });
const phrase = localFont({ src: "./fonts/lora-italic.woff2", variable: "--font-phrase", weight: "400 700", style: "italic" }); // chỉ dùng cho câu tiếng Anh
const body = localFont({ src: "./fonts/arima.woff2", variable: "--font-body", weight: "100 700" });

const name = "RonalHieu English";
export const metadata: Metadata = {
  title: { default: `${name}: học tiếng Anh giao tiếp`, template: `%s | ${name}` },
  description: "Học tiếng Anh giao tiếp hằng ngày miễn phí theo chủ đề: nghe hội thoại, học từ, luyện nói và làm bài kiểm tra ngắn.",
};
export const viewport: Viewport = { themeColor: "#fefefe" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className={`${display.variable} ${phrase.variable} ${body.variable}`}>
      <head>
        {/* Người chọn tiếng Anh: giấu trang tới khi dịch xong, tối đa 3 giây, để không chớp tiếng Việt */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("ronalhieu:ngon-ngu")==="en"){var d=document.documentElement;d.lang="en";d.setAttribute("data-cho","");setTimeout(function(){d.removeAttribute("data-cho")},3000)}}catch(e){}` }} />
      </head>
      <body>
        <Translate />
        <a className="skip" href="#noi-dung">Đến nội dung chính</a>
        <div className="shell">
          <Header />
          <Sidebar />
          <main id="noi-dung" tabIndex={-1}><StudyClock /><BackToPlan />{children}</main>
          <footer className="site-foot wrap">
            <img className="foot-logo" src="/logo/day-du.webp" alt={`${name}. Speak, Connect, Grow`} width={980} height={340} loading="lazy" />
            <p>Miễn phí cho mọi người học. <Link href="/tu-vung#nguon">Nguồn từ vựng</Link> <Link href="/lien-he">Liên hệ</Link> <Link href="/quyen-rieng-tu">Quyền riêng tư</Link></p>
            <LangPicker />
          </footer>
        </div>
      </body>
    </html>
  );
}
