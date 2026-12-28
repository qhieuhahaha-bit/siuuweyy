import type { Metadata } from "next";
import { Suspense } from "react";
import { PhatAm } from "@/components/PhatAm";
import { PracticeTabs } from "@/components/PracticeTabs";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Phát âm IPA", description: "40 âm tiếng Anh giọng Mỹ, quy tắc nối âm, trọng âm và ngữ điệu." };
export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="phat-am">
        <h1>Phát âm</h1>
      </Scene>
      <PracticeTabs />
      <Suspense><PhatAm /></Suspense>
    </div>
  );
}
