import type { Metadata } from "next";
import { Suspense } from "react";
import { SpeakRoom } from "@/components/SpeakRoom";
import { PracticeTabs } from "@/components/PracticeTabs";
import { getContent } from "@/lib/content";
import { Scene } from "@/components/Scene";

export const revalidate = 300;
export const metadata: Metadata = { title: "Luyện nói", description: "Nghe câu mẫu, nói vào micro và nghe lại giọng của mình." };

export default async function Page() {
  const { stages, lessons } = await getContent();
  const units = stages.flatMap((s) => s.units).map((u) => ({
    slug: u.slug,
    title: u.title,
    lessons: u.lessons.filter((l) => lessons[l.slug]).map((l) => ({ ...l, speak: lessons[l.slug].speak })),
  })).filter((u) => u.lessons.length);
  return (
    <div className="wrap simple sea">
      <Scene art="luyen-noi">
        <h1>Câu mẫu</h1>
      </Scene>
      <PracticeTabs />
      <p className="lead">Nghe câu mẫu, bấm micro rồi nói lại. Máy cho biết đã nghe ra những từ nào.</p>
      <Suspense><SpeakRoom units={units} /></Suspense>
    </div>
  );
}
