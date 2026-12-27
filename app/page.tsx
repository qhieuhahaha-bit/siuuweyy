import Link from "next/link";
import { Collage } from "@/components/Collage";
import { Dialogue } from "@/components/Dialogue";
import { Roadmap } from "@/components/Roadmap";
import { Water } from "@/components/Water";
import { getContent } from "@/lib/content";
import { lessons as builtIn } from "@/lib/lessons";

const opener = "chao-nguoi-moi-gap";
export const revalidate = 300;

export default async function Home() {
  const { stages, lessons, ready } = await getContent();
  const first = lessons[opener] ? opener : ready[0];
  const sample = lessons[first] ?? builtIn[opener];
  const start = first ? `/bai-hoc/${first}` : "/lo-trinh";
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1><span>Mỗi ngày </span><span>một cuộc </span><span>trò chuyện</span></h1>
          <p className="lead">Bài học tiếng Anh giao tiếp miễn phí cho sinh viên và người mất gốc, đi từ câu chào đầu tiên đến buổi phỏng vấn thực tập.</p>
          <div className="controls">
            <Link className="btn" href={start}>Học bài đầu tiên</Link>
            <Link className="link" href="/lo-trinh">Xem lộ trình</Link>
          </div>
        </div>
        <Collage />
      </section>

      <section className="sample">
        <div className="sample-water"><Water mode="pool" /></div>
        <div className="sample-body">
          <h2>Nghe một đoạn trong bài đầu tiên</h2>
          <p className="lead">{sample.scene}</p>
          <p>Sau khi nghe, bạn học từ mới bằng thẻ lật, nói lại vào micro để máy kiểm tra, rồi trả lời vài câu hỏi ngắn.</p>
          <Dialogue lines={sample.dialogue.slice(0, 4)} id="sample" />
        </div>
      </section>

      <section className="roadmap">
        <h2 className="wrap">Từ bờ cát ra nước sâu</h2>
        <Roadmap stages={stages} ready={ready} level={3} />
      </section>

      <section className="closing">
        <Water mode="shore" />
        <Link className="disc" href={start}><span>Bắt đầu với một câu chào</span></Link>
      </section>
    </>
  );
}
