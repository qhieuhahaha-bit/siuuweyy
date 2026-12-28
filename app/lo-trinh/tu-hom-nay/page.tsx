import type { Metadata } from "next";
import { DayWords } from "@/components/DayWords";
import { PlanTabs } from "@/components/PlanTabs";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Từ vựng hôm nay", description: "Danh sách từ mới của buổi học hôm nay, thẻ lật và ba phần kiểm tra." };

export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="tu-vung">
        <h1>Từ vựng hôm nay</h1>
      </Scene>
      <PlanTabs />
      <DayWords />
    </div>
  );
}
