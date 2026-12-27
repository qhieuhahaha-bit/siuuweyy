"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authMessage, useUser } from "@/lib/auth";
import type { LessonRef } from "@/lib/curriculum";
import { useDone } from "@/lib/progress";
import { supabase } from "@/lib/supabase/client";
import { authReady } from "@/lib/supabase/config";

export function Account({ ready, saved }: { ready: LessonRef[]; saved: boolean }) {
  const router = useRouter();
  const user = useUser();
  const done = useDone();
  const [error, setError] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    if (user) void supabase()!.rpc("is_admin").then(({ data }) => setAdmin(data === true));
  }, [user]);
  useEffect(() => {
    if (authReady && user === null) router.replace(leaving ? "/" : "/dang-nhap");
  }, [user, router, leaving]);

  if (!authReady) return <p className="notice">Website chưa bật đăng nhập.</p>;
  if (!user) return <p className="lead" role="status">Đang mở tài khoản.</p>;

  const finished = ready.filter((l) => done.includes(l.slug)).length;
  const next = ready.find((l) => !done.includes(l.slug));
  const signOut = async () => {
    setLeaving(true);
    const { error } = await supabase()!.auth.signOut({ scope: "local" });
    if (error) {
      setError(authMessage(error));
      setLeaving(false);
    }
  };

  return (
    <>
      <p className="lead">{user.email}</p>
      {saved && <p className="notice" role="status">Đã lưu mật khẩu mới.</p>}
      <p className="account-count">Đã học {finished} trên {ready.length} bài đang có</p>
      <div className="controls">
        {next ? <Link className="btn" href={`/bai-hoc/${next.slug}`}>Học bài: {next.title}</Link> : <Link className="btn" href="/lo-trinh">Xem lộ trình</Link>}
        <button className="toggle" onClick={signOut} disabled={leaving}>{leaving ? "Đang đăng xuất" : "Đăng xuất"}</button>
      </div>
      {admin && <Link className="link" href="/quan-tri">Mở trang quản trị</Link>}
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      <p className="small">Tiến độ được lưu theo tài khoản, nên bạn học tiếp được trên máy khác.</p>
    </>
  );
}
