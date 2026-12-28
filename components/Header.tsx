"use client";
import { ArrowRightIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useUser } from "@/lib/auth";
import { isPractice } from "@/lib/practice";
import { watchProgress } from "@/lib/progress";
import { Glider } from "./Glider";
import { Logo } from "./Logo";

const links = [
  { href: "/", label: "Trang chủ" },
  { href: "/lo-trinh", label: "Lộ trình" },
  { href: "/chu-de", label: "Chủ đề" },
  { href: "/luyen-tap", label: "Luyện tập" },
];

export function Header() {
  const path = usePathname();
  const user = useUser();
  useEffect(watchProgress, []);
  return (
    <header className="site-head">
      <Link href="/" className="brand"><Logo /></Link>
      <nav className="top-nav" aria-label="Các trang học">
        <Glider target="[aria-current]" at={path} />
        {links.map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href || (l.href === "/lo-trinh" && path.startsWith("/lo-trinh/")) || (l.href === "/luyen-tap" && isPractice(path)) ? "page" : undefined}>{l.label}</Link>)}
      </nav>
      <div className="head-tools">
        <Link className="round" href="/tu-vung#tim-tu" aria-label="Tìm từ vựng"><MagnifyingGlassIcon aria-hidden /></Link>
        {user ? (
          <Link className="pill" href="/tai-khoan">Hồ sơ <span className="pill-end" aria-hidden>{(user.email ?? "?")[0].toUpperCase()}</span></Link>
        ) : (
          <Link className="pill" href="/dang-nhap" data-wait={user === undefined ? "" : undefined}>Đăng nhập <span className="pill-end"><ArrowRightIcon aria-hidden /></span></Link>
        )}
      </div>
    </header>
  );
}
