"use client";
import { PlayIcon, SpeakerHighIcon, StopIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Line } from "@/lib/lessons";
import { speak, stopSpeaking, useSpeakingId, useSpeechFailed } from "@/lib/speech";

export function Dialogue({ lines, id }: { lines: Line[]; id: string }) {
  const [slow, setSlow] = useState(false);
  const [vi, setVi] = useState(true);
  const now = useSpeakingId();
  const failed = useSpeechFailed();
  const playing = now?.startsWith(`${id}:`) ?? false;
  const items = lines.map((l, i) => ({ id: `${id}:${i}`, text: l.en }));
  const rate = slow ? 0.65 : 0.95;
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => stopSpeaking, []);
  // Hội thoại dài: cuộn theo câu đang đọc nếu câu đó nằm ngoài màn hình.
  useEffect(() => {
    if (!now?.startsWith(`${id}:`)) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current?.children[Number(now.slice(id.length + 1))]?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, [now, id]);

  return (
    <div className="dialogue">
      <div className="controls">
        <button className="btn" onClick={() => (playing ? stopSpeaking() : speak(items, rate))}>
          {playing ? <StopIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />}
          {playing ? "Dừng" : "Nghe cả đoạn"}
        </button>
        <button className="toggle" aria-pressed={slow} onClick={() => setSlow(!slow)}>Đọc chậm</button>
        <button className="toggle" aria-pressed={vi} onClick={() => setVi(!vi)}>Hiện tiếng Việt</button>
      </div>
      {failed && <p className="notice" role="status">Trình duyệt này không phát được giọng đọc tiếng Anh. Hãy thử Chrome, Edge hoặc Safari.</p>}
      <ol className="lines" ref={list}>
        {lines.map((l, i) => (
          <li key={i} className={l.who === lines[0].who ? "line" : "line line-b"} data-on={now === items[i].id}>
            <button className="mini-disc" aria-label={`Nghe: ${l.en}`} onClick={() => speak([items[i]], rate)}>
              <SpeakerHighIcon aria-hidden />
            </button>
            <div>
              <p className="who">{l.who}</p>
              <p className="en" lang="en">{l.en}</p>
              {vi && <p className="vi">{l.vi}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
