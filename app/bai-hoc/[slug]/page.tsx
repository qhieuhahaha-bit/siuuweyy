import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lesson } from "@/components/Lesson";
import { findLesson } from "@/lib/curriculum";
import { lessons } from "@/lib/lessons";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(lessons).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: findLesson(slug)?.lesson.title, description: lessons[slug]?.goal };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const found = findLesson(slug);
  const content = lessons[slug];
  if (!found || !content) notFound();
  const next = found.next && lessons[found.next.slug] ? found.next : undefined;
  return (
    <div className="wrap page lesson">
      <Link className="link" href="/lo-trinh">{found.unit.title}</Link>
      <h1>{found.lesson.title}</h1>
      <p className="lead">{content.goal}</p>
      <Lesson key={slug} slug={slug} content={content} next={next} />
    </div>
  );
}
