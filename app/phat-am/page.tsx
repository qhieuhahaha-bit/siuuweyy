import type { Metadata } from "next";
import { Suspense } from "react";
import { PhatAm } from "@/components/PhatAm";
import { PracticeTabs } from "@/components/PracticeTabs";

export const metadata: Metadata = { title: "Phát âm IPA", description: "40 âm tiếng Anh giọng Mỹ, quy tắc nối âm, trọng âm và ngữ điệu." };
export default function Page() {
  return (
    <div className="wrap simple">
      <h1>Phát âm</h1>
      <PracticeTabs />
      <Suspense><PhatAm /></Suspense>
    </div>
  );
}
