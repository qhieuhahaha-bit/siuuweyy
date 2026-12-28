import { getContent } from "@/lib/content";

export const dynamic = "force-static";
export const revalidate = 300;
/** Câu hỏi của mọi bài đã đăng, chỉ tải khi người học mở phần kiểm tra. */
export async function GET() {
  const { stages, lessons } = await getContent();
  return Response.json(stages.flatMap((s) => s.units.flatMap((u) => u.lessons.filter((l) => lessons[l.slug]).map((l) => ({ slug: l.slug, stage: s.id, quiz: lessons[l.slug].quiz })))));
}
