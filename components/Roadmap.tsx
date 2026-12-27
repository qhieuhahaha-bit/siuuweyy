"use client";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { stages } from "@/lib/curriculum";
import { useDone } from "@/lib/progress";

export function Roadmap({ ready, level }: { ready: string[]; level: 2 | 3 }) {
  const done = useDone();
  const H = `h${level}` as "h2" | "h3";
  return (
    <ol className="stages">
      {stages.map((stage) => (
        <li key={stage.id} className={`stage stage-${stage.id}`}>
          <div className="stage-head">
            <H>{stage.name}</H>
            <p>{stage.summary}</p>
          </div>
          <div className="units">
            {stage.units.map((u) => {
              const open = u.lessons.some((l) => ready.includes(l.slug));
              const finished = u.lessons.filter((l) => done.includes(l.slug)).length;
              return (
                <details key={u.slug} className="unit" open={open}>
                  <summary>
                    <span className="unit-title">{u.title}</span>
                    <span className="unit-phrase" lang="en">{u.phrase}</span>
                    <span className="unit-count">{open ? `${finished}/${u.lessons.length} bài` : "Đang soạn"}</span>
                    <CaretDownIcon className="caret" aria-hidden />
                  </summary>
                  <ul>
                    {u.lessons.map((l) => (
                      <li key={l.slug}>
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
                  </ul>
                </details>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
  );
}
