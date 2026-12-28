"use client";
import { PlayIcon, SpeakerHighIcon, StopIcon } from "@phosphor-icons/react";
import { Fragment, useEffect, useRef, useState } from "react";
import type { Line } from "@/lib/lessons";
import { pictureOf, portraitOf } from "@/lib/pictures";
import { speak, stopSpeaking, useSpeakingId, useSpeechFailed } from "@/lib/speech";

/** scene: mã bài, để lấy tranh minh họa của bài đó. */
export function Dialogue({ lines, id, scene }: { lines: Line[]; id: string; scene?: string }) {
  const [slow, setSlow] = useState(false);
  const [vi, setVi] = useState(true);
  const now = useSpeakingId();
  const failed = useSpeechFailed();
  const playing = now?.startsWith(`${id}:`) ?? false;
  const items = lines.map((l, i) => ({ id: `${id}:${i}`, text: l.en }));
  const rate = slow ? 0.65 : 0.95;
  const list = useRef<HTMLOListElement>(null);
  const pic = pictureOf(scene ?? "");
  const half = lines.length >= 10 ? Math.ceil(lines.length / 2) : -1;
  useEffect(() => stopSpeaking, []);
  // Hội thoại dài: cuộn theo câu đang đọc nếu câu đó nằm ngoài màn hình.
  useEffect(() => {
    if (!now?.startsWith(`${id}:`)) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current?.querySelector('[data-on="true"]')?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, [now, id]);

  return (
    <div className="dialogue">
      {pic && <img className="scene" src={pic.src} alt={pic.alt} width={1200} height={675} />}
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
        {lines.map((l, i) => {
          const first = l.who === lines[0].who;
          return (
            <Fragment key={i}>
              {pic && i === half && (
                <li>
                  <figure className="object">
                    <img src={pic.item} alt="" width={640} height={360} loading="lazy" />
                    <figcaption>
                      <span className="object-en" lang="en">{pic.en}</span>
                      <span>{pic.vi}</span>
                      <button className="toggle" onClick={() => speak([{ id: "object", text: pic.en }], rate)}><SpeakerHighIcon aria-hidden /> Nghe từ này</button>
                    </figcaption>
                  </figure>
                </li>
              )}
              <li className={first ? "line" : "line line-b"} data-on={now === items[i].id}>
                <img className="face-pic" src={portraitOf(l.who, first)} alt="" width={64} height={64} loading="lazy" />
                <div className="said">
                  <p className="who">{l.who}</p>
                  <p className="en" lang="en">{l.en}</p>
                  {vi && <p className="vi">{l.vi}</p>}
                </div>
                <button className="mini-disc" aria-label={`Nghe: ${l.en}`} onClick={() => speak([items[i]], rate)}>
                  <SpeakerHighIcon aria-hidden />
                </button>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
}
