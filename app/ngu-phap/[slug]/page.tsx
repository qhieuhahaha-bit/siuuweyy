import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GrammarLesson } from "@/components/GrammarLesson";
import { Scene } from "@/components/Scene";
import { grammar } from "@/lib/grammar";

export const dynamicParams = false;
export const generateStaticParams = () => grammar.map((g) => ({ slug: g.id }));
type Props = { params: Promise<{ slug: string }> };
const find = async (p: Props["params"]) => { const { slug } = await p; return grammar.find((g) => g.id === slug); };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await find(params);
  return { title: g && `${g.title} (${g.band})`, description: g?.use };
}
export default async function Page({ params }: Props) {
  const g = await find(params);
  if (!g) notFound();
  const next = grammar[grammar.indexOf(g) + 1];
  return (
    <div className="wrap simple sea">
      <Scene art="ngu-phap" small>
        <p><Link className="link" href="/ngu-phap">Tất cả bài ngữ pháp</Link></p>
        <h1 className="grammar-title">{g.title}</h1>
      </Scene>
      <p className="lead">{g.use}</p>
      <GrammarLesson g={g} next={next && { href: `/ngu-phap/${next.id}`, label: `Bài tiếp: ${next.title}` }} />
    </div>
  );
}
