"use client";
import Link from "next/link";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { loadAll, toVocab, type FullSet } from "@/lib/words";
import { WordItem } from "./WordSet";

const plain = (s: string) => s.toLowerCase().normalize("NFC").trim();

export function WordSearch() {
  const [text, setText] = useState("");
  const [sets, setSets] = useState<FullSet[] | null>(null);
  const [error, setError] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  // Nút tìm trên đầu trang dẫn tới #tim-tu
  useEffect(() => {
    const focus = () => location.hash === "#tim-tu" && input.current?.focus();
    focus();
    addEventListener("hashchange", focus);
    return () => removeEventListener("hashchange", focus);
  }, []);
  const q = plain(useDeferredValue(text));
  const open = () => {
    setError(false);
    loadAll().then(setSets, () => setError(true));
  };
  const rank = (en: string) => (en === q ? 0 : en.startsWith(q) ? 1 : 2);
  const hits = q && sets
    ? sets.flatMap((s) => s.words.filter((w) => plain(w[0]).includes(q) || plain(w[2]).includes(q)).map((w) => ({ s, w: toVocab(w) })))
        .sort((a, b) => rank(plain(a.w.en)) - rank(plain(b.w.en)))
    : [];
  return (
    <>
      <div className="field word-search">
        <label htmlFor="tim-tu">Tìm từ tiếng Anh hoặc nghĩa tiếng Việt</label>
        <input ref={input} id="tim-tu" type="search" autoComplete="off" value={text} onFocus={open} onChange={(e) => { setText(e.target.value); if (!sets) open(); }} />
      </div>
      <div aria-live="polite">
        {error && <p className="notice">Chưa tải được kho từ. Kiểm tra mạng rồi bấm lại vào ô tìm.</p>}
        {q && sets && <p className="count">{hits.length ? `Có ${hits.length} từ khớp${hits.length > 12 ? ", đang hiện 12 từ đầu" : ""}.` : "Không có từ nào khớp. Thử một từ ngắn hơn."}</p>}
      </div>
      {hits.length > 0 && (
        <ul className="words found">
          {hits.slice(0, 12).map(({ s, w }) => <WordItem key={w.en} w={w} />)}
        </ul>
      )}
      {hits.length > 0 && <p><Link className="link" href={`/tu-vung/${hits[0].s.slug}`}>Mở bộ {hits[0].s.title}</Link></p>}
    </>
  );
}
