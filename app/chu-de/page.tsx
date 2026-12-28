import type { Metadata } from "next";
import { Suspense } from "react";
import { Scene } from "@/components/Scene";
import { TopicBrowser, TopicList } from "@/components/TopicBrowser";
import { getContent } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Chủ đề", description: "Chọn tình huống giao tiếp tiếng Anh bằng tranh." };

export default async function Page() {
  const { stages, ready } = await getContent();
  return (
    <div className="wrap simple sea">
      <Scene art="chu-de">
        <h1>Chủ đề</h1>
        <p className="lead">Chọn tình huống bạn sắp gặp. Mỗi tranh mở ra một bài có hội thoại, từ vựng và phần luyện nói.</p>
      </Scene>
      <Suspense fallback={<TopicList stages={stages} ready={ready} pick="" />}><TopicBrowser stages={stages} ready={ready} /></Suspense>
    </div>
  );
}
