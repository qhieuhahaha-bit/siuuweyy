import type { Metadata } from "next";
import { MyPlan } from "@/components/MyPlan";
import { PlanTabs } from "@/components/PlanTabs";
import { getContent } from "@/lib/content";
import { onlyReady } from "@/lib/curriculum";

export const revalidate = 300;
export const metadata: Metadata = { title: "Lộ trình của bạn", description: "Trả lời vài câu hỏi để có lịch học tiếng Anh từng ngày, hợp với mục tiêu và thời gian của bạn." };

export default async function Page() {
  const { stages, ready } = await getContent();
  return (
    <div className="wrap simple my-plan">
      <PlanTabs />
      <MyPlan stages={onlyReady(stages, ready)} />
    </div>
  );
}
