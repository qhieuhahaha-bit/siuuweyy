"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authMessage, useUser } from "@/lib/auth";
import type { Stage } from "@/lib/curriculum";
import { pictureOf } from "@/lib/pictures";
import { useDone } from "@/lib/progress";
import { supabase } from "@/lib/supabase/client";
import { authReady } from "@/lib/supabase/config";
import { today, useMemory } from "@/lib/words";
import { TodayCard } from "./MyPlan";

/** Trang cá nhân. Khách cũng xem được tiến độ đang lưu trên trình duyệt. */
export function Account({ stages, saved }: { stages: Stage[]; saved: boolean }) {
  const router = useRouter();
  const user = useUser();
  const done = useDone();
  const memory = useMemory();
  const [error, setError] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    if (user) void supabase()!.rpc("is_admin").then(({ data }) => setAdmin(data === true));
    else setAdmin(false);
  }, [user]);

  const lessons = stages.flatMap((s) => s.units).flatMap((u) => u.lessons);
  const next = lessons.find((l) => !done.includes(l.slug));
  const pic = next && pictureOf(next.slug);
  const learned = Object.keys(memory);
  const known = learned.filter((w) => memory[w][0] > 0).length;
  const due = learned.filter((w) => memory[w][1] <= today()).length;
  const signOut = async () => {
    setLeaving(true);
    const { error } = await supabase()!.auth.signOut({ scope: "local" });
    if (error) {
      setError(authMessage(error));
      setLeaving(false);
    } else router.replace("/");
  };

  return (
    <>
      <p className="lead">{user ? user.email : "Tiến độ đang được lưu trên trình duyệt này."}</p>
      {saved && <p className="notice" role="status">Đã lưu mật khẩu mới.</p>}

      <TodayCard stages={stages} />

      <section className="next-up" aria-labelledby="bai-tiep">
        {pic && <img className="scene" src={pic.src} alt={pic.alt} width={1200} height={675} />}
        <div>
          <h2 id="bai-tiep">{next ? next.title : "Bạn đã học hết các bài"}</h2>
          <p className="lead">{next ? (done.length ? "Bài tiếp theo của bạn." : "Bài đầu tiên của bạn.") : "Ôn lại từ vựng hoặc luyện nói để nhớ lâu hơn."}</p>
          <Link className="btn" href={next ? `/bai-hoc/${next.slug}` : "/luyen-noi"}>{next ? "Học bài này" : "Luyện nói"}</Link>
        </div>
      </section>

      <section className="my-progress" aria-labelledby="tien-do">
        <h2 id="tien-do">Tiến độ</h2>
        <Link className="link" href="/lo-trinh/tien-do">Xem chuỗi ngày học và thời gian học</Link>
        <ul>
          {stages.map((s) => {
            const list = s.units.flatMap((u) => u.lessons);
            const n = list.filter((l) => done.includes(l.slug)).length;
            return (
              <li key={s.id}>
                <p><span>{s.name}</span><span>{n} trên {list.length} bài</span></p>
                <progress className={`bar bar-${s.id}`} value={n} max={list.length || 1} aria-label={`${s.name}: ${n} trên ${list.length} bài`} />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="my-words" aria-labelledby="tu-vung">
        <h2 id="tu-vung">Từ vựng</h2>
        <p className="lead">{learned.length ? `Bạn đã học ${learned.length} từ, đang nhớ ${known} từ. ${due ? `Hôm nay có ${due} từ cần ôn.` : "Hôm nay chưa có từ nào cần ôn."}` : "Bạn chưa học từ nào bằng thẻ lật."}</p>
        <div className="controls">
          <Link className="toggle" href={due ? "/on-tap" : "/tu-vung"}>{due ? "Ôn từ hôm nay" : "Chọn bộ từ"}</Link>
          <Link className="link" href="/luyen-noi">Luyện nói</Link>
        </div>
      </section>

      {authReady && user === null && (
        <section className="my-words">
          <h2>Tài khoản</h2>
          <p className="lead">Đăng nhập để giữ tiến độ và học tiếp trên máy khác.</p>
          <div className="controls"><Link className="btn" href="/dang-nhap?tiep=/tai-khoan">Đăng nhập</Link><Link className="toggle" href="/dang-ky?tiep=/tai-khoan">Tạo tài khoản</Link></div>
        </section>
      )}
      {user && (
        <section className="my-words">
          <h2>Tài khoản</h2>
          <p className="small">Tiến độ được lưu theo tài khoản, nên bạn học tiếp được trên máy khác.</p>
          <div className="controls">
            <button className="toggle" onClick={signOut} disabled={leaving}>{leaving ? "Đang đăng xuất" : "Đăng xuất"}</button>
            {admin && <Link className="link" href="/quan-tri">Mở trang quản trị</Link>}
          </div>
          {error && <p className="notice notice-error" role="alert">{error}</p>}
        </section>
      )}
    </>
  );
}
