import type { Metadata } from "next";
import { Roadmap } from "@/components/Roadmap";
import { units } from "@/lib/curriculum";
import { lessons } from "@/lib/lessons";

export const metadata: Metadata = { title: "Lộ trình" };

export default function Page() {
  const total = units.reduce((n, u) => n + u.lessons.length, 0);
  return (
    <div className="roadmap-page">
      <div className="wrap page-head">
      <h1>Lộ trình</h1>
      <p className="lead">{units.length} chủ đề, {total} bài. Hiện có {Object.keys(lessons).length} bài học được ngay, các bài khác đang soạn.</p>
      </div>
      <Roadmap ready={Object.keys(lessons)} level={2} />
    </div>
  );
}
