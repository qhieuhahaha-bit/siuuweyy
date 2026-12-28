"use client";
import { useEffect, useState } from "react";
import { loadMarks, type Mark } from "@/lib/library";
import { playWord, useSpeakingId } from "@/lib/speech";

/** Mốc từng chữ và phiên âm của một bài ngắn (id rỗng: bài dài, đã có sẵn mốc). Chưa tải xong thì trả về hàm cho kết quả rỗng. */
export function useMarks(id: string) {
  const [all, setAll] = useState<{ id: string; d: Awaited<ReturnType<typeof loadMarks>> }>();
  useEffect(() => {
    if (!id) return;
    let live = true;
    loadMarks(id).then((d) => live && setAll({ id, d }), () => {});
    return () => void (live = false);
  }, [id]);
  return (en: string, src: string): Mark | undefined => {
    const m = all?.id === id ? all.d[en] : undefined;
    return m && { p: m.p, t: m.t[src.slice(src.lastIndexOf("/") + 1, -4)] };
  };
}

/** Câu tiếng Anh, bấm vào chữ nào nghe đúng chữ đó, cắt từ bản thu gốc. bad: các chữ cần gạch chân. */
export function Words({ en, src, mark, ipa = false, bad }: { en: string; src: string; mark?: Mark; ipa?: boolean; bad?: boolean[] }) {
  const now = useSpeakingId();
  const sounds = mark?.p.split(" ");
  return (
    <span className="tap-words" lang="en" data-ipa={ipa && Boolean(sounds)}>
      {en.split(/\s+/).filter(Boolean).map((w, n) => {
        const say = sounds?.[n];
        const text = bad?.[n] ? <u>{w}</u> : w;
        const body = <>{text}{ipa && sounds && <small aria-hidden>{say && say !== "·" ? say : "\u00a0"}</small>}</>;
        const from = mark?.t?.[2 * n] ?? -1, to = mark?.t?.[2 * n + 1] ?? -1;
        if (!/[\p{L}\p{N}]/u.test(w)) return <span key={n}>{body} </span>;
        const id = `chu:${src}:${from}`;
        return <span key={n}><button type="button" data-on={from >= 0 && now === id} aria-label={bad?.[n] ? `${w}, cần nói rõ lại` : undefined} onClick={() => playWord(id, w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""), src, from / 100, to / 100)}>{body}</button> </span>;
      })}
    </span>
  );
}
