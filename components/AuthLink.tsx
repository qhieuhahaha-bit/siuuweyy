"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useUser } from "@/lib/auth";
import { watchProgress } from "@/lib/progress";
import { authReady } from "@/lib/supabase/config";

export function AuthLink() {
  const user = useUser();
  useEffect(watchProgress, []);
  if (!authReady) return null;
  return user ? <Link href="/tai-khoan">Tài khoản</Link> : <Link href="/dang-nhap">Đăng nhập</Link>;
}
