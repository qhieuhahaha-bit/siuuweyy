import type { Metadata } from "next";
import { PlanTabs } from "@/components/PlanTabs";
import { Stats } from "@/components/Stats";
import { getContent } from "@/lib/content";
import { onlyReady } from "@/lib/curriculum";

export const revalidate = 300;
export const metadata: Metadata = { title: "Tiến độ", description: "Bài đã học, từ đã học, chuỗi ngày học và thời gian học trong tuần của bạn." };

export default async function Page() {
  const { stages, ready } = await getContent();
  return (
    <div className="wrap simple my-plan stats">
      <PlanTabs />
      <Stats stages={onlyReady(stages, ready)} />
    </div>
  );
}
