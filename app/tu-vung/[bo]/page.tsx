import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Water } from "@/components/Water";
import { WordSetView } from "@/components/WordSet";
import { stages } from "@/lib/curriculum";
import { wordSets } from "@/lib/vocabulary-index";
import type { FullSet, VocabRow } from "@/lib/words";

type Props = { params: Promise<{ bo: string }> };
// Mọi bộ từ được dựng sẵn khi build, nên chỉ đọc file lúc đó.
export const dynamicParams = false;
export const generateStaticParams = () => wordSets.map((s) => ({ bo: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { bo } = await params;
  const set = wordSets.find((s) => s.slug === bo);
  return set ? { title: `Từ vựng: ${set.title}`, description: `${set.count} từ tiếng Anh chủ đề ${set.title}, có phiên âm, nghĩa và câu ví dụ.` } : {};
}

export default async function Page({ params }: Props) {
  const { bo } = await params;
  const at = wordSets.findIndex((s) => s.slug === bo);
  if (at < 0) notFound();
  const set = wordSets[at];
  const sets = JSON.parse(readFileSync(join(process.cwd(), "public/tu-vung", `${set.stage}.json`), "utf8")) as FullSet[];
  const rows: VocabRow[] = sets.find((s) => s.slug === bo)!.words;
  return (
    <>
      <header className="lesson-head">
        <div className="lesson-water"><Water mode="pool" /></div>
        <div className="lesson-title">
          <Link className="link" href={`/tu-vung#${set.stage}`}>Từ vựng {stages.find((s) => s.id === set.stage)!.name}</Link>
          <h1>{set.title}</h1>
          <p className="lead">{set.count} từ, mỗi từ có một câu ví dụ.</p>
        </div>
      </header>
      <div className="lesson lesson-words">
        <WordSetView key={bo} slug={bo} words={rows.map(([en, ipa, vi, ex, exVi]) => ({ en, ipa, vi, ex, exVi }))} next={wordSets[at + 1]} />
      </div>
    </>
  );
}
