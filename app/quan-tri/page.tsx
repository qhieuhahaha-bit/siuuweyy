import type { Metadata } from "next";
import Link from "next/link";
import { NoAccess, Shell } from "@/components/admin/Shell";
import { adminPage } from "@/lib/admin";
import { mergeStages } from "@/lib/content";

export const metadata: Metadata = { title: "Quản trị bài học", robots: { index: false } };
const labels = { published: "Đã đăng", draft: "Bản nháp", none: "Chưa soạn" };

export default async function Page() {
  const db = await adminPage("/quan-tri");
  if (!db) return <NoAccess />;
  const { data, error } = await db.from("lessons").select("slug,unit_slug,title,status").order("created_at").order("slug");
  if (error) return <Shell tab="bai"><h1>Bài học</h1><p className="notice notice-error">Không tải được danh sách bài. Hãy tải lại trang.</p></Shell>;

  const status = new Map(data.map((r) => [r.slug, r.status as "draft" | "published"]));
  const stages = mergeStages(data);
  const total = stages.flatMap((s) => s.units).flatMap((u) => u.lessons).length;
  const count = (s: string) => data.filter((r) => r.status === s).length;
  return (
    <Shell tab="bai">
      <h1>Bài học</h1>
      <p className="lead">{count("published")} bài đã đăng, {count("draft")} bản nháp, {total - data.length} bài chưa soạn.</p>
      {stages.map((stage) => (
        <section key={stage.id} className={`admin-stage admin-${stage.id}`}>
          <h2>{stage.name}</h2>
          <div className="admin-units">
            {stage.units.map((u) => (
              <div key={u.slug}>
                <h3>{u.title}</h3>
                <ul>
                  {u.lessons.map((l) => {
                    const s = status.get(l.slug) ?? "none";
                    return (
                      <li key={l.slug}>
                        <Link href={`/quan-tri/bai/${l.slug}`}>{l.title}</Link>
                        <span className={`status status-${s}`}>{labels[s]}</span>
                      </li>
                    );
                  })}
                </ul>
                <Link className="link" href={`/quan-tri/bai/moi?chu-de=${u.slug}`}>Thêm bài<span className="sr"> vào {u.title}</span></Link>
              </div>
            ))}
          </div>
        </section>
      ))}
    </Shell>
  );
}
