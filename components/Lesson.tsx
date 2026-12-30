"use client";
import { ArrowsClockwiseIcon, CheckCircleIcon, SpeakerHighIcon, XCircleIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { LessonContent, Question, Word } from "@/lib/lessons";
import { finishTask } from "@/lib/plan-store";
import { markDone } from "@/lib/progress";
import { speak, stopSpeaking } from "@/lib/speech";
import { wordText } from "@/lib/voices";
import { Dialogue } from "./Dialogue";
import { Speaking } from "./Speaking";

const steps = ["Hội thoại", "Từ vựng", "Luyện nói", "Kiểm tra"];
/** Lộ trình cá nhân mở thẳng một phần của bài bằng #luyen-noi, #kiem-tra... */
const anchors = ["#hoi-thoai", "#tu-vung", "#luyen-noi", "#kiem-tra"];

export function Lesson({ slug, content, next, preview }: { slug: string; content: LessonContent; next?: { slug: string; title: string }; preview?: boolean }) {
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const i = anchors.indexOf(location.hash);
    if (i > 0) setStep(i);
  }, []);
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
            <Dialogue lines={content.dialogue} id={slug} scene={slug} />
            <p className="tip">{content.tip}</p>
          </>
        )}
        {step === 1 && <Cards words={content.words} />}
        {step === 2 && <Speaking lines={content.speak} />}
        {step === 3 && <Quiz onDone={() => { if (!preview) { markDone(slug); finishTask(`k:${slug}`); } }} questions={content.quiz} next={next && { href: `/bai-hoc/${next.slug}`, label: `Học bài tiếp: ${next.title}` }} back={{ href: "/lo-trinh", label: "Về lộ trình" }} perfect="Bạn đã nắm chắc bài này." again="Nghe lại hội thoại một lần nữa sẽ giúp bạn nhớ những câu vừa sai." />}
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
          <span className="card-word" lang="vi">{w.vi}</span>
          <span lang="en">{w.ex}</span>
          <span lang="vi">{w.exVi}</span>
        </span>
      </button>
      <div className="controls">
        <button className="toggle" onClick={() => move(-1)}>Từ trước</button>
        <button className="btn" onClick={() => speak([{ id: "card", text: wordText(w) }], 0.85)}>
          <SpeakerHighIcon weight="fill" aria-hidden /> Nghe từ và ví dụ
        </button>
        <button className="toggle" onClick={() => move(1)}>Từ tiếp</button>
      </div>
      <p className="count" aria-live="polite">Từ {i + 1} trên {words.length}</p>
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
              <span className="as-text" data-goc>{o}</span>
              {state === "right" && <span><CheckCircleIcon weight="fill" aria-hidden /> Đúng</span>}
              {state === "wrong" && <span><XCircleIcon weight="fill" aria-hidden /> Chưa đúng</span>}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">{pick !== null && <p className="tip verdict" data-right={pick === q.answer}>{pick === q.answer ? <CheckCircleIcon weight="fill" aria-hidden /> : <XCircleIcon weight="fill" aria-hidden />}<span><b>{pick === q.answer ? "Đúng rồi." : "Chưa đúng."}</b> {q.why}</span></p>}</div>
      {pick !== null && <button className="btn" onClick={forward}>{i + 1 === questions.length ? "Xem kết quả" : "Câu tiếp theo"}</button>}
    </div>
  );
}
