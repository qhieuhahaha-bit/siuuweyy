"use client";
import { MicrophoneIcon, RecordIcon, SpeakerHighIcon, StopIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { LessonContent } from "@/lib/lessons";
import { listen as startListening, micErrors, useCanListen, type Listening } from "@/lib/listen";
import { compare, ripple, speak, stopSpeaking } from "@/lib/speech";
import { speakRole } from "@/lib/voices";

export function Speaking({ lines }: { lines: LessonContent["speak"] }) {
  const supported = useCanListen();
  const [i, setI] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [error, setError] = useState("");
  const rec = useRef<Listening | null>(null);
  useEffect(() => () => rec.current?.abort(), []);
  const line = lines[i];
  const words = heard ? compare(line.en, heard) : [];
  const ok = words.filter((w) => w.ok).length;

  const listen = () => {
    if (listening) return rec.current?.stop();
    setHeard("");
    setError("");
    rec.current = startListening({ text: (t) => { setHeard(t); ripple(); }, error: setError, end: () => setListening(false) });
    setListening(Boolean(rec.current));
  };
  const pick = (n: number) => {
    rec.current?.abort();
    setI(n);
    setHeard("");
    setError("");
  };

  return (
    <div className="speaking">
      <p className="say" lang="en">{line.en}</p>
      <p className="vi">{line.vi}</p>
      <div className="speak-row">
        <button className="toggle" onClick={() => speak([{ id: "speak", text: line.en, as: speakRole(i) }])}><SpeakerHighIcon aria-hidden /> Nghe mẫu</button>
        <button className="disc disc-inline" data-on={listening} disabled={!supported} onClick={listen}>
          {listening ? <StopIcon weight="light" aria-hidden /> : <MicrophoneIcon weight="light" aria-hidden />}
          <span>{listening ? "Đang nghe" : "Bấm và nói"}</span>
        </button>
      </div>
      {!supported && <p className="notice">Trình duyệt này chưa hỗ trợ nhận giọng nói. Hãy mở bài bằng Chrome hoặc Edge, hoặc bấm “Nghe mẫu” rồi tự nói theo.</p>}
      <div aria-live="polite">
        {error && <p className="notice">{error}</p>}
        {heard && (
          <div className="result">
            <p className="verdict" data-right={ok === words.length}>{ok === words.length ? "Máy nghe đúng cả câu." : `Máy nghe đúng ${ok} trên ${words.length} từ. Thử nói rõ lại các từ gạch chân.`}</p>
            <p className="heard" lang="en">
              {words.map((w, n) => (w.ok ? <span key={n}>{w.w} </span> : <span key={n}><u>{w.w}</u> </span>))}
            </p>
            <p className="vi" data-dich>Máy nghe được: <span lang="en">{heard}</span></p>
          </div>
        )}
      </div>
      <Recorder key={line.en} />
      <div className="controls">
        {lines.map((l, n) => (
          <button key={l.en} className="toggle" aria-pressed={n === i} onClick={() => pick(n)}>Câu {n + 1}</button>
        ))}
      </div>
      <p className="small">Phần chấm từ kiểm tra máy có nghe ra đúng từ hay không, chưa chấm phát âm chi tiết. Tùy trình duyệt, giọng nói có thể được gửi tới dịch vụ nhận giọng nói của hãng đó.</p>
    </div>
  );
}

/** Ghi giọng rồi nghe lại, để tự so với câu mẫu. Bản ghi chỉ nằm trong bộ nhớ của trang. */
function Recorder() {
  const supported = useSyncExternalStore(() => () => {}, () => typeof MediaRecorder !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia), () => true);
  const [state, setState] = useState<"idle" | "asking" | "on">("idle");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (recorder.current?.state === "recording") recorder.current.stop();
    };
  }, []);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);

  const toggle = async () => {
    if (state === "on") return recorder.current?.stop();
    stopSpeaking();
    setError("");
    setState("asking");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const close = () => stream.getTracks().forEach((t) => t.stop());
      if (!alive.current) return close();
      const r = (recorder.current = new MediaRecorder(stream));
      const parts: Blob[] = [];
      const limit = setTimeout(() => r.state === "recording" && r.stop(), 30000);
      r.ondataavailable = (e) => void (e.data.size && parts.push(e.data));
      r.onstop = () => {
        clearTimeout(limit);
        close();
        if (!alive.current) return;
        setUrl(URL.createObjectURL(new Blob(parts, { type: r.mimeType })));
        setState("idle");
      };
      r.start();
      setUrl("");
      setState("on");
    } catch (e) {
      setState("idle");
      const name = e instanceof DOMException ? e.name : "";
      setError(name === "NotAllowedError" ? micErrors["not-allowed"] : name === "NotFoundError" ? micErrors["audio-capture"] : "Chưa bật được micro. Hãy đóng ứng dụng khác đang dùng micro rồi thử lại.");
    }
  };
  if (!supported) return null;
  return (
    <div className="recorder">
      <button className="toggle" aria-pressed={state === "on"} disabled={state === "asking"} onClick={toggle}>
        {state === "on" ? <StopIcon weight="fill" aria-hidden /> : <RecordIcon weight="fill" aria-hidden />}
        {state === "on" ? "Dừng ghi" : url ? "Ghi lại" : "Ghi âm giọng của bạn"}
      </button>
      {url && <audio controls src={url} aria-label="Bản ghi giọng của bạn" />}
      <p className="small">Nghe lại rồi so với câu mẫu. Bản ghi không được gửi đi đâu và mất khi bạn chuyển câu.</p>
      {error && <p className="notice" role="alert">{error}</p>}
    </div>
  );
}
