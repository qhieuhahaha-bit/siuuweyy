import type { Metadata } from "next";
import { WeekTest } from "@/components/DayWords";
import { PlanTabs } from "@/components/PlanTabs";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Kiểm tra lại từ", description: "Kiểm tra lại những từ đã học trong các buổi vừa rồi." };

export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="tu-vung">
        <h1>Kiểm tra lại từ</h1>
      </Scene>
      <PlanTabs />
      <WeekTest />
    </div>
  );
}
