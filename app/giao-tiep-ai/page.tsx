import type { Metadata } from "next";
import { connection } from "next/server";
import { Chat } from "@/components/Chat";
import { authReady } from "@/lib/supabase/config";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Giao tiếp với AI" };
export default async function Page() {
  await connection(); // đọc biến môi trường lúc mở trang, không phải lúc build
  return (
    <div className="wrap simple sea talk-page">
      <Scene art="giao-tiep-ai">
        <h1>Giao tiếp với AI</h1>
      </Scene>
      <p className="lead">Chọn tình huống rồi trò chuyện bằng giọng nói hoặc gõ chữ. AI trả lời ngắn và sửa giúp câu chưa đúng.</p>
      <Chat ready={authReady && Boolean(process.env.GEMINI_API_KEY)} />
    </div>
  );
}
