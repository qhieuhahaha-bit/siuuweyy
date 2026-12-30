"use client";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import type { Stage } from "@/lib/curriculum";
import { pictureOf } from "@/lib/pictures";
import { useDone } from "@/lib/progress";
import { wordSets } from "@/lib/vocabulary-index";
import { Glider } from "./Glider";
import { DoneStar } from "./DoneStar";

// Mỗi chặng có một mép nước riêng
const waves = {
  sand: "M0 121V78C190 36 330 30 520 56S880 112 1090 74 1330 18 1440 34V121Z",
  shallow: "M0 121V40C150 74 260 98 450 80S760 14 960 26 1270 96 1440 66V121Z",
  deep: "M0 121V86C130 60 250 20 430 30S740 104 930 92 1220 26 1440 48V121Z",
};

export const levels = { sand: "mất gốc", shallow: "cơ bản", deep: "tự tin hơn" };

export function Roadmap({ stages, ready, level, filter }: { stages: Stage[]; ready: string[]; level: 2 | 3; filter?: boolean }) {
  const [only, setOnly] = useState<Stage["id"] | null>();
  const done = useDone();
  const H = `h${level}` as "h2" | "h3";
  return (
    <>
    {filter && (
      <div className="controls wrap filter" role="group" aria-label="Lọc theo trình độ">
        <Glider target='[aria-pressed="true"]' at={only ?? ""} />
        <button className="toggle" aria-pressed={!only} onClick={() => setOnly(null)}>Tất cả trình độ</button>
        {stages.map((s) => <button key={s.id} className="toggle" aria-pressed={only === s.id} onClick={() => setOnly(s.id)}>{s.name}: {levels[s.id]}</button>)}
      </div>
    )}
    {/* key mới để nước dâng lại mỗi lần đổi trình độ; lần mở trang đầu tiên thì đứng yên */}
    <ol key={only ?? "all"} className="stages" data-rise={only === undefined ? undefined : ""}>
      {stages.filter((s) => !only || s.id === only).map((stage) => (
        <li key={stage.id} className={`stage stage-${stage.id}`}>
          <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d={waves[stage.id]} />
          </svg>
          <div className="stage-head">
            <H>{stage.name}</H>
            <div>
              <p>{stage.summary}</p>
              <Link className="link" href={`/tu-vung#${stage.id}`}>
                Học {wordSets.reduce((n, s) => n + (s.stage === stage.id ? s.count : 0), 0).toLocaleString("vi-VN")} từ của chặng này
              </Link>
            </div>
          </div>
          <div className="units">
            {stage.units.map((u, n) => {
              const open = u.lessons.some((l) => ready.includes(l.slug));
              const pic = pictureOf(u.lessons[0]?.slug ?? "");
              const finished = u.lessons.filter((l) => done.includes(l.slug)).length;
              return (
                <details key={u.slug} className="unit" data-done={(open && finished === u.lessons.length) || undefined} style={{ "--i": n } as React.CSSProperties} open={open && !filter}>
                  <summary>
                    {pic && <img src={pic.src} alt="" width={1200} height={675} loading="lazy" />}
                    <span className="unit-title">{u.title}</span>
                    {open && finished === u.lessons.length && <DoneStar />}
                    <span className="unit-phrase" lang="en">{u.phrase}</span>
                    <span className="unit-count">{open ? `${finished}/${u.lessons.length} bài` : "Đang soạn"}</span>
                    <CaretDownIcon className="caret" aria-hidden />
                  </summary>
                  <ul>
                    {u.lessons.map((l) => (
                      <li key={l.slug} data-done={done.includes(l.slug) || undefined}>
                        {done.includes(l.slug) && <DoneStar />}
                        {ready.includes(l.slug) ? (
                          <Link href={`/bai-hoc/${l.slug}`}>
                            {l.title}
                            {done.includes(l.slug) && <span className="tick"><CheckIcon weight="bold" aria-hidden /> Đã học</span>}
                          </Link>
                        ) : (
                          <span className="soon">{l.title}</span>
                        )}
                      </li>
                    ))}
                    <li><Link href={`/chu-de?khoa=${u.slug}`}>Xem các tình huống bằng tranh</Link></li>
                  </ul>
                </details>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
    </>
  );
}
