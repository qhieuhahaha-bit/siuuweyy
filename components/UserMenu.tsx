"use client";
import { ChartLineUpIcon, EnvelopeSimpleIcon, GearSixIcon, GlobeSimpleIcon, SignOutIcon } from "@phosphor-icons/react";
import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { faceOf, useProfile } from "@/lib/profile";
import { signOut } from "@/lib/sign-out";
import { Face } from "./Face";
import { LangPicker } from "./LangPicker";

/** Nút Hồ sơ. Bấm thì mở trang hồ sơ; rê chuột hoặc dùng phím Tab thì hiện bảng nhanh. */
export function UserMenu({ user }: { user: User }) {
  const path = usePathname();
  const router = useRouter();
  const { data } = useProfile();
  const { name, photo } = faceOf(user, data);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [leaving, setLeaving] = useState(false);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pill = useRef<HTMLAnchorElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => () => clearTimeout(wait.current), []);
  const show = (on: boolean, ms: number) => {
    clearTimeout(wait.current);
    wait.current = setTimeout(() => setOpen(on), ms);
  };
  const leave = async () => {
    setLeaving(true);
    const problem = await signOut();
    if (problem) {
      setError(problem);
      setLeaving(false);
    } else router.replace("/");
  };
  return (
    <div className="user-menu"
      onPointerEnter={(e) => e.pointerType === "mouse" && show(true, 60)}
      onPointerLeave={(e) => e.pointerType === "mouse" && !(document.activeElement instanceof HTMLSelectElement && e.currentTarget.contains(document.activeElement)) && show(false, 220)}
      onFocus={(e) => e.target.matches(":focus-visible") && show(true, 0)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && show(false, 0)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        pill.current?.focus();
        show(false, 0);
      }}>
      <Link ref={pill} className="pill" href="/ho-so" aria-current={path === "/ho-so" ? "page" : undefined} onClick={() => show(false, 0)}>Hồ sơ <span className="pill-end"><Face name={name} photo={photo} /></span></Link>
      {open && (
        <div className="user-card">
          <Link className="user-id" href="/ho-so">
            <Face name={name} photo={photo} />
            <strong>{name}</strong>
            <span title={user.email}>{user.email}</span>
          </Link>
          <ul>
            <li><Link href="/ho-so#cai-dat"><GearSixIcon aria-hidden /> Cài đặt</Link></li>
            <li><Link href="/tai-khoan"><ChartLineUpIcon aria-hidden /> Việc học của bạn</Link></li>
            <li><div><GlobeSimpleIcon aria-hidden /> Ngôn ngữ <LangPicker /></div></li>
            <li><Link href="/lien-he"><EnvelopeSimpleIcon aria-hidden /> Liên hệ</Link></li>
            <li><button className="leave" onClick={leave} disabled={leaving}><SignOutIcon aria-hidden /> {leaving ? "Đang đăng xuất" : "Đăng xuất"}</button></li>
          </ul>
          {error && <p className="notice notice-error" role="alert">{error}</p>}
        </div>
      )}
    </div>
  );
}
