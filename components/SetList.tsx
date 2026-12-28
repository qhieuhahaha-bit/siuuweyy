"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { WordSet } from "@/lib/vocabulary-index";
import { isKnown, loadAll, useMemory } from "@/lib/words";

/** Số từ đã nhớ chỉ hiện khi người học đã bắt đầu, để khách mới không phải tải cả kho từ. */
export function SetList({ sets }: { sets: WordSet[] }) {
  const memory = useMemory();
  const started = Object.keys(memory).length > 0;
  const [home, setHome] = useState<Map<string, string> | null>(null);
  useEffect(() => {
    if (started) loadAll().then((all) => setHome(new Map(all.flatMap((s) => s.words.map((w) => [w[0], s.slug] as const)))), () => {});
  }, [started]);
  const known = useMemo(() => {
    const n: Record<string, number> = {};
    if (home) for (const w of Object.keys(memory)) if (isKnown(memory, w)) n[home.get(w) ?? ""] = (n[home.get(w) ?? ""] ?? 0) + 1;
    return n;
  }, [home, memory]);
  return (
    <ul className="set-list">
      {sets.map((s) => (
        <li key={s.slug}>
          <Link href={`/tu-vung/${s.slug}`}><span>{s.title}</span><span>{known[s.slug] ? `nhớ ${known[s.slug]}/${s.count}` : `${s.count} từ`}</span></Link>
        </li>
      ))}
    </ul>
  );
}
