import type { Metadata } from "next";
import { EasyTest } from "@/components/DayWords";
import { PlanTabs } from "@/components/PlanTabs";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Kiểm tra nhanh từ dễ", description: "Hỏi nhanh các từ dễ hơn trình độ: đúng thì bỏ qua, sai thì vào lịch học." };

export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="tu-vung">
        <h1>Kiểm tra nhanh từ dễ</h1>
      </Scene>
      <PlanTabs />
      <EasyTest />
    </div>
  );
}
