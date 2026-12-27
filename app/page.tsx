import Link from "next/link";
import { Collage } from "@/components/Collage";
import { Dialogue } from "@/components/Dialogue";
import { Roadmap } from "@/components/Roadmap";
import { Water } from "@/components/Water";
import { lessons } from "@/lib/lessons";

const first = "chao-nguoi-moi-gap";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1><span>Mỗi ngày </span><span>một cuộc </span><span>trò chuyện</span></h1>
          <p className="lead">Bài học tiếng Anh giao tiếp miễn phí cho sinh viên và người mất gốc, đi từ câu chào đầu tiên đến buổi phỏng vấn thực tập.</p>
          <div className="controls">
            <Link className="btn" href={`/bai-hoc/${first}`}>Học bài đầu tiên</Link>
            <Link className="link" href="/lo-trinh">Xem lộ trình</Link>
          </div>
        </div>
        <Collage />
      </section>

      <section className="sample">
        <div className="sample-water"><Water mode="pool" /></div>
        <div className="sample-body">
          <h2>Nghe một đoạn trong bài đầu tiên</h2>
          <p className="lead">{lessons[first].scene}</p>
          <p>Sau khi nghe, bạn học từ mới bằng thẻ lật, nói lại vào micro để máy kiểm tra, rồi trả lời bốn câu hỏi ngắn.</p>
          <Dialogue lines={lessons[first].dialogue.slice(0, 4)} id="sample" />
        </div>
      </section>

      <section className="roadmap">
        <h2 className="wrap">Từ bờ cát ra nước sâu</h2>
        <Roadmap ready={Object.keys(lessons)} level={3} />
      </section>

      <section className="closing">
        <Water mode="shore" />
        <Link className="disc" href={`/bai-hoc/${first}`}><span>Bắt đầu với một câu chào</span></Link>
      </section>
    </>
  );
}
