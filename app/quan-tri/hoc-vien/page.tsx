import type { Metadata } from "next";
import { NoAccess, Shell } from "@/components/admin/Shell";
import { adminPage } from "@/lib/admin";

export const metadata: Metadata = { title: "Học viên", robots: { index: false } };
type Learner = { email: string | null; joined_at: string; lessons_done: number; last_done_at: string | null };
const day = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function Page() {
  const db = await adminPage("/quan-tri/hoc-vien");
  if (!db) return <NoAccess />;
  const { data, error } = await db.rpc("admin_learners");
  const learners = (data ?? []) as Learner[];
  return (
    <Shell tab="hoc-vien">
      <h1>Học viên</h1>
      {error ? <p className="notice notice-error">Không tải được danh sách. Hãy tải lại trang.</p>
        : !learners.length ? <p className="lead">Chưa có ai tạo tài khoản.</p> : (
          <>
            <p className="lead">{learners.length === 500 ? "500 tài khoản mới nhất." : `${learners.length} tài khoản.`}</p>
            <div className="table" role="region" aria-label="Danh sách học viên" tabIndex={0}>
              <table>
                <thead><tr><th scope="col">Email</th><th scope="col">Ngày tham gia</th><th scope="col">Bài đã học</th><th scope="col">Học gần nhất</th></tr></thead>
                <tbody>
                  {learners.map((l, i) => (
                    <tr key={i}><td>{l.email ?? "Không có email"}</td><td>{day.format(new Date(l.joined_at))}</td><td>{l.lessons_done}</td><td>{l.last_done_at ? day.format(new Date(l.last_done_at)) : "Chưa học"}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
    </Shell>
  );
}
