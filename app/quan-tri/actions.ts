"use server";
import { updateTag } from "next/cache";
import { adminClient } from "@/lib/admin";
import { LESSONS_TAG } from "@/lib/content";
import { units } from "@/lib/curriculum";
import { cleanContent, findProblems, slugify, type Problem } from "@/lib/lesson-schema";

export type SaveResult = { ok: true; slug: string } | { ok: false; message: string; problems?: Problem[] };
const denied = "Bạn cần đăng nhập bằng tài khoản quản trị. Mở trang đăng nhập ở một thẻ khác, rồi quay lại bấm lưu.";

export async function saveLesson(input: { slug: string | null; unit: string; title: string; content: unknown; status: string }): Promise<SaveResult> {
  const db = await adminClient();
  if (!db) return { ok: false, message: denied };

  const title = String(input.title ?? "").normalize("NFC").trim().slice(0, 120);
  const content = cleanContent(input.content);
  const status = input.status === "published" ? "published" : "draft";
  if (!title) return { ok: false, message: "Chưa lưu được.", problems: [{ path: "title", message: "Nhập tên bài." }] };
  if (status === "published") {
    const problems = findProblems(title, content);
    if (problems.length) return { ok: false, message: "Chưa đăng được.", problems };
  }

  const slot = units.find((u) => u.lessons.some((l) => l.slug === input.slug));
  const unit = slot ?? units.find((u) => u.slug === input.unit);
  if (!unit) return { ok: false, message: "Không tìm thấy chủ đề này." };
  const row = { unit_slug: unit.slug, title, content, status };

  if (input.slug) {
    const query = slot
      ? db.from("lessons").upsert({ slug: input.slug, ...row }, { onConflict: "slug" })
      : db.from("lessons").update(row).eq("slug", input.slug);
    const { data, error } = await query.select("slug").maybeSingle();
    if (error || !data) return { ok: false, message: error ? "Chưa lưu được. Hãy thử lại sau ít phút." : "Bài này đã bị xóa." };
    updateTag(LESSONS_TAG);
    return { ok: true, slug: input.slug };
  }

  const base = slugify(title) || "bai-hoc";
  const taken = new Set(units.flatMap((u) => u.lessons).map((l) => l.slug));
  for (let n = 1; n <= 30; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (taken.has(slug)) continue;
    const { error } = await db.from("lessons").insert({ slug, ...row });
    if (!error) {
      updateTag(LESSONS_TAG);
      return { ok: true, slug };
    }
    if (error.code !== "23505") break; // 23505: trùng đường dẫn, thử số tiếp theo
  }
  return { ok: false, message: "Chưa lưu được. Hãy thử lại sau ít phút." };
}

export async function deleteLesson(slug: string): Promise<{ ok: boolean; message?: string }> {
  const db = await adminClient();
  if (!db) return { ok: false, message: denied };
  const { error } = await db.from("lessons").delete().eq("slug", String(slug));
  if (error) return { ok: false, message: "Chưa xóa được. Hãy thử lại sau ít phút." };
  updateTag(LESSONS_TAG);
  return { ok: true };
}
