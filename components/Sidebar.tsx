"use client";
import { ArrowsClockwiseIcon, BooksIcon, ChatsCircleIcon, HouseIcon, PathIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AuthLink } from "./AuthLink";

const items = [
  { href: "/", label: "Trang chủ", icon: HouseIcon, on: (p: string) => p === "/" },
  { href: "/lo-trinh", label: "Lộ trình", icon: PathIcon, on: (p: string) => p === "/lo-trinh" || p.startsWith("/bai-hoc") },
  { href: "/tu-vung", label: "Từ vựng", icon: BooksIcon, on: (p: string) => p.startsWith("/tu-vung") },
  { href: "/on-tap", label: "Ôn tập", icon: ArrowsClockwiseIcon, on: (p: string) => p === "/on-tap" },
  { href: "/giao-tiep-ai", label: "Giao tiếp với AI", short: "Nói với AI", icon: ChatsCircleIcon, on: (p: string) => p === "/giao-tiep-ai" },
];

export function Sidebar({ name }: { name: string }) {
  const path = usePathname();
  return (
    <div className="side">
      <Link href="/" className="brand">{name}</Link>
      <nav aria-label="Chính">
        <ul>
          {items.map(({ href, label, short, icon: Icon, on }) => (
            <li key={href}>
              <Link href={href} aria-label={label} aria-current={on(path) ? "page" : undefined}>
                <span className="side-icon"><Icon weight={on(path) ? "fill" : "regular"} aria-hidden /></span>
                <span className={short ? "long" : undefined}>{label}</span>
                {short && <span className="short">{short}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="side-account"><AuthLink /></div>
    </div>
  );
}
