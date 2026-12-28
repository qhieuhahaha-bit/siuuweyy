"use client";
import { useRef, useState } from "react";
import { stages } from "@/lib/curriculum";
import type { Question } from "@/lib/lessons";
import { finishTask } from "@/lib/plan-store";
import { useDone } from "@/lib/progress";
import { shuffle } from "@/lib/words";
import { Quiz } from "./Lesson";

type Bank = { slug: string; stage: string; quiz: Question[] }[];
const size = 10;

/** Bài kiểm tra 10 câu, lấy ngẫu nhiên từ các bài đã học hoặc cả một chặng. */
export function Exam() {
  const done = useDone();
  const [from, setFrom] = useState("");
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [round, setRound] = useState(0);
  const [state, setState] = useState<"" | "loading" | "error">("");
  const bank = useRef<Bank | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const source = from || (done.length ? "done" : "sand");

  const start = async () => {
    setState("loading");
    try {
      if (!bank.current) {
        const r = await fetch("/on-tap/cau-hoi");
        if (!r.ok) throw new Error(String(r.status));
        bank.current = (await r.json()) as Bank;
      }
      const pool = bank.current.filter((l) => (source === "done" ? done.includes(l.slug) : l.stage === source)).flatMap((l) => l.quiz);
      if (!pool.length) throw new Error("trống");
      setQuiz(shuffle(pool).slice(0, size));
      setRound((n) => n + 1);
      setState("");
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setState("error");
    }
  };

  if (quiz)
    return (
      <>
        <h3 className="sr" ref={heading} tabIndex={-1}>Bài kiểm tra {quiz.length} câu</h3>
        <Quiz key={round} questions={quiz} onDone={() => finishTask("t")} back={{ href: "/lo-trinh", label: "Về lộ trình" }} perfect="Bạn trả lời đúng tất cả." again="Đọc lại lời giải thích của những câu vừa sai, rồi thử một lượt mới." />
        <button className="toggle" onClick={() => setQuiz(null)}>Chọn phần khác</button>
      </>
    );
  return (
    <>
      <p className="lead">Mỗi lượt có tối đa {size} câu, chọn ngẫu nhiên từ phần bạn muốn kiểm tra.</p>
      <div className="controls" role="group" aria-label="Phần muốn kiểm tra">
        <button className="toggle" aria-pressed={source === "done"} disabled={!done.length} onClick={() => setFrom("done")}>{done.length ? `${done.length} bài đã học` : "Bài đã học (chưa có)"}</button>
        {stages.map((s) => <button key={s.id} className="toggle" aria-pressed={source === s.id} onClick={() => setFrom(s.id)}>{s.name}</button>)}
      </div>
      <button className="btn" onClick={start} disabled={state === "loading"}>{state === "loading" ? "Đang tải" : "Bắt đầu kiểm tra"}</button>
      {state === "error" && <p className="notice notice-error" role="alert">Chưa tải được câu hỏi. Kiểm tra mạng rồi thử lại.</p>}
    </>
  );
}
