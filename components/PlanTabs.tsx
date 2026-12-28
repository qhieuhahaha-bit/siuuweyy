"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [["/lo-trinh/cua-toi", "Lịch học"], ["/lo-trinh/tien-do", "Tiến độ"]];
export function PlanTabs() {
  const path = usePathname();
  return <nav className="steps auth-tabs plan-tabs" aria-label="Lộ trình cá nhân">{tabs.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}</nav>;
}
