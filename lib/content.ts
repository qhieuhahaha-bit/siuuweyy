import "server-only";
import { createClient } from "@supabase/supabase-js";
import { stages as baseStages, type Stage } from "./curriculum";
import { cleanContent, findProblems } from "./lesson-schema";
import { lessons as firstLessons, type LessonContent } from "./lessons";
import { moreLessons } from "./lessons-more";
import { authReady, supabaseKey, supabaseUrl } from "./supabase/config";

export const LESSONS_TAG = "lessons";
type Row = { slug: string; unit_slug: string; title: string };

/** Khung 48 bài trong code, cộng thêm các bài quản trị viên tự tạo; tên bài lấy theo cơ sở dữ liệu. */
export function mergeStages(rows: Row[]): Stage[] {
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  const known = new Set(baseStages.flatMap((s) => s.units).flatMap((u) => u.lessons).map((l) => l.slug));
  return baseStages.map((s) => ({
    ...s,
    units: s.units.map((u) => ({
      ...u,
      lessons: [
        ...u.lessons.map((l) => ({ slug: l.slug, title: bySlug.get(l.slug)?.title ?? l.title })),
        ...rows.filter((r) => r.unit_slug === u.slug && !known.has(r.slug)).map((r) => ({ slug: r.slug, title: r.title })),
      ],
    })),
  }));
}

export type Content = { stages: Stage[]; lessons: Record<string, LessonContent>; ready: string[] };
const builtIn: Record<string, LessonContent> = { ...firstLessons, ...moreLessons };
const fallback: Content = { stages: baseStages, lessons: builtIn, ready: Object.keys(builtIn) };

let lastGood: Content | null = null;

/** Bài đã đăng. Chưa có Supabase, hoặc chưa tạo bảng, thì dùng các bài có sẵn trong code. */
export async function getContent(): Promise<Content> {
  if (!authReady) return fallback;
  const db = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (url, init) => fetch(url, { ...init, next: { tags: [LESSONS_TAG], revalidate: 300 } }) },
  });
  const { data, error } = await db.from("lessons").select("slug,unit_slug,title,content").eq("status", "published").order("created_at").order("slug");
  if (error) {
    const missing = error.code === "PGRST205" || error.code === "42P01";
    // Lỗi tạm thời: dùng lại lần đọc gần nhất. Nếu chưa có, báo lỗi để Next.js giữ bản trang cũ.
    if (!missing && lastGood) return lastGood;
    if (!missing && process.env.NEXT_PHASE !== "phase-production-build") throw new Error(`Không đọc được bài học: ${error.message}`);
    console.warn(`Dùng bài học có sẵn trong code: ${error.message}`);
    return fallback;
  }
  const rows = data.map((r) => ({ ...r, content: cleanContent(r.content) })).filter((r) => !findProblems(r.title, r.content).length);
  const stages = mergeStages(rows);
  const lessons = Object.fromEntries(rows.map((r) => [r.slug, r.content]));
  const ready = stages.flatMap((s) => s.units).flatMap((u) => u.lessons).map((l) => l.slug).filter((s) => lessons[s]);
  return (lastGood = { stages, lessons, ready });
}
