"use client";
import { AirplaneTiltIcon, BedIcon, BriefcaseIcon, ChatsCircleIcon, CoffeeIcon, HandWavingIcon, LightbulbIcon, MapPinIcon, MicrophoneIcon, PaperPlaneRightIcon, SpeakerHighIcon, StopIcon, TShirtIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useUser } from "@/lib/auth";
import { getLang } from "@/lib/lang";
import { dailyLimit, levels, maxLength, scenes, shownSoFar, splitReply, startsWithLabel, type Turn } from "@/lib/chat";
import { listen, useCanListen, type Listening } from "@/lib/listen";
import { finishTask, usePlan } from "@/lib/plan-store";
import { speak, stopSpeaking, useSpeakingId } from "@/lib/speech";
import { roleFor } from "@/lib/voices";

type Scene = (typeof scenes)[number];
const icons: Record<Scene["id"], typeof CoffeeIcon> = {
  "quan-ca-phe": CoffeeIcon, "san-bay": AirplaneTiltIcon, "khach-san": BedIcon, "phong-van": BriefcaseIcon,
  "lam-quen": HandWavingIcon, "hoi-duong": MapPinIcon, "mua-sam": TShirtIcon, "tu-do": ChatsCircleIcon,
};

export function Chat({ ready }: { ready: boolean }) {
  const user = useUser();
  const plan = usePlan();
  const canListen = useCanListen();
  const speaking = useSpeakingId();
  const [adult, setAdult] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [scene, setScene] = useState<Scene>(scenes[0]);
  const [picked, setPicked] = useState<(typeof levels)[number]["id"] | null>(null);
  const [talks, setTalks] = useState<Record<string, Turn[]>>({}); // mỗi tình huống giữ cuộc trò chuyện riêng
  const [text, setText] = useState("");
  const [hint, setHint] = useState(false);
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [left, setLeft] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const rec = useRef<Listening | null>(null);
  const spoken = useRef(false);
  const level = picked ?? plan?.answers.level ?? "shallow";
  const turns: Turn[] = talks[scene.id] ?? [{ role: "model", text: scene.open }];
  const tip = turns.length === 1 ? scene.hint : splitReply(turns.at(-1)!.text).hint;
  const Icon = icons[scene.id];
  const open = ready && Boolean(user) && agreed;

  useEffect(() => () => {
    rec.current?.abort();
    stopSpeaking();
  }, []);
  useEffect(() => {
    if (open) void fetch("/api/tro-chuyen").catch(() => {});
  }, [open]);
  const size = turns.at(-1)!.text.length;
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [turns.length, size, busy, scene]);

  const read = (say: string, n: number) => speak([{ id: `ai${n}`, text: say, as: roleFor(scene.id), live: say !== scene.open }], 0.9);
  const choose = (s: Scene) => {
    if (s.id === scene.id) return;
    rec.current?.abort();
    stopSpeaking();
    setScene(s);
    setText("");
    setHint(false);
    setError("");
    spoken.current = false;
  };
  const mic = () => {
    if (listening) return rec.current?.stop();
    setError("");
    const before = text.trim();
    rec.current = listen({
      live: true,
      text: (t) => {
        spoken.current = true;
        setText(`${before} ${t}`.trim().slice(0, maxLength));
      },
      error: setError,
      end: () => {
        setListening(false);
        // Trên điện thoại, đưa con trỏ vào ô chữ sẽ bật bàn phím che mất nút micro
        if (matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
      },
    });
    setListening(Boolean(rec.current));
  };
  const send = async () => {
    const message = text.trim();
    if (!message || busy || listening) return;
    rec.current?.abort();
    const next: Turn[] = [...turns, { role: "user", text: message }];
    const aloud = spoken.current;
    spoken.current = false;
    setTalks((t) => ({ ...t, [scene.id]: next }));
    setText("");
    setHint(false);
    setError("");
    setBusy(true);
    stopSpeaking();
    try {
      const r = await fetch("/api/tro-chuyen", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ scene: scene.id, level, lang: getLang(), turns: next.slice(-40) }) });
      if (!r.ok || !r.body) throw new Error((await r.json()).error);
      setLeft(Number(r.headers.get("x-left")));
      const reader = r.body.getReader();
      const decoder = new TextDecoder();
      let got = "";
      let voiced = false;
      const show = (reply: string) => setTalks((t) => ({ ...t, [scene.id]: [...next, { role: "model", text: reply }] }));
      for (;;) {
        const { done, value } = await reader.read();
        got += done ? decoder.decode() : decoder.decode(value, { stream: true });
        const so = splitReply(got);
        // Người học vừa nói thì AI cũng trả lời thành tiếng, đọc ngay khi phần lời thoại đã đủ
        if (aloud && !voiced && so.say && (done || (!startsWithLabel(got) && (so.fix || so.hint))) && input.current) {
          voiced = true;
          void read(so.say, next.length);
        }
        if (done) break;
        if (shownSoFar(got).trim()) show(shownSoFar(got).trimStart().slice(0, 2000));
      }
      if (!got.trim()) throw new Error("AI không trả lời được lần này. Hãy thử lại.");
      show(got.trim().slice(0, 2000));
      if (next.filter((x) => x.role === "user").length === 5) finishTask("a"); // trò chuyện đủ năm lượt
    } catch (e) {
      stopSpeaking();
      // Trả lại tin nhắn để người học gửi lại được
      setTalks((t) => ({ ...t, [scene.id]: turns }));
      setText(message);
      spoken.current = aloud;
      setError(e instanceof Error && e.message && !(e instanceof TypeError) && !(e instanceof SyntaxError) ? e.message : "Không kết nối được. Kiểm tra mạng rồi thử lại.");
    }
    setBusy(false);
    input.current?.focus({ preventScroll: true });
  };

  return (
    <div className="talk">
      <section className="talk-side" aria-labelledby="tinh-huong">
        <h2 id="tinh-huong">Tình huống</h2>
        <div className="scene-list">
          {scenes.map((s) => <button key={s.id} aria-pressed={s.id === scene.id} disabled={busy} onClick={() => choose(s)}>{s.vi}</button>)}
        </div>
        <div className="talk-level" role="group" aria-labelledby="trinh-do">
          <p id="trinh-do">Trình độ</p>
          {levels.map((l) => <button key={l.id} className="toggle" aria-pressed={l.id === level} onClick={() => setPicked(l.id)}>{l.vi}</button>)}
        </div>
      </section>

      <section className="talk-main" aria-labelledby="hoi-thoai-ai">
        <div className="talk-head">
          <Icon aria-hidden />
          <div>
            <h2 id="hoi-thoai-ai">{scene.vi}</h2>
            <p className="small">Hội thoại với AI</p>
          </div>
        </div>
        <ol className="bubbles" ref={list} aria-live="polite" aria-busy={busy} tabIndex={0} aria-label="Cuộc trò chuyện">
          {turns.map((t, i) => {
            const { say, fix } = t.role === "model" ? splitReply(t.text) : { say: t.text, fix: "" };
            return (
              <li key={`${scene.id}${i}`} className={t.role === "user" ? "bubble bubble-me" : "bubble"}>
                <span className="sr">{t.role === "user" ? "Bạn: " : "AI: "}</span><span lang={t.role === "model" ? "en" : undefined}>{say}</span>
                {fix && <p className="fix"><strong>Sửa câu:</strong> {fix}</p>}
                {t.role === "model" && say && !(busy && i === turns.length - 1) && <div><button className="link plain" onClick={() => (speaking === `ai${i}` ? stopSpeaking() : read(say, i))}>{speaking === `ai${i}` ? <><StopIcon weight="fill" aria-hidden /> Dừng</> : <><SpeakerHighIcon aria-hidden /> Nghe</>}</button></div>}
              </li>
            );
          })}
          {busy && turns.at(-1)!.role === "user" && <li className="bubble">AI đang viết</li>}
        </ol>

        {tip && !busy && (
          <div className="talk-hint">
            <button className="toggle" aria-expanded={hint} onClick={() => setHint(!hint)}><LightbulbIcon aria-hidden /> Gợi ý câu trả lời</button>
            {hint && <p lang="en">{tip}</p>}
            {hint && open && <button className="link plain" onClick={() => { setText(tip); spoken.current = false; input.current?.focus(); }}>Dùng câu này</button>}
          </div>
        )}

        {!ready ? (
          <div className="chat-form">
            <p className="notice">Phần trò chuyện chưa được bật. Trong lúc chờ, bạn có thể luyện nói với micro theo câu mẫu.</p>
            <div className="controls"><Link className="btn" href="/luyen-noi">Luyện nói theo câu mẫu</Link></div>
          </div>
        ) : user === undefined ? <p role="status">Đang kiểm tra tài khoản.</p> : !user ? (
          <div className="chat-form">
            <p>Mỗi tài khoản có {dailyLimit} lượt trò chuyện miễn phí mỗi ngày.</p>
            <div className="controls"><Link className="btn" href="/dang-nhap?tiep=/giao-tiep-ai">Đăng nhập để trò chuyện</Link></div>
          </div>
        ) : !agreed ? (
          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); setAgreed(true); requestAnimationFrame(() => input.current?.focus()); }}>
            <p className="notice">Tin nhắn được gửi tới Google Gemini để tạo câu trả lời, và Google có thể dùng nội dung đó để cải thiện dịch vụ. Đừng viết thông tin riêng tư. Google yêu cầu người dùng từ 18 tuổi trở lên.</p>
            <label className="check"><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} /> Tôi từ 18 tuổi trở lên và đồng ý gửi tin nhắn tới Google Gemini</label>
            <div className="controls"><button className="btn" disabled={!adult}>Bắt đầu trò chuyện</button></div>
          </form>
        ) : (
          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); void send(); }}>
            {error && <p className="notice notice-error" role="alert">{error}</p>}
            <div className="talk-write">
              <div className="field">
                <label htmlFor="tin-nhan">Câu trả lời của bạn</label>
                <textarea id="tin-nhan" ref={input} rows={1} maxLength={maxLength} readOnly={listening} placeholder={canListen ? "Gõ hoặc nói" : "Gõ ở đây"} value={text} onChange={(e) => { rec.current?.abort(); setText(e.target.value); if (!e.target.value) spoken.current = false; }} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(); } }} />
              </div>
              <button type="button" className="mic" data-on={listening} disabled={!canListen || busy} onClick={mic} aria-label={listening ? "Dừng nói" : "Nói bằng micro"}>{listening ? <StopIcon weight="fill" aria-hidden /> : <MicrophoneIcon aria-hidden />}</button>
              <button disabled={busy || listening || !text.trim()} aria-label="Gửi"><PaperPlaneRightIcon weight="fill" aria-hidden /></button>
            </div>
            <p className="small" role="status">{listening ? "Đang nghe. Nói xong, bấm nút vuông để dừng, xem lại chữ rồi bấm gửi." : left !== null ? left > dailyLimit ? "Bạn không bị giới hạn lượt." : `Còn ${left} lượt hôm nay.` : ""}</p>
            <p className="small">{canListen ? "Tùy trình duyệt, giọng nói có thể được gửi tới dịch vụ nhận giọng nói của hãng đó." : "Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy dùng Chrome hoặc Edge để nói, hoặc gõ chữ."} AI có thể sai. Khi thấy lạ, hãy tra lại từ điển.</p>
          </form>
        )}
      </section>
    </div>
  );
}
