"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { pictureOf } from "@/lib/pictures";
import { Speaking } from "./Speaking";

export type SpeakUnit = { slug: string; title: string; lessons: { slug: string; title: string; speak: { en: string; vi: string }[] }[] };

export function SpeakRoom({ units }: { units: SpeakUnit[] }) {
  const all = units.flatMap((u) => u.lessons);
  const wanted = useSearchParams().get("bai");
  const i = Math.max(0, all.findIndex((l) => l.slug === wanted));
  const lesson = all[i];
  const choose = (slug: string) => window.history.replaceState(null, "", `/luyen-noi?bai=${slug}`);
  if (!lesson) return <p className="notice">Chưa có câu luyện nói nào.</p>;
  const pic = pictureOf(lesson.slug);
  const next = all[(i + 1) % all.length];
  return (
    <>
      <div className="field topic-pick">
        <label htmlFor="tinh-huong">Tình huống</label>
        <select id="tinh-huong" value={lesson.slug} onChange={(e) => choose(e.target.value)}>
          {units.map((u) => (
            <optgroup key={u.slug} label={u.title}>
              {u.lessons.map((l) => <option key={l.slug} value={l.slug}>{l.title}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="speak-room">
        {pic && <img className="scene" src={pic.src} alt={pic.alt} width={1200} height={675} />}
        <Speaking key={lesson.slug} lines={lesson.speak} />
      </div>
      <div className="controls">
        <button className="btn" onClick={() => choose(next.slug)}>Tình huống tiếp: {next.title}</button>
        <Link className="link" href={`/bai-hoc/${lesson.slug}`}>Mở cả bài học này</Link>
      </div>
    </>
  );
}
