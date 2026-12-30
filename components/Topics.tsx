"use client";
import { CheckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { pictureOf } from "@/lib/pictures";
import { useDone } from "@/lib/progress";
import { DoneStar } from "./DoneStar";

export type Topic = { slug: string; title: string };

/** Lưới tình huống có tranh. */
export function Topics({ items }: { items: Topic[] }) {
  const done = useDone();
  return (
    <ul className="topics">
      {items.map((t) => (
        <li key={t.slug} data-done={done.includes(t.slug) || undefined}>
          {done.includes(t.slug) && <DoneStar />}
          <Link href={`/bai-hoc/${t.slug}`}>
            <img src={pictureOf(t.slug)?.src ?? "/tranh/hoi-tham-ban-be.svg"} alt="" width={1200} height={675} loading="lazy" />
            <span className="topic-title">{t.title}</span>
            {done.includes(t.slug) && <span className="tick"><CheckIcon weight="bold" aria-hidden /> Đã học</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
