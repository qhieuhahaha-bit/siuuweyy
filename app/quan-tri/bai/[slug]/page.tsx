import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Editor } from "@/components/admin/Editor";
import { NoAccess, Shell } from "@/components/admin/Shell";
import { adminPage } from "@/lib/admin";
import { units } from "@/lib/curriculum";
import { cleanContent, emptyContent } from "@/lib/lesson-schema";

export const metadata: Metadata = { title: "Soạn bài", robots: { index: false } };
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ params, searchParams }: Props) {
  const { slug } = await params;
  const isNew = slug === "moi";
  const chosen = (await searchParams)["chu-de"];
  const db = await adminPage(isNew ? "/quan-tri" : `/quan-tri/bai/${slug}`);
  if (!db) return <NoAccess />;

  if (isNew) {
    const unit = units.find((u) => u.slug === chosen);
    if (!unit) notFound();
    return <Shell><Editor key="moi" slug={null} unit={unit.slug} unitTitle={unit.title} title="" content={emptyContent} status="none" /></Shell>;
  }
  const { data: row, error } = await db.from("lessons").select("unit_slug,title,status,content").eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  const slot = units.find((u) => u.lessons.some((l) => l.slug === slug));
  const unit = slot ?? units.find((u) => u.slug === row?.unit_slug);
  if (!unit || (!row && !slot)) notFound();
  return (
    <Shell>
      <Editor key={slug} slug={slug} unit={unit.slug} unitTitle={unit.title} canDelete={Boolean(row)}
        title={row?.title ?? unit.lessons.find((l) => l.slug === slug)!.title}
        content={row ? cleanContent(row.content) : emptyContent} status={row ? (row.status as "draft" | "published") : "none"} />
    </Shell>
  );
}
