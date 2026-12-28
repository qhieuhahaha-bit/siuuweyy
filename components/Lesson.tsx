"use client";
import { ArrowsClockwiseIcon, CheckCircleIcon, MicrophoneIcon, SpeakerHighIcon, StopIcon, XCircleIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { LessonContent, Question, Word } from "@/lib/lessons";
import { markDone } from "@/lib/progress";
import { compare, ripple, speak, stopSpeaking } from "@/lib/speech";
import { Dialogue } from "./Dialogue";

const steps = ["Hội thoại", "Từ vựng", "Luyện nói", "Kiểm tra"];

export function Lesson({ slug, content, next, preview }: { slug: string; content: LessonContent; next?: { slug: string; title: string }; preview?: boolean }) {
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const go = (i: number) => {
    stopSpeaking();
    setStep(i);
    requestAnimationFrame(() => heading.current?.focus());
  };

  return (
    <>
      <nav className="steps" aria-label="Các phần của bài">
        {steps.map((s, i) => (
          <button key={s} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>{s}</button>
        ))}
      </nav>
      <section className="panel">
        <h2 ref={heading} tabIndex={-1}>{steps[step]}</h2>
        {step === 0 && (
          <>
            <p className="lead">{content.scene}</p>
            <Dialogue lines={content.dialogue} id={slug} />
            <p className="tip">{content.tip}</p>
          </>
        )}
        {step === 1 && <Cards words={content.words} />}
        {step === 2 && <Speaking lines={content.speak} />}
        {step === 3 && <Quiz onDone={() => preview || markDone(slug)} questions={content.quiz} next={next && { href: `/bai-hoc/${next.slug}`, label: `Học bài tiếp: ${next.title}` }} back={{ href: "/lo-trinh", label: "Về lộ trình" }} perfect="Bạn đã nắm chắc bài này." again="Nghe lại hội thoại một lần nữa sẽ giúp bạn nhớ những câu vừa sai." />}
        {step < 3 && <button className="btn step-next" onClick={() => go(step + 1)}>Sang phần {steps[step + 1].toLowerCase()}</button>}
      </section>
    </>
  );
}

function Cards({ words }: { words: Word[] }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const w = words[i];
  const move = (d: number) => {
    setI((i + d + words.length) % words.length);
    setOpen(false);
  };
  return (
    <div className="cards">
      <button className="card" data-open={open} onClick={() => setOpen(!open)}>
        <span className="face front" aria-hidden={open}>
          <span className="card-word" lang="en">{w.en}</span>
          {w.ipa && <span className="ipa" lang="en">{w.ipa}</span>}
          <span className="hint"><ArrowsClockwiseIcon aria-hidden /> Chạm để xem nghĩa</span>
        </span>
        <span className="face back" aria-hidden={!open}>
          <span className="card-word">{w.vi}</span>
          <span lang="en">{w.ex}</span>
          <span>{w.exVi}</span>
        </span>
      </button>
      <div className="controls">
        <button className="toggle" onClick={() => move(-1)}>Từ trước</button>
        <button className="btn" onClick={() => speak([{ id: "card", text: `${w.en}. ${w.ex}` }], 0.85)}>
          <SpeakerHighIcon weight="fill" aria-hidden /> Nghe từ và ví dụ
        </button>
        <button className="toggle" onClick={() => move(1)}>Từ tiếp</button>
      </div>
      <p className="count" aria-live="polite">Từ {i + 1} trên {words.length}</p>
    </div>
  );
}

type Recognition = {
  lang: string; interimResults: boolean; maxAlternatives: number;
  start(): void; stop(): void; abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type RecognitionClass = new () => Recognition;
const getRecognition = () => {
  const w = window as unknown as { SpeechRecognition?: RecognitionClass; webkitSpeechRecognition?: RecognitionClass };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
const micErrors: Record<string, string> = {
  "not-allowed": "Micro đang bị chặn. Bấm biểu tượng ổ khóa trên thanh địa chỉ, cho phép micro rồi thử lại.",
  "audio-capture": "Không tìm thấy micro. Hãy cắm hoặc bật micro rồi thử lại.",
  "no-speech": "Chưa nghe thấy gì. Hãy nói to hơn và gần micro hơn.",
  network: "Nhận giọng nói cần kết nối mạng. Kiểm tra mạng rồi thử lại.",
};

function Speaking({ lines }: { lines: LessonContent["speak"] }) {
  const supported = useSyncExternalStore(() => () => {}, () => Boolean(getRecognition()), () => true);
  const [i, setI] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [error, setError] = useState("");
  const rec = useRef<Recognition | null>(null);
  useEffect(() => () => rec.current?.abort(), []);
  const line = lines[i];
  const words = heard ? compare(line.en, heard) : [];
  const ok = words.filter((w) => w.ok).length;

  const listen = () => {
    if (listening) return rec.current?.stop();
    const R = getRecognition();
    if (!R) return;
    stopSpeaking();
    const r = (rec.current = new R());
    r.lang = "en-US";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      setHeard(e.results[0][0].transcript);
      ripple();
    };
    r.onerror = (e) => e.error !== "aborted" && setError(micErrors[e.error] ?? "Chưa nhận được giọng nói. Hãy thử lại.");
    r.onend = () => setListening(false);
    setHeard("");
    setError("");
    try {
      r.start();
      setListening(true);
    } catch {
      setError("Chưa bật được micro. Hãy thử lại.");
    }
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
        <button className="toggle" onClick={() => speak([{ id: "speak", text: line.en }])}><SpeakerHighIcon aria-hidden /> Nghe mẫu</button>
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
            <p>{ok === words.length ? "Máy nghe đúng cả câu." : `Máy nghe đúng ${ok} trên ${words.length} từ. Thử nói rõ lại các từ gạch chân.`}</p>
            <p className="heard" lang="en">
              {words.map((w, n) => (w.ok ? <span key={n}>{w.w} </span> : <span key={n}><u>{w.w}</u> </span>))}
            </p>
            <p className="vi">Máy nghe được: <span lang="en">{heard}</span></p>
          </div>
        )}
      </div>
      <div className="controls">
        {lines.map((l, n) => (
          <button key={l.en} className="toggle" aria-pressed={n === i} onClick={() => pick(n)}>Câu {n + 1}</button>
        ))}
      </div>
      <p className="small">Phần này kiểm tra máy có nghe ra đúng từ hay không, chưa chấm phát âm chi tiết. Tùy trình duyệt, giọng nói có thể được gửi tới dịch vụ nhận giọng nói của hãng đó.</p>
    </div>
  );
}

type Go = { href: string; label: string };
export function Quiz({ onDone, onAnswer, questions, next, back, perfect, again }: { onDone?: () => void; onAnswer?: (i: number, right: boolean) => void; questions: Question[]; next?: Go; back: Go; perfect: string; again: string }) {
  const go = next ?? back;
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const q = questions[i];

  if (!q)
    return (
      <div className="quiz">
        <h3 ref={title} tabIndex={-1}>Đúng {score} trên {questions.length} câu</h3>
        <p className="lead">{score === questions.length ? perfect : again}</p>
        <div className="controls">
          <Link className="btn" href={go.href}>{go.label}</Link>
          <button className="toggle" onClick={() => { setI(0); setPick(null); setScore(0); }}>Làm lại</button>
        </div>
      </div>
    );

  const forward = () => {
    if (i + 1 === questions.length) onDone?.();
    setI(i + 1);
    setPick(null);
    requestAnimationFrame(() => title.current?.focus());
  };
  return (
    <div className="quiz">
      <p className="count">Câu {i + 1} trên {questions.length}</p>
      <h3 ref={title} tabIndex={-1}>{q.q}</h3>
      <div className="options">
        {q.options.map((o, n) => {
          const state = pick === null ? undefined : n === q.answer ? "right" : n === pick ? "wrong" : "off";
          return (
            <button key={o} data-state={state} aria-disabled={pick !== null} onClick={() => {
              if (pick !== null) return;
              setPick(n);
              onAnswer?.(i, n === q.answer);
              if (n === q.answer) setScore(score + 1);
            }}>
              {o}
              {state === "right" && <span><CheckCircleIcon weight="fill" aria-hidden /> Đúng</span>}
              {state === "wrong" && <span><XCircleIcon weight="fill" aria-hidden /> Chưa đúng</span>}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">{pick !== null && <p className="tip">{pick === q.answer ? "Đúng rồi. " : "Chưa đúng. "}{q.why}</p>}</div>
      {pick !== null && <button className="btn" onClick={forward}>{i + 1 === questions.length ? "Xem kết quả" : "Câu tiếp theo"}</button>}
    </div>
  );
}
