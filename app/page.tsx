import { ArrowRightIcon, BooksIcon, ChatsCircleIcon, MicrophoneIcon, StairsIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Dialogue } from "@/components/Dialogue";
import { Featured, Listen } from "@/components/HeroTools";
import { Roadmap } from "@/components/Roadmap";
import { Water } from "@/components/Water";
import { Topics } from "@/components/Topics";
import { findLesson } from "@/lib/curriculum";
import { getContent } from "@/lib/content";
import { lessons as builtIn } from "@/lib/lessons";
import { wordTotal } from "@/lib/vocabulary-index";

const opener = "chao-nguoi-moi-gap";
const picks = ["goi-ca-phe", "hoi-duong", "o-san-bay", "thu-do", "ta-trieu-chung", "gioi-thieu-ban-than"];
export const revalidate = 300;

export default async function Home() {
  const { stages, lessons, ready } = await getContent();
  const first = lessons[opener] ? opener : ready[0];
  const sample = lessons[first] ?? builtIn[opener];
  const start = first ? `/bai-hoc/${first}` : "/lo-trinh";
  return (
    <>
      <div className="stagebox">
        <section className="hero">
          <img className="hero-view" src="/tranh/bien.svg" alt="" width={1600} height={900} fetchPriority="high" />
          <div className="hero-text">
            <h1><span>Mỗi ngày một</span> <span>cuộc trò chuyện</span></h1>
            <p className="lead">Học tiếng Anh giao tiếp miễn phí, từ câu chào đầu tiên đến buổi phỏng vấn thực tập.</p>
            <div className="controls">
              <Link className="pill" href={start}>Học bài đầu tiên <span className="pill-end"><ArrowRightIcon aria-hidden /></span></Link>
              <Listen text={sample.dialogue[0].en} />
            </div>
          </div>
        </section>
        <div className="dock">
          <Featured items={picks.filter((s) => lessons[s]).map((slug) => ({ slug, title: findLesson(stages, slug)!.lesson.title, goal: lessons[slug].goal }))} />
          <ul className="facts">
            <li><ChatsCircleIcon aria-hidden /><strong>{ready.length}</strong><span>bài hội thoại</span></li>
            <li><BooksIcon aria-hidden /><strong>{wordTotal.toLocaleString("vi-VN")}</strong><span>từ có ví dụ</span></li>
            <li><StairsIcon aria-hidden /><strong>{stages.length}</strong><span>trình độ</span></li>
          </ul>
          <Link className="say-card" href="/luyen-noi">
            <span><img src="/tranh/nguoi/linh.svg" alt="" width={48} height={48} /><span className="pill-end"><MicrophoneIcon aria-hidden /></span></span>
            <strong>Nói thử một câu</strong>
            <small>Nghe mẫu, ghi âm rồi nghe lại giọng mình.</small>
          </Link>
        </div>
      </div>

      <section className="sample">
        <div className="sample-water"><Water mode="pool" /></div>
        <div className="sample-body">
          <h2>Nghe một đoạn trong bài đầu tiên</h2>
          <p className="lead">{sample.scene}</p>
          <p>Sau khi nghe, bạn học từ mới bằng thẻ lật, ghi âm giọng mình để nghe lại, rồi trả lời vài câu hỏi ngắn.</p>
          <Dialogue lines={sample.dialogue.slice(0, 4)} id="sample" scene={first ?? opener} />
        </div>
      </section>

      <section className="pick wrap">
        <h2>Bạn sắp gặp tình huống nào?</h2>
        <Topics items={picks.filter((s) => lessons[s]).map((slug) => ({ slug, title: findLesson(stages, slug)!.lesson.title }))} />
        <Link className="link" href="/chu-de">Xem tất cả {ready.length} tình huống</Link>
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
