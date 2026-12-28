"use client";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon, StopIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { pictureOf } from "@/lib/pictures";
import { speak, stopSpeaking, useSpeakingId, useSpeechFailed } from "@/lib/speech";

export function Listen({ text }: { text: string }) {
  const on = useSpeakingId() === "hero";
  const failed = useSpeechFailed();
  return (
    <>
      <button className="listen" onClick={() => (on ? stopSpeaking() : speak([{ id: "hero", text }]))}>
        <span>{on ? <StopIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />}</span>
        {on ? "Dừng" : "Nghe thử một câu"}
      </button>
      {failed && <p className="notice" role="status">Trình duyệt này không phát được giọng đọc tiếng Anh.</p>}
    </>
  );
}

export type Pick = { slug: string; title: string; goal: string };
export function Featured({ items }: { items: Pick[] }) {
  const [i, setI] = useState(0);
  const it = items[i];
  if (!it) return null;
  const move = (d: number) => setI((i + d + items.length) % items.length);
  return (
    <section className="featured" aria-label="Bài học gợi ý">
      <img src={pictureOf(it.slug)?.src ?? "/tranh/hoi-tham-ban-be.svg"} alt="" width={1200} height={675} />
      <div className="featured-text">
        <div aria-live="polite">
          <h2>{it.title}</h2>
          <p>{it.goal}</p>
        </div>
        <div className="featured-row">
          <Link className="link" href={`/bai-hoc/${it.slug}`}>Vào bài</Link>
          <div>
            <button className="round" aria-label="Bài gợi ý trước" onClick={() => move(-1)}><ArrowLeftIcon aria-hidden /></button>
            <button className="round" aria-label="Bài gợi ý tiếp theo" onClick={() => move(1)}><ArrowRightIcon aria-hidden /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
