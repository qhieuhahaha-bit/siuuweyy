"use client";
import { useSearchParams } from "next/navigation";
import type { Stage } from "@/lib/curriculum";
import { Topics } from "./Topics";

/** Khóa đang chọn nằm trên địa chỉ trang, nên bấm quay lại vẫn đúng chỗ. */
export function TopicBrowser(props: { stages: Stage[]; ready: string[] }) {
  return <TopicList {...props} pick={useSearchParams().get("khoa") ?? ""} />;
}

export function TopicList({ stages, ready, pick }: { stages: Stage[]; ready: string[]; pick: string }) {
  const units = stages.flatMap((s) => s.units.map((u) => ({ ...u, stage: s.name })));
  const known = units.some((u) => u.slug === pick);
  const shown = units.filter((u) => !known || u.slug === pick).map((u) => ({ ...u, lessons: u.lessons.filter((l) => ready.includes(l.slug)) })).filter((u) => u.lessons.length);
  const choose = (slug: string) => window.history.pushState(null, "", slug ? `/chu-de?khoa=${slug}` : "/chu-de");
  return (
    <>
      <div className="field topic-pick">
        <label htmlFor="khoa">Khóa học</label>
        <select id="khoa" value={known ? pick : ""} onChange={(e) => choose(e.target.value)}>
          <option value="">Tất cả khóa học</option>
          {stages.map((s) => (
            <optgroup key={s.id} label={s.name}>
              {s.units.map((u) => <option key={u.slug} value={u.slug}>{u.title}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      {shown.map((u) => (
        <section key={u.slug} className="topic-group">
          <h2>{u.title}</h2>
          <p className="topic-phrase" lang="en">{u.phrase}</p>
          <Topics items={u.lessons} />
        </section>
      ))}
    </>
  );
}
