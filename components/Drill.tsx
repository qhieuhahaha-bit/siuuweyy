"use client";
import { CheckIcon, MicrophoneIcon, SpeakerHighIcon, StopIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { tune } from "@/lib/intonation";
import { ruleText, soundText } from "@/lib/ipa";
import { joins, tokens, type Ask } from "@/lib/ipa-drill";
import { listen, micErrors, useCanListen, type Recognition } from "@/lib/listen";
import { samples, take, type Taking } from "@/lib/record";
import { percent, setScore, useScores } from "@/lib/scores";
import { compare, speak, stopSpeaking, toWords } from "@/lib/speech";
import { roleFor, softRole } from "@/lib/voices";
import { Stars } from "./ScoreCard";

const hearWord = (w: string) => speak([{ id: "bai-tap", text: soundText(w), as: softRole }], 0.85);
const hearLine = (show: string) => { const t = ruleText(show); speak([{ id: "bai-tap", text: t, as: roleFor(t) }], 0.9); };
export const mark = (t: string) => t.split("*").map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));
const clean = (w: string) => w.replace(/[*↗↘]/g, "");
type Verdict = { ok: boolean; note: React.ReactNode };

/** Bài luyện 10 câu, máy tự chấm và giữ điểm cao nhất. make tạo đề mới mỗi lần làm. */
export function Drill({ id, title, make, note }: { id: string; title: string; make: (mic: boolean) => Ask[]; note?: string }) {
  const mic = useCanListen();
  const best = percent(useScores()[id]);
  const [asks, setAsks] = useState<Ask[] | null>(null);
  const [i, setI] = useState(0);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const start = () => {
    stopSpeaking();
    setAsks(make(mic));
    setI(0);
    setMarks([]);
    setVerdict(null);
    requestAnimationFrame(() => head.current?.focus({ preventScroll: true }));
  };
  const settle = (v: Verdict) => {
    if (verdict || !asks) return;
    setVerdict(v);
    const all = [...marks, v.ok];
    setMarks(all);
    if (all.length === asks.length) setScore(id, 1, 0, (all.filter(Boolean).length / asks.length) * 100);
  };
  const next = () => {
    stopSpeaking();
    setVerdict(null);
    setI(i + 1);
    requestAnimationFrame(() => head.current?.focus({ preventScroll: true }));
  };
  const right = marks.filter(Boolean).length;
  if (!asks) return (
    <div className="drill">
      <h3>{title}</h3>
      <p>{note ?? "10 câu, máy tự chấm."}{best !== null && <> Điểm cao nhất của bạn: {best}%.</>}</p>
      <div className="controls"><button className="btn" onClick={start}>{best === null ? "Bắt đầu làm bài" : "Làm lại"}</button>{best !== null && <Stars value={best} />}</div>
    </div>
  );
  if (i >= asks.length) {
    const p = Math.round((right / asks.length) * 100);
    return (
      <div className="drill" role="status">
        <h3 ref={head} tabIndex={-1}>Đúng {right} trên {asks.length} câu</h3>
        <Stars value={p} />
        <p>{p >= 90 ? "Rất tốt. Bạn có thể chuyển sang phần khác." : p >= 70 ? "Khá tốt. Làm thêm một lượt để chắc hơn." : "Xem lại phần giải thích và ví dụ rồi thử lại. Mỗi lượt là câu hỏi khác."}</p>
        <div className="controls"><button className="btn" onClick={start}>Làm lượt mới</button></div>
      </div>
    );
  }
  return (
    <div className="drill">
      <h3 ref={head} tabIndex={-1}>Câu {i + 1} trên {asks.length}</h3>
      <ol className="drill-marks" aria-label="Kết quả từng câu">{asks.map((_, n) => <li key={n} data-ok={marks[n]} aria-label={marks[n] === undefined ? `Câu ${n + 1}` : marks[n] ? `Câu ${n + 1} đúng` : `Câu ${n + 1} sai`} />)}</ol>
      <Question key={i} q={asks[i]} done={Boolean(verdict)} settle={settle} />
      <div aria-live="polite">{verdict && <p className="drill-verdict" data-ok={verdict.ok}>{verdict.ok ? <CheckIcon weight="bold" aria-hidden /> : <XIcon weight="bold" aria-hidden />}<span><b>{verdict.ok ? "Đúng." : "Chưa đúng."}</b> {verdict.note}</span></p>}</div>
      {verdict && <div className="controls"><button className="btn" onClick={next}>{i + 1 < asks.length ? "Câu tiếp" : "Xem điểm"}</button></div>}
    </div>
  );
}

type Q<K extends Ask["kind"]> = { q: Extract<Ask, { kind: K }>; done: boolean; settle: (v: Verdict) => void };
function Question({ q, done, settle }: { q: Ask; done: boolean; settle: (v: Verdict) => void }) {
  useEffect(() => stopSpeaking, []);
  switch (q.kind) {
    case "pair": case "has": case "tone": return <Choose q={q} done={done} settle={settle} />;
    case "link": case "soft": case "stress": return <Tap q={q} done={done} settle={settle} />;
    case "fill": return <Fill q={q} done={done} settle={settle} />;
    case "say": return <Say q={q} done={done} settle={settle} />;
    case "tune": return <Turn q={q} done={done} settle={settle} />;
  }
}
const Hear = ({ play, first }: { play: () => void; first?: string }) => <button className="toggle" onClick={play}><SpeakerHighIcon weight="fill" aria-hidden /> {first ?? "Nghe"}</button>;

function Choose({ q, done, settle }: Q<"pair" | "has" | "tone">) {
  const [pick, setPick] = useState<number | null>(null);
  const [heard, setHeard] = useState(false);
  const options = q.kind === "pair" ? q.words : q.kind === "has" ? q.options : ["Lên giọng ↗", "Xuống giọng ↘"];
  const answer = q.kind === "tone" ? (q.up ? 0 : 1) : q.answer;
  const play = () => { setHeard(true); if (q.kind === "pair") hearWord(q.words[q.answer]); else if (q.kind === "tone") hearLine(q.e.show); };
  const choose = (n: number) => {
    if (done) return;
    setPick(n);
    settle({ ok: n === answer, note: q.kind === "pair" ? <>Từ vừa nghe là “{q.words[q.answer]}”.</> : q.kind === "has" ? <>Âm nằm ở phần in đậm: <span lang="en" className="rule-en">{mark(q.show)}</span></> : <><span lang="en">{ruleText(q.e.show)}</span> {q.up ? "Câu hỏi có hoặc không, giọng đi lên." : "Giọng hạ xuống ở cuối câu."}</> });
  };
  const wait = q.kind !== "has" && !heard;
  return (
    <>
      <p>{q.kind === "pair" ? "Nghe rồi chọn từ bạn nghe được." : q.kind === "tone" ? "Nghe câu này. Cuối câu giọng lên hay xuống?" : <>Từ nào có âm <span className="ipa">/{q.ipa}/</span>?</>}</p>
      {q.kind !== "has" && <Hear play={play} first={heard ? "Nghe lại" : "Nghe"} />}
      <div className="drill-options" role="group" aria-label="Các lựa chọn">
        {options.map((o, n) => <button key={o} className="toggle" lang={q.kind === "tone" ? undefined : "en"} disabled={wait} aria-pressed={pick === n} data-right={done && n === answer} data-wrong={done && pick === n && n !== answer} onClick={() => choose(n)}>{o}</button>)}
      </div>
      {q.kind === "has" && done && <div className="controls">{q.options.map((o) => <Hear key={o} first={o} play={() => hearWord(o)} />)}</div>}
    </>
  );
}

/** Bấm vào chỗ nối, vào từ có /t/ mềm, hoặc vào từ được nhấn. */
function Tap({ q, done, settle }: Q<"link" | "soft" | "stress">) {
  const [on, setOn] = useState<number[]>([]);
  const words = tokens(q.e.show);
  const gaps = q.kind === "link";
  const answer = gaps ? joins(q.e.show) : words.flatMap((w, n) => (w.includes("*") ? [n] : []));
  const size = gaps ? words.length - 1 : words.length;
  const flip = (n: number) => !done && setOn(on.includes(n) ? on.filter((x) => x !== n) : [...on, n]);
  const check = () => {
    const wrong = Array.from({ length: size }, (_, n) => n).filter((n) => on.includes(n) !== answer.includes(n)).length;
    // Chọn từ nhấn có thể lệch một từ tùy người nói, nên cho phép sai một chỗ
    const ok = wrong === 0 || (q.kind === "stress" && wrong === 1 && answer.length > 2);
    settle({ ok, note: <>{ok && wrong ? "Lệch một từ. " : ""}Đáp án: <span lang="en" className="rule-en">{mark(q.e.show)}</span></> });
  };
  return (
    <>
      <p>{q.kind === "link" ? <>Bấm vào mọi chỗ nối theo quy tắc “{q.rule.title.toLowerCase()}”.</> : q.kind === "soft" ? "Bấm vào mọi từ có âm /t/ đọc mềm, kể cả /t/ ở cuối từ nối sang nguyên âm sau." : "Bấm vào những từ mang nghĩa, được đọc rõ và cao hơn."}</p>
      <Hear play={() => hearLine(q.e.show)} />
      <p className="drill-line" lang="en">
        {words.map((w, n) => gaps ? (
          <span key={n}>{clean(w)}{n < words.length - 1 && <button aria-pressed={on.includes(n)} data-right={done && answer.includes(n)} data-wrong={done && on.includes(n) && !answer.includes(n)} disabled={done} aria-label={`Chỗ giữa “${clean(w)}” và “${clean(words[n + 1])}”`} onClick={() => flip(n)}>{on.includes(n) || (done && answer.includes(n)) ? "‿" : "·"}</button>}</span>
        ) : <button key={n} className="drill-word" aria-pressed={on.includes(n)} data-right={done && answer.includes(n)} data-wrong={done && on.includes(n) && !answer.includes(n)} disabled={done} onClick={() => flip(n)}>{clean(w)}</button>)}
      </p>
      <p className="vi">{q.e.vi}</p>
      {!done && <button className="btn" disabled={!on.length} onClick={check}>Kiểm tra</button>}
    </>
  );
}

function Fill({ q, done, settle }: Q<"fill">) {
  const [text, setText] = useState("");
  const words = tokens(q.e.show).map(clean);
  const want = `${words[q.at]} ${words[q.at + 1]}`;
  const check = () => settle({ ok: toWords(text).join(" ") === toWords(want).join(" "), note: <>Câu đầy đủ: <span lang="en" className="rule-en">{mark(q.e.show)}</span></> });
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (text.trim() && !done) check(); }}>
      <p>Nghe câu này rồi gõ hai từ bị nối vào nhau.</p>
      <Hear play={() => hearLine(q.e.show)} />
      <p className="drill-line" lang="en">{words.slice(0, q.at).join(" ")} <input aria-label="Hai từ còn thiếu" value={text} disabled={done} onChange={(e) => setText(e.target.value)} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} maxLength={40} /> {words.slice(q.at + 2).join(" ")}</p>
      <p className="vi">{q.e.vi}</p>
      {!done && <button className="btn" disabled={!text.trim()}>Kiểm tra</button>}
    </form>
  );
}

/** Nói vào micro, chấm theo chữ mà trình duyệt nghe được. */
function Say({ q, done, settle }: Q<"say">) {
  const [on, setOn] = useState(false);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const rec = useRef<Recognition | null>(null);
  useEffect(() => () => rec.current?.abort(), []);
  const start = () => {
    if (on) return rec.current?.stop();
    setError("");
    rec.current = listen({
      text: (t) => {
        const w = compare(q.text, t);
        const share = w.filter((x) => x.ok).length / w.length;
        const ok = q.word ? toWords(t).includes(q.text.toLowerCase()) : share >= 0.8;
        if (!ok && tries < 1) { setTries(1); return setError(`Máy nghe thành “${t}”. Bạn còn một lần nữa.`); }
        settle({ ok, note: ok ? (q.word ? "Máy nghe ra đúng từ này." : `Máy nghe đúng ${Math.round(share * 100)}% số từ.`) : `Máy nghe thành “${t}”.` });
      },
      error: setError,
      end: () => setOn(false),
    });
    setOn(Boolean(rec.current));
  };
  return (
    <>
      <p>{q.word ? "Nghe rồi đọc to từ này." : "Nghe rồi nói liền cả câu."}</p>
      <p className="drill-line" lang="en">{mark(q.show)}</p>
      <div className="controls">
        <Hear play={() => (q.word ? hearWord(q.text) : hearLine(q.show))} />
        {!done && <button className="btn" onClick={start}>{on ? <StopIcon weight="fill" aria-hidden /> : <MicrophoneIcon weight="fill" aria-hidden />} {on ? "Đang nghe" : "Nói vào micro"}</button>}
        {!done && <button className="link" onClick={() => settle({ ok: false, note: "Bạn đã bỏ qua câu này." })}>Bỏ qua</button>}
      </div>
      {!done && error && <p className="notice" role="alert">{error}</p>}
      {!q.word && <p className="small">Máy chấm theo các từ nghe được, chưa đo riêng chỗ nối.</p>}
    </>
  );
}

/** Nói một câu, đo cao độ cuối câu ngay trên máy. */
function Turn({ q, done, settle }: Q<"tune">) {
  const [phase, setPhase] = useState<"idle" | "wait" | "on">("idle");
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const taking = useRef<Taking | null>(null);
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => { live.current = false; taking.current?.cancel(); };
  }, []);
  const start = async () => {
    if (phase === "on") return taking.current?.stop();
    setError("");
    stopSpeaking();
    setPhase("wait");
    try {
      const t = await take(8);
      if (!live.current) return t.cancel();
      taking.current = t;
      setPhase("on");
      const blob = await t.done;
      const x = blob && tune(await samples(await blob.arrayBuffer()));
      if (!live.current) return;
      setPhase("idle");
      if (!x) return setError("Chưa nghe rõ giọng bạn. Hãy nói to hơn và gần micro hơn.");
      const ok = q.up ? x.end > 0.5 : x.end < 0.3; // mức tách được các bản thu mẫu lên giọng và xuống giọng
      const did = x.end > 0.5 ? "đi lên" : x.end < (q.up ? -0.5 : 0.3) ? "đi xuống" : "gần như ngang";
      if (!ok && tries < 1) { setTries(1); return setError(`Cuối câu giọng bạn ${did}. Thử lại một lần nữa.`); }
      settle({ ok, note: `Cuối câu giọng bạn ${did}, câu này cần ${q.up ? "đi lên" : "đi xuống"}.` });
    } catch (e) {
      if (!live.current) return;
      setPhase("idle");
      setError(e instanceof DOMException && e.name === "NotAllowedError" ? micErrors["not-allowed"] : e instanceof DOMException && e.name === "NotFoundError" ? micErrors["audio-capture"] : "Chưa ghi âm được. Hãy thử lại.");
    }
  };
  return (
    <>
      <p>Nói câu này, {q.up ? "nâng giọng" : "hạ giọng"} ở cuối câu.</p>
      <p className="drill-line" lang="en">{ruleText(q.e.show)} {q.up ? "↗" : "↘"}</p>
      <p className="vi">{q.e.vi}</p>
      <div className="controls">
        <Hear play={() => hearLine(q.e.show)} />
        {!done && <button className="btn" disabled={phase === "wait"} onClick={start}>{phase === "on" ? <StopIcon weight="fill" aria-hidden /> : <MicrophoneIcon weight="fill" aria-hidden />} {phase === "on" ? "Đang ghi, nói đi" : phase === "wait" ? "Chuẩn bị" : "Nói vào micro"}</button>}
        {!done && phase === "idle" && <button className="link" onClick={() => settle({ ok: false, note: "Bạn đã bỏ qua câu này." })}>Bỏ qua</button>}
      </div>
      {!done && error && <p className="notice" role="alert">{error}</p>}
    </>
  );
}
