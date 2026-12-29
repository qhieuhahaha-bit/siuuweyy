"use client";
import { ArrowsClockwiseIcon, SpeakerHighIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { speak, stopSpeaking } from "@/lib/speech";
import { wordText } from "@/lib/voices";
import { grade, type Vocab } from "@/lib/words";

/** Lật từng thẻ rồi tự đánh giá. Từ chưa nhớ quay lại ở cuối lượt. */
export function Flashcards({ words, children, onDone }: { words: Vocab[]; children: React.ReactNode; onDone?: () => void }) {
  const [queue, setQueue] = useState(words);
  const [open, setOpen] = useState(false);
  const [missed, setMissed] = useState<string[]>([]);
  const card = useRef<HTMLButtonElement>(null);
  const end = useRef<HTMLHeadingElement>(null);
  useEffect(() => stopSpeaking, []);
  const w = queue[0];

  if (!w)
    return (
      <div className="cards">
        <h3 ref={end} tabIndex={-1}>Xong {words.length} từ</h3>
        <p className="lead">{missed.length ? `${missed.length} từ bạn chưa nhớ ngay lần đầu: ${missed.join(", ")}.` : "Bạn nhớ tất cả ngay lần đầu."} Các từ này sẽ trở lại trong mục Ôn tập.</p>
        <div className="controls">{children}</div>
      </div>
    );

  const answer = (ok: boolean) => {
    // Từ vừa quên trong lượt này vẫn giữ mức “chưa nhớ”, để mục Ôn tập hỏi lại.
    if (!ok || !missed.includes(w.en)) grade(w.en, ok);
    if (!ok && !missed.includes(w.en)) setMissed([...missed, w.en]);
    const rest = queue.slice(1);
    stopSpeaking();
    setQueue(ok ? rest : [...rest, w]);
    if (ok && !rest.length) onDone?.();
    setOpen(false);
    requestAnimationFrame(() => (rest.length || !ok ? card : end).current?.focus());
  };
  return (
    <div className="cards">
      <button ref={card} key={`${w.en}${queue.length}`} className="card" data-open={open} onClick={() => setOpen(!open)}>
        <span className="face front" aria-hidden={open}>
          <span className="card-word" lang="en">{w.en}</span>
          <span className="ipa" lang="en">{w.ipa}</span>
          <span className="hint"><ArrowsClockwiseIcon aria-hidden /> Chạm để xem nghĩa</span>
        </span>
        <span className="face back" aria-hidden={!open}>
          <span className="card-word card-vi" lang="vi">{w.vi}</span>
          <span lang="en">{w.ex}</span>
          <span lang="vi">{w.exVi}</span>
        </span>
      </button>
      <div className="controls">
        <button className="toggle" onClick={() => speak([{ id: "card", text: wordText(w) }], 0.85)}><SpeakerHighIcon weight="fill" aria-hidden /> Nghe</button>
        <button className="toggle" onClick={() => answer(false)}>Chưa nhớ</button>
        <button className="btn" onClick={() => answer(true)}>Đã nhớ</button>
      </div>
      <p className="count" aria-live="polite">Còn {queue.length} thẻ</p>
    </div>
  );
}
