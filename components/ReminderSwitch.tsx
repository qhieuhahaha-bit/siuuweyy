"use client";
import { BellRingingIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useUser } from "@/lib/auth";
import { useLang } from "@/lib/lang";
import { supabase } from "@/lib/supabase/client";

/** Bật hoặc tắt thư nhắc giữ chuỗi. ready: máy chủ đã có khóa gửi thư. */
export function ReminderSwitch({ ready }: { ready: boolean }) {
  const user = useUser();
  const lang = useLang();
  const id = user?.id;
  const [on, setOn] = useState<boolean>();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!id || !ready) return;
    let live = true;
    supabase()!.from("study_reminder").select("enabled").maybeSingle().then(({ data, error }) => {
      if (!live) return;
      setFailed(!!error);
      if (!error) setOn(!!data?.enabled);
    });
    return () => void (live = false);
  }, [id, ready]);
  const save = async (next: boolean) => {
    setBusy(true);
    setNote("");
    const { error } = await supabase()!.from("study_reminder").upsert({ enabled: next, lang }, { onConflict: "user_id" });
    setBusy(false);
    if (error) return setNote("Chưa lưu được. Kiểm tra mạng rồi thử lại.");
    setOn(next);
    setNote(next ? "Đã bật nhắc học." : "Đã tắt nhắc học.");
  };
  const off = !ready || failed;
  return (
    <div className="remind" id="nhac-hoc">
      <BellRingingIcon aria-hidden />
      <div>
        <h3 id="nhac-ten">Nhắc giữ chuỗi qua email</h3>
        <p id="nhac-mo-ta">{off ? "Phần nhắc qua email chưa được bật trên website." : "Nếu khoảng 20 giờ (giờ Việt Nam) mà hôm đó bạn chưa học, website gửi một email nhắc. Ngày nghỉ trong lịch học thì không gửi."}</p>
        {!off && user === null && <Link className="link" href="/dang-nhap?tiep=/tai-khoan">Đăng nhập để bật nhắc học</Link>}
        <p className="small" role="status">{note}</p>
      </div>
      {!off && user && <button className="switch" role="switch" aria-checked={!!on} aria-labelledby="nhac-ten" aria-describedby="nhac-mo-ta" disabled={busy || on === undefined} onClick={() => void save(!on)}><i /></button>}
    </div>
  );
}
