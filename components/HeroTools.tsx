"use client";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon, StopIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { greeting } from "@/lib/greeting";
import { duck, startMusic, stopMusic, useMusicOn } from "@/lib/music";
import { pictureOf } from "@/lib/pictures";
import { speak, stopSpeaking, useSpeakingId, useSpeechFailed } from "@/lib/speech";
import { softRole } from "@/lib/voices";

/** Lời chào của trang: khi đang đọc, phụ đề tiếng Anh thay chỗ câu giới thiệu. */
export function HeroIntro({ start }: { start: string }) {
  const id = useSpeakingId();
  const at = id?.startsWith("hero:") ? Number(id.slice(5)) : -1;
  const failed = useSpeechFailed();
  const on = at >= 0;
  const music = useMusicOn();
  // Sang trang khác thì tắt cả giọng và nhạc
  useEffect(() => () => { stopSpeaking(); stopMusic(); }, []);
  // Có tiếng nói thì nhạc bé, nói xong nhạc to lên và chơi đến hết bài
  useEffect(() => duck(id !== null), [id]);
  useEffect(() => { if (failed) stopMusic(); }, [failed]);
  const play = () => {
    if (on || music) {
      stopSpeaking();
      return stopMusic();
    }
    speak(greeting.map((text, i) => ({ id: `hero:${i}`, text, as: softRole })), 0.92);
    startMusic();
  };
  return (
    <>
      {!on ? (
        <p className="lead">Học tiếng Anh giao tiếp miễn phí, từ câu chào đầu tiên đến buổi phỏng vấn thực tập.</p>
      ) : (
        // Các câu xếp chồng một chỗ để chiều cao không đổi, nút Dừng đứng yên
        <p className="lead caption" lang="en">{greeting.map((g, i) => <span key={i} data-on={i === at || undefined}>{g}</span>)}</p>
      )}
      <div className="controls">
        <Link className="pill" href={start}>Học bài đầu tiên <span className="pill-end"><ArrowRightIcon aria-hidden /></span></Link>
        <button className="listen" onClick={play}>
          <span>{on || music ? <StopIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />}</span>
          {on ? "Dừng" : music ? "Tắt nhạc" : "Nghe lời chào"}
        </button>
        {failed && <p className="notice" role="status">Trình duyệt này không phát được giọng đọc tiếng Anh.</p>}
      </div>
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
