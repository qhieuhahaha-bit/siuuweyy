"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { practices } from "@/lib/practice";

/** Các phần luyện tập, dùng chung một hàng thẻ. */
export function PracticeTabs() {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (on) nav.current!.scrollLeft = on.offsetLeft - nav.current!.offsetLeft - 48;
  }, []);
  return (
    <nav className="steps" aria-label="Các phần luyện tập" ref={nav}>
      {practices.map((p) => <Link key={p.href} href={p.href} aria-current={path === p.href ? "page" : undefined}>{p.tab}</Link>)}
    </nav>
  );
}
