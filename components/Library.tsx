"use client";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { library, loadLong, type Entry, type Folder, type LongLesson } from "@/lib/library";
import { folderPercent, percent, stateOf, useScores } from "@/lib/scores";
import { bands } from "@/lib/shadowing";
import { stopSpeaking } from "@/lib/speech";
import { ScoreCard, Stars } from "./ScoreCard";

type Kind = "h" | "c";
const says = { good: "Bài đạt từ 70%", low: "Bài chưa đạt 70%", none: "Bạn chưa làm bài này" };
/** Hình đứng cạnh tên mỗi nhóm thư mục, lấy từ tranh đồ vật của các bài học. */
const pictures: Record<string, string> = { ngan: "goi-ca-phe", de: "noi-ve-tinh-cach", kho: "hoi-nha-tuyen-dung", ch: "o-san-bay", tn: "hoi-tham-ban-be", pb: "ta-ngoai-hinh", ht: "nganh-hoc", np: "trong-lop-hoc", tr: "chao-nguoi-moi-gap", mt: "hoi-duong", kh: "ta-trieu-chung" };
const span = (list: Entry[]) => { const b = bands.filter((x) => list.some((e) => e.band === x.id)); return b.length > 1 ? `${b[0].id} đến ${b.at(-1)!.id}` : b[0]?.id; };

/** Kho bài xếp theo thư mục, dùng chung cho Shadowing và Nghe chép. */
export function Library({ kind, path, children }: { kind: Kind; path: string; children: (e: Entry, next: { title: string; open: () => void }) => React.ReactNode }) {
  const params = useSearchParams();
  const scores = useScores();
  const [group, setGroup] = useState("");
  const [band, setBand] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const groups = library[kind];
  const folders = groups.flatMap((g) => g.folders);
  const lesson = params.get("bai");
  const folder = folders.find((f) => (lesson ? f.entries.some((e) => e.id === lesson) : f.id === params.get("muc")));
  const entry = lesson ? folder?.entries.find((e) => e.id === lesson) : undefined;
  const go = (query: string) => {
    stopSpeaking();
    window.history.pushState(null, "", query ? `${path}?${query}` : path);
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));
  };
  useEffect(() => stopSpeaking, [lesson]);
  const of = (e: Entry) => percent(scores[`${kind}:${e.id}`]);
  const card = (f: Folder) => {
    const list = f.entries.map(of);
    const value = folderPercent(list);
    const done = list.filter((v) => v !== null).length;
    return <ScoreCard key={f.id} title={f.title} note={`${f.entries.length} bài, ${span(f.entries)}`} value={value} status={value === null ? "Bạn chưa học thư mục này" : `Đã làm ${done} trên ${list.length} bài`} open={() => go(`muc=${f.id}`)} />;
  };

  if (folder && entry) {
    const next = folder.entries[(folder.entries.indexOf(entry) + 1) % folder.entries.length];
    return (
      <div className="library" ref={top}>
        <div className="controls"><button className="toggle" onClick={() => go(`muc=${folder.id}`)}><ArrowLeftIcon aria-hidden /> {folder.title}</button><Stars value={of(entry)} /><span className="small">{of(entry) === null ? says.none : `Điểm của bài: ${of(entry)}%`}</span></div>
        <div key={entry.id}>{children(entry, { title: next.title, open: () => go(`bai=${next.id}`) })}</div>
      </div>
    );
  }
  if (folder) {
    const value = folderPercent(folder.entries.map(of));
    return (
      <div className="library" ref={top}>
        <div className="controls"><button className="toggle" onClick={() => go("")}><ArrowLeftIcon aria-hidden /> Tất cả thư mục</button></div>
        <div className="library-head"><h2>{folder.title}</h2><p className="controls"><Stars value={value} /><span>{value === null ? "Bạn chưa làm bài nào ở đây." : `Cả thư mục đạt ${value}%.`}</span></p></div>
        <ul className="score-grid">{folder.entries.map((e) => <ScoreCard key={e.id} title={e.title} tag={e.band} note={e.note} value={of(e)} status={says[stateOf(of(e))]} open={() => go(`bai=${e.id}`)} />)}</ul>
        {folder.entries[0].seconds && !folder.id.startsWith("de-") && <Credit />}
      </div>
    );
  }
  const shown = groups.filter((g) => !group || g.id === group).map((g) => ({ ...g, folders: g.folders.filter((f) => !band || f.entries.some((e) => e.band === band)) })).filter((g) => g.folders.length);
  const total = groups.flatMap((g) => g.folders.flatMap((f) => f.entries));
  return (
    <div className="library" ref={top}>
      <p className="lead">{total.filter((e) => e.seconds).length} bài nói dài từ 2 phút trở lên, thêm {total.filter((e) => !e.seconds).length} bài ngắn, xếp trong {folders.length} thư mục. Chọn chủ đề bạn thích.</p>
      <div className="controls" role="group" aria-label="Nhóm thư mục">
        <button className="toggle" aria-pressed={!group} onClick={() => setGroup("")}>Tất cả</button>
        {groups.map((g) => <button key={g.id} className="toggle" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>{g.title}</button>)}
      </div>
      <div className="controls" role="group" aria-label="Trình độ">
        <button className="toggle" aria-pressed={!band} onClick={() => setBand("")}>Mọi trình độ</button>
        {bands.map((b) => <button key={b.id} className="toggle" aria-pressed={band === b.id} onClick={() => setBand(b.id)}>{b.id}</button>)}
      </div>
      <p className="legend"><span data-state="good">Đạt từ 70%</span><span data-state="low">Dưới 70%</span><span data-state="none">Chưa làm</span></p>
      {shown.map((g) => (
        <section key={g.id} aria-labelledby={`nhom-${g.id}`}>
          <div className="group-head">
            <img src={`/tranh/vat/${pictures[g.id] ?? pictures.ngan}.svg`} alt="" width={640} height={360} loading="lazy" />
            <div>
              <h2 id={`nhom-${g.id}`}>{g.title}</h2>
              <p>{g.note}</p>
            </div>
          </div>
          <ul className="score-grid">{g.folders.map(card)}</ul>
        </section>
      ))}
      <p className="small">Điểm của bài tính trên mọi câu, câu chưa làm tính 0. Điểm thư mục là trung bình các bài. Từ 40% được một sao, từ 70% hai sao, từ 90% ba sao. Chưa đăng nhập thì điểm chỉ lưu trên trình duyệt này.</p>
      <Credit />
    </div>
  );
}

const Credit = () => <p className="small">Bài dài từ A2 trở lên dùng chữ và giọng đọc của VOA Learning English, nội dung thuộc phạm vi công cộng: <a className="link" href="https://learningenglish.voanews.com" target="_blank" rel="noreferrer">learningenglish.voanews.com</a>. Bản dịch tiếng Việt do website thực hiện.</p>;

/** Tải chữ và mốc thời gian của một bài dài. */
export function Long({ id, children }: { id: string; children: (d: LongLesson) => React.ReactNode }) {
  const [state, setState] = useState<{ d?: LongLesson; bad?: boolean; turn: number }>({ turn: 0 });
  useEffect(() => {
    let live = true;
    loadLong(id).then((d) => live && setState((s) => ({ ...s, d })), () => live && setState((s) => ({ ...s, bad: true })));
    return () => void (live = false);
  }, [id, state.turn]);
  if (state.d) return <>{children(state.d)}</>;
  if (state.bad) return <div className="notice" role="alert"><p>Chưa tải được bài này. Kiểm tra mạng rồi thử lại.</p><button className="toggle" onClick={() => setState({ turn: state.turn + 1 })}>Tải lại</button></div>;
  return <p role="status">Đang tải bài</p>;
}
