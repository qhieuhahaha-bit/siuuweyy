import type { Metadata } from "next";
import { ReviewTabs } from "@/components/ReviewTabs";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Ôn tập" };
export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="on-tap">
        <h1>Ôn tập</h1>
      </Scene>
      <ReviewTabs />
    </div>
  );
}
