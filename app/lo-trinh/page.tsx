import type { Metadata } from "next";
import { TodayCard } from "@/components/MyPlan";
import { Phases } from "@/components/Phases";
import { Roadmap } from "@/components/Roadmap";
import { Reveal } from "@/components/Reveal";
import { Scene } from "@/components/Scene";
import { getContent } from "@/lib/content";
import { onlyReady } from "@/lib/curriculum";

export const revalidate = 300;

export const metadata: Metadata = { title: "Lộ trình" };

export default async function Page() {
  const { stages, ready } = await getContent();
  const units = stages.flatMap((s) => s.units);
  const total = units.reduce((n, u) => n + u.lessons.length, 0);
  return (
    <div className="roadmap-page">
      <Reveal />
      <div className="wrap simple sea sea-part">
        <Scene art="lo-trinh">
          <h1>Lộ trình</h1>
          <p className="lead">{units.length} khóa học theo chủ đề, {total} bài, chia theo ba trình độ. Hiện có {ready.length} bài học được ngay{ready.length < total ? ", các bài khác đang soạn" : ""}.</p>
        </Scene>
        <TodayCard stages={onlyReady(stages, ready)} />
        <Phases />
      </div>
      <Roadmap stages={stages} ready={ready} level={2} filter />
    </div>
  );
}
