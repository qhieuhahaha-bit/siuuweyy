import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lesson } from "@/components/Lesson";
import { Water } from "@/components/Water";
import { findLesson } from "@/lib/curriculum";
import { getContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;
export const generateStaticParams = async () => (await getContent()).ready.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { stages, lessons } = await getContent();
  return { title: findLesson(stages, slug)?.lesson.title, description: lessons[slug]?.goal };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const { stages, lessons } = await getContent();
  const found = findLesson(stages, slug);
  const content = lessons[slug];
  if (!found || !content) notFound();
  const next = found.next && lessons[found.next.slug] ? found.next : undefined;
  return (
    <>
      <header className="lesson-head">
        <div className="lesson-water"><Water mode="pool" /></div>
        <div className="lesson-title">
      <Link className="link" href="/lo-trinh">{found.unit.title}</Link>
      <h1>{found.lesson.title}</h1>
      <p className="lead">{content.goal}</p>
        </div>
      </header>
      <div className="lesson">
      <Lesson key={slug} slug={slug} content={content} next={next} />
      </div>
    </>
  );
}
