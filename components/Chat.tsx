"use client";
import { PaperPlaneRightIcon, SpeakerHighIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useUser } from "@/lib/auth";
import { dailyLimit, maxLength, scenes, type Turn } from "@/lib/chat";
import { speak, stopSpeaking } from "@/lib/speech";
import { roleFor } from "@/lib/voices";

const english = (t: string) => t.split(/\n?\s*Sửa câu:/)[0].trim();

export function Chat({ ready }: { ready: boolean }) {
  const user = useUser();
  const [adult, setAdult] = useState(false);
  const [scene, setScene] = useState<(typeof scenes)[number] | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [left, setLeft] = useState<number | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  useEffect(() => stopSpeaking, []);
  useEffect(() => {
    if (turns.length > 1) end.current?.scrollIntoView({ block: "nearest" });
  }, [turns, busy]);

  if (!ready) return (
    <>
      <p className="notice">Phần trò chuyện chưa được bật. Trong lúc chờ, bạn có thể luyện nói với micro trong từng bài học.</p>
      <Link className="btn" href="/lo-trinh">Mở lộ trình</Link>
    </>
  );
  if (user === undefined) return <p className="lead" role="status">Đang kiểm tra tài khoản.</p>;
  if (!user) return (
    <>
      <p>Mỗi tài khoản có {dailyLimit} lượt trò chuyện miễn phí mỗi ngày.</p>
      <Link className="btn" href="/dang-nhap?tiep=/giao-tiep-ai">Đăng nhập để trò chuyện</Link>
    </>
  );
  if (!scene) return (
    <div className="chat">
      <p className="notice">Tin nhắn được gửi tới Google Gemini để tạo câu trả lời, và Google có thể dùng nội dung đó để cải thiện dịch vụ. Đừng viết thông tin riêng tư. Google yêu cầu người dùng từ 18 tuổi trở lên.</p>
      <label className="check"><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} /> Tôi từ 18 tuổi trở lên và đồng ý gửi tin nhắn tới Google Gemini</label>
      <h2>Chọn tình huống</h2>
      <div className="controls">
        {scenes.map((s) => <button key={s.id} className="toggle" disabled={!adult} onClick={() => { setScene(s); setTurns([{ role: "model", text: s.open }]); requestAnimationFrame(() => input.current?.focus()); }}>{s.vi}</button>)}
      </div>
    </div>
  );

  const send = async () => {
    const message = text.trim();
    if (!message || busy) return;
    const next: Turn[] = [...turns, { role: "user", text: message }];
    setTurns(next);
    setText("");
    setError("");
    setBusy(true);
    try {
      const r = await fetch("/api/tro-chuyen", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ scene: scene.id, turns: next.slice(-40) }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      setTurns([...next, { role: "model", text: data.text }]);
      setLeft(data.left);
    } catch (e) {
      // Trả lại tin nhắn để người học gửi lại được
      setTurns(turns);
      setText(message);
      setError(e instanceof Error && e.message && !(e instanceof TypeError) && !(e instanceof SyntaxError) ? e.message : "Không kết nối được. Kiểm tra mạng rồi thử lại.");
    }
    setBusy(false);
    input.current?.focus();
  };
  return (
    <div className="chat">
      <h2>{scene.vi}</h2>
      <ol className="bubbles" aria-live="polite">
        {turns.map((t, i) => (
          <li key={i} className={t.role === "user" ? "bubble bubble-me" : "bubble"}>
            <span className="sr">{t.role === "user" ? "Bạn: " : "AI: "}</span>{t.text}
            {t.role === "model" && <div><button className="link plain" onClick={() => speak([{ id: `ai${i}`, text: english(t.text), as: roleFor(scene.id) }], 0.9)}><SpeakerHighIcon aria-hidden /> Nghe</button></div>}
          </li>
        ))}
        {busy && <li className="bubble">AI đang viết</li>}
      </ol>
      <div ref={end} />
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      <form className="chat-form" onSubmit={(e) => { e.preventDefault(); void send(); }}>
        <div className="field">
          <label htmlFor="tin-nhan">Tin nhắn của bạn</label>
          <textarea id="tin-nhan" ref={input} rows={2} maxLength={maxLength} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(); } }} />
        </div>
        <div className="controls">
          <button className="btn" disabled={busy}><PaperPlaneRightIcon weight="fill" aria-hidden /> Gửi</button>
          <button type="button" className="toggle" disabled={busy} onClick={() => { stopSpeaking(); setScene(null); setError(""); }}>Đổi tình huống</button>
          {left !== null && <span className="count">Còn {left} lượt hôm nay</span>}
        </div>
      </form>
      <p className="small">AI có thể sai. Khi thấy lạ, hãy tra lại từ điển.</p>
    </div>
  );
}
