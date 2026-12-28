import type { Metadata } from "next";
import { Suspense } from "react";
import { Dictate } from "@/components/Dictate";
import { PracticeTabs } from "@/components/PracticeTabs";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Nghe chép chính tả", description: "Nghe từng đoạn ngắn rồi gõ lại, có từ mới cấp B1, B2 và C1." };
export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="nghe-chep">
        <h1>Nghe chép chính tả</h1>
      </Scene>
      <PracticeTabs />
      <Suspense><Dictate /></Suspense>
    </div>
  );
}
