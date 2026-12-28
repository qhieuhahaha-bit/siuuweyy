"use client";
import { ArrowsClockwiseIcon, BooksIcon, BarbellIcon, ChatsCircleIcon, HouseIcon, PathIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isPractice } from "@/lib/practice";
import { Glider } from "./Glider";

const items = [
  { href: "/", label: "Trang chủ", icon: HouseIcon, on: (p: string) => p === "/" },
  { href: "/lo-trinh", label: "Lộ trình", icon: PathIcon, on: (p: string) => p.startsWith("/lo-trinh") || p.startsWith("/bai-hoc") },
  { href: "/luyen-tap", label: "Luyện tập", icon: BarbellIcon, on: isPractice },
  { href: "/tu-vung", label: "Từ vựng", icon: BooksIcon, on: (p: string) => p.startsWith("/tu-vung") },
  { href: "/on-tap", label: "Ôn tập", icon: ArrowsClockwiseIcon, on: (p: string) => p === "/on-tap" },
  { href: "/giao-tiep-ai", label: "Nói với AI", full: "Giao tiếp với AI", icon: ChatsCircleIcon, on: (p: string) => p === "/giao-tiep-ai" },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <nav className="side" aria-label="Công cụ học">
      <Glider target="[aria-current] .side-icon" at={path} />
      <ul>
        {items.map(({ href, label, full, icon: Icon, on }) => (
          <li key={href}>
            <Link href={href} title={full} aria-current={on(path) ? "page" : undefined}>
              <span className="side-icon"><Icon weight={on(path) ? "fill" : "regular"} aria-hidden /></span>
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
