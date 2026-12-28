import type { Metadata } from "next";
import Link from "next/link";
import { PracticeTabs } from "@/components/PracticeTabs";
import { grammar } from "@/lib/grammar";
import { bands } from "@/lib/shadowing";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Ngữ pháp", description: "Ngữ pháp tiếng Anh từ A1 đến C1: giải thích ngắn, lỗi người Việt hay gặp và bài tập." };
export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="ngu-phap">
        <h1>Ngữ pháp</h1>
      </Scene>
      <PracticeTabs />
      <p className="lead">Mỗi bài đọc trong hai phút, làm sáu câu hỏi và xếp ba câu.</p>
      <div className="rules grammar-list">
        {bands.map((b) => (
          <section key={b.id}>
            <div><h2>{b.id}. {b.name}</h2></div>
            <ul>{grammar.filter((g) => g.band === b.id).map((g) => <li key={g.id}><Link href={`/ngu-phap/${g.id}`}>{g.title}</Link></li>)}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}
