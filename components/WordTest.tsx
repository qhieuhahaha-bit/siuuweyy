"use client";
import { CheckCircleIcon, SpeakerHighIcon, XCircleIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { clipUrl, playWord, speak, stopSpeaking } from "@/lib/speech";
import { roleFor, wordText } from "@/lib/voices";
import { loadMarks, shuffle, type Vocab } from "@/lib/words";

/** recall: nhìn nghĩa, tự nhớ rồi gõ từ. mean: chọn nghĩa đúng. listen: nghe rồi gõ lại. */
export type Mode = "recall" | "mean" | "listen";
const same = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[\s-]+/g, " ").trim();
/** Chỉ phát riêng từ, cắt từ bản thu có sẵn; cả câu ví dụ thì lộ đáp án. */
async function say(w: Vocab) {
  const text = wordText(w);
  const at = await loadMarks().then((m) => m[w.en]).catch(() => undefined);
  if (at) void playWord("tu", w.en, clipUrl(text, roleFor(text)), at[0] / 100, at[1] / 100 - 0.03);
  else speak([{ id: "tu", text: w.en, live: true }], 0.85);
}
const sayAll = (w: Vocab) => speak([{ id: "tu", text: wordText(w) }], 0.85);
const none = "Mình không biết";

function optionsOf(w: Vocab, pool: Vocab[]) {
  const others = shuffle([...new Set(pool.filter((o) => o.en !== w.en && o.vi !== w.vi).map((o) => o.vi))]).slice(0, 2);
  return [...shuffle([w.vi, ...others]), none];
}

/** Một lượt kiểm tra. Từ sai quay lại ở cuối lượt cho tới khi đúng, nhưng chỉ lần trả lời đầu được tính. */
export function WordTest({ words, pool, mode, repeat = true, onAnswer, onDone }: { words: Vocab[]; pool: Vocab[]; mode: Mode | ((i: number) => Mode); repeat?: boolean; onAnswer?: (w: Vocab, right: boolean) => void; onDone: (wrong: Vocab[]) => void }) {
  const [queue, setQueue] = useState(() => shuffle(words).map((w, i) => ({ w, mode: typeof mode === "function" ? mode(i) : mode, options: optionsOf(w, pool), again: false })));
  const [text, setText] = useState("");
  const [result, setResult] = useState<{ right: boolean; given: string; twin?: boolean } | null>(null);
  const [wrong, setWrong] = useState<Vocab[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const q = queue[0];
  useEffect(() => stopSpeaking, []);
  useEffect(() => { if (q?.mode === "listen") void say(q.w); }, [q]);
  if (!q) return null;
  const { w } = q;

  const answer = (given: string) => {
    if (result || !given.trim()) return;
    const typed = q.mode !== "mean";
    // Hai từ đọc giống hệt nhau thì nghe không thể phân biệt, nên vẫn tính là đúng
    const twin = q.mode === "listen" && same(given) !== same(w.en) && pool.some((o) => same(o.en) === same(given) && o.ipa === w.ipa);
    const right = typed ? same(given) === same(w.en) || twin : given === w.vi;
    setResult({ right, given, twin });
    if (!q.again) {
      onAnswer?.(w, right);
      if (!right) setWrong([...wrong, w]);
    }
    if (q.mode !== "listen") void say(w);
    requestAnimationFrame(() => next.current?.focus());
  };
  const forward = () => {
    const rest = queue.slice(1);
    if (!result!.right && repeat) rest.push({ ...q, options: optionsOf(w, pool), again: true });
    setResult(null);
    setText("");
    setQueue(rest);
    if (!rest.length) return onDone(wrong);
    requestAnimationFrame(() => (rest[0].mode === "mean" ? title : input).current?.focus());
  };
  const ask = { recall: "Từ tiếng Anh nào có nghĩa này?", mean: "Từ này nghĩa là gì?", listen: "Bạn nghe thấy từ nào?" }[q.mode];
  return (
    <div className="word-test">
      <p className="count">{q.again ? "Hỏi lại từ vừa sai, còn" : "Còn"} {queue.length} từ</p>
      <h3 ref={title} tabIndex={-1}>{ask}</h3>
      {q.mode === "recall" && <p className="test-ask" lang="vi">{w.vi}</p>}
      {q.mode === "mean" && <p className="test-ask" lang="en">{w.en} <span className="ipa">{w.ipa}</span></p>}
      {q.mode !== "recall" && <div className="controls"><button className="toggle" onClick={() => void say(w)}><SpeakerHighIcon weight="fill" aria-hidden /> Nghe</button>{q.mode === "listen" && result && <button className="toggle" onClick={() => sayAll(w)}>Nghe cả câu ví dụ</button>}</div>}
      {q.mode === "mean" ? (
        <div className="options">
          {q.options.map((o) => {
            const state = !result ? undefined : o === w.vi ? "right" : o === result.given ? "wrong" : "off";
            return <button key={o} data-state={state} aria-disabled={!!result} onClick={() => answer(o)}>{o === none ? o : <span className="as-text" lang="vi">{o}</span>}{state === "right" && <span><CheckCircleIcon weight="fill" aria-hidden /> Đúng</span>}{state === "wrong" && o !== none && <span><XCircleIcon weight="fill" aria-hidden /> Chưa đúng</span>}</button>;
          })}
        </div>
      ) : (
        <form className="field" onSubmit={(e) => { e.preventDefault(); answer(text); }}>
          <label htmlFor="go-tu">{q.mode === "recall" ? `Bắt đầu bằng “${w.en[0]}”, ${w.en.length} chữ cái` : "Gõ từ bạn nghe được"}</label>
          <input id="go-tu" ref={input} lang="en" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} maxLength={40} readOnly={!!result} data-right={result?.right} value={text} onChange={(e) => setText(e.target.value)} />
          {!result && <div className="controls"><button className="btn" disabled={!text.trim()}>Kiểm tra</button><button type="button" className="toggle" onClick={() => answer(none)}>{none}</button></div>}
        </form>
      )}
      <div aria-live="polite">
        {result && (
          <div className="shadow-result one" data-right={result.right}>
            <div>
              <h3>{result.right ? <CheckCircleIcon weight="fill" aria-hidden /> : <XCircleIcon weight="fill" aria-hidden />}{result.right ? "Đúng rồi" : "Chưa đúng"}</h3>
              {result.twin && <p>“{result.given.trim()}” đọc giống hệt “{w.en}”. Từ của hôm nay là “{w.en}”.</p>}
              <p><b lang="en">{w.en}</b> <span className="ipa">{w.ipa}</span> <span lang="vi">{w.vi}</span></p>
              <p lang="en">{w.ex}</p>
              <p className="vi">{w.exVi}</p>
            </div>
          </div>
        )}
      </div>
      {result && <button ref={next} className="btn" onClick={forward}>{queue.length > 1 || (!result.right && repeat) ? "Từ tiếp" : "Xem kết quả"}</button>}
    </div>
  );
}
