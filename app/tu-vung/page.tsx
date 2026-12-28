import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Scene } from "@/components/Scene";
import { SetList } from "@/components/SetList";
import { WordSearch } from "@/components/WordSearch";
import { stages } from "@/lib/curriculum";
import { wordSets, wordTotal } from "@/lib/vocabulary-index";

export const metadata: Metadata = { title: "Từ vựng" };
const n = (x: number) => x.toLocaleString("vi-VN");

export default function Page() {
  return (
    <div className="words-page">
      <Reveal />
      <div className="wrap simple sea sea-part">
        <Scene art="tu-vung">
          <h1>Từ vựng</h1>
          <p className="lead">{n(wordTotal)} từ thông dụng, chia thành {wordSets.length} bộ nhỏ theo ba chặng. Mỗi từ có phiên âm, nghĩa và một câu ví dụ.</p>
        </Scene>
        <WordSearch />
      </div>
      {stages.map((stage) => {
        const sets = wordSets.filter((s) => s.stage === stage.id);
        if (!sets.length) return null;
        return (
          <section key={stage.id} id={stage.id} className={`set-stage stage-${stage.id}`}>
            <div className="set-head">
              <img src={`/tranh/luyen/chang-${stage.id}.svg`} alt="" width={420} height={300} loading="lazy" />
              <h2>{stage.name}</h2>
              <p>{n(sets.reduce((t, s) => t + s.count, 0))} từ trong {sets.length} bộ</p>
            </div>
            <SetList sets={sets} />
          </section>
        );
      })}
      <section className="wrap source" id="nguon">
        <h2>Nguồn từ vựng</h2>
        <p>Từ được chọn theo độ thông dụng trong dữ liệu <a href="https://github.com/rspeer/wordfreq">wordfreq</a> (CC BY-SA 4.0). Dữ liệu này gộp nhiều nguồn, có phụ đề phim từ <a href="http://www.opensubtitles.org/">OpenSubtitles</a> và danh sách SUBTLEX của Marc Brysbaert cùng cộng sự, vốn được chia sẻ tự do. Mức độ khó tham khảo bộ dữ liệu của <a href="https://github.com/Maximax67/cefrpy">cefrpy</a>, có dùng danh sách <a href="https://cefr-j.org/">CEFR-J</a>.</p>
        <p>Phiên âm giọng Mỹ được chuyển tự động từ <a href="http://www.speech.cs.cmu.edu/cgi-bin/cmudict">CMU Pronouncing Dictionary</a>. Từ có nhiều cách đọc chỉ hiện một cách.</p>
        <p>Nghĩa tiếng Việt và câu ví dụ do AI soạn riêng cho website này, có thể còn chỗ chưa chuẩn.</p>
        <p>Giọng đọc trong bài học và kho từ là giọng nhân tạo, thu sẵn bằng <a href="https://github.com/hexgrad/kokoro">Kokoro</a> (Apache 2.0).</p>
      </section>
    </div>
  );
}
