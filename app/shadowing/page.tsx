import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Shadowing } from "@/components/Shadowing";
import { PracticeTabs } from "@/components/PracticeTabs";
import { aiReady } from "@/lib/gemini";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Shadowing", description: "Nghe từng câu rồi nói lại, xem nhận xét về từ và ngữ điệu, từ A1 đến C1." };
export default async function Page() {
  await connection(); // đọc biến môi trường lúc mở trang, không phải lúc build
  return (
    <div className="wrap simple sea">
      <Scene art="shadowing">
        <h1>Shadowing</h1>
      </Scene>
      <PracticeTabs />
      <Suspense><Shadowing ai={aiReady()} /></Suspense>
    </div>
  );
}
