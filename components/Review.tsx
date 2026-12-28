"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { finishTask } from "@/lib/plan-store";
import { loadAll, shuffle, today, toVocab, useMemory, type Vocab } from "@/lib/words";
import { Flashcards } from "./Flashcards";

const size = 40;

export function Review() {
  const memory = useMemory();
  const [deck, setDeck] = useState<Vocab[] | null>(null);
  const [round, setRound] = useState(0);
  const [state, setState] = useState<"" | "loading" | "error">("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const heading = useRef<HTMLHeadingElement>(null);
  const learned = Object.keys(memory);
  const due = learned.filter((w) => memory[w][1] <= today());
  const known = learned.filter((w) => memory[w][0] > 0).length;

  const start = async () => {
    setState("loading");
    try {
      const all = new Map((await loadAll()).flatMap((s) => s.words.map((w) => [w[0], w] as const)));
      // Từ quá hạn lâu nhất được ôn trước
      const pick = due.filter((w) => all.has(w)).sort((a, b) => memory[a][1] - memory[b][1]).slice(0, size);
      setDeck(shuffle(pick).map((w) => toVocab(all.get(w)!)));
      setRound((r) => r + 1);
      setState("");
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setState("error");
    }
  };

  if (!mounted) return <p className="lead" role="status">Đang mở các từ bạn đã học.</p>;
  if (deck?.length)
    return (
      <>
        <h2 ref={heading} tabIndex={-1}>Lượt ôn {deck.length} từ</h2>
        <Flashcards key={round} words={deck} onDone={() => finishTask("o")}>
          {due.length > 0 && <button className="btn" onClick={start}>Ôn tiếp</button>}
          <button className="toggle" onClick={() => setDeck(null)}>Kết thúc lượt ôn</button>
        </Flashcards>
      </>
    );
  if (!learned.length)
    return (
      <>
        <p className="lead">Bạn chưa học từ nào. Học một bộ bằng thẻ lật, các từ đó sẽ tự đến lịch ôn ở đây.</p>
        <Link className="btn" href="/tu-vung">Chọn bộ từ đầu tiên</Link>
      </>
    );
  return (
    <>
      <p className="account-count">{due.length ? `Hôm nay có ${due.length} từ cần ôn` : "Hôm nay không có từ nào cần ôn"}</p>
      <p className="lead">Bạn đã học {learned.length} từ, đang nhớ {known} từ. Từ bạn nhớ sẽ trở lại sau 1, 3, 7, 14, 30, 75 rồi 150 ngày. Từ bạn quên trở lại ngay trong ngày.</p>
      <div className="controls">
        {due.length > 0 && <button className="btn" onClick={start} disabled={state === "loading"}>{state === "loading" ? "Đang tải" : `Ôn ${Math.min(size, due.length)} từ`}</button>}
        <Link className={due.length ? "toggle" : "btn"} href="/tu-vung">Học thêm từ mới</Link>
      </div>
      {state === "error" && <p className="notice notice-error" role="alert">Chưa tải được từ vựng. Kiểm tra mạng rồi thử lại.</p>}
    </>
  );
}
