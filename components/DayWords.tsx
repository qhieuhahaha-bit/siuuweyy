"use client";
import { CheckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { currentDay, easyWords, finishTask, gradeEasy, recentWords, usePlan, wordsOf } from "@/lib/plan-store";
import { stopSpeaking, useSpeechFailed } from "@/lib/speech";
import { grade, isKnown, loadAll, remembered, shuffle, toVocab, useMemory, type Vocab } from "@/lib/words";
import { Flashcards } from "./Flashcards";
import { WordItem } from "./WordSet";
import { WordTest, type Mode } from "./WordTest";
import { DoneStar } from "./DoneStar";

const home = "/lo-trinh/cua-toi";
const steps = ["Danh sách", "Thẻ lật", "Kiểm tra"];
const parts: { mode: Mode; name: string; note: string }[] = [
  { mode: "mean", name: "Chọn nghĩa đúng", note: "Nhìn từ tiếng Anh, chọn nghĩa." },
  { mode: "recall", name: "Tự nhớ lại", note: "Nhìn nghĩa, tự nhớ rồi gõ từ tiếng Anh." },
  { mode: "listen", name: "Nghe rồi gõ lại", note: "Nghe từ, gõ đúng chính tả." },
];
const Failed = () => <p className="notice notice-error" role="alert">Chưa tải được từ vựng. Kiểm tra mạng rồi tải lại trang.</p>;
const Loading = () => <p className="lead" role="status">Đang mở từ vựng.</p>;
const NoPlan = ({ old }: { old: boolean }) => (
  <>
    <p className="lead">{old ? "Lộ trình bạn đang dùng được tạo trước khi có phần từ vựng mỗi ngày. Trả lời lại câu hỏi để có lộ trình học hết 5.001 từ." : "Tạo lộ trình trước, bạn sẽ biết mỗi ngày học những từ nào."}</p>
    <Link className="btn" href={home}>Mở lộ trình</Link>
  </>
);

/** Từ mới của buổi đang học: xem danh sách, lật thẻ, rồi ba phần kiểm tra. */
export function DayWords() {
  const plan = usePlan();
  const memory = useMemory();
  const noVoice = useSpeechFailed();
  const [data, setData] = useState<{ day: number; words: Vocab[]; pool: Vocab[] } | null>(null);
  const [bad, setBad] = useState(false);
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(0);
  const [part, setPart] = useState<number | null>(null);
  const [scores, setScores] = useState<Record<number, number>>({}); // số từ sai ở từng phần
  const missed = useRef(new Set<string>());
  const heading = useRef<HTMLHeadingElement>(null);
  const ready = !!plan;
  useEffect(() => stopSpeaking, []);
  useEffect(() => {
    if (!plan?.answers.words || data) return;
    // Buổi vừa xong vẫn mở được cho tới khi người học bắt đầu buổi sau
    const now = currentDay(plan);
    const untouched = !plan.ticks.some((t) => t.startsWith(`${now}.`));
    const day = now > 0 && untouched && plan.picked?.[now - 1] && !plan.picked[now] ? now - 1 : Math.min(now, plan.days.length - 1);
    let live = true;
    Promise.all([wordsOf(day), loadAll()]).then(([words, all]) => live && setData({ day, words, pool: all.flatMap((s) => s.words.map(toVocab)) })).catch(() => live && setBad(true));
    return () => void (live = false);
  }, [ready, plan, data]);

  if (plan === undefined) return <Loading />;
  if (!plan?.answers.words) return <NoPlan old={!!plan} />;
  if (bad) return <Failed />;
  if (!data) return <Loading />;
  const { words, pool, day } = data;
  if (!words.length) return <><p className="lead">Buổi {day + 1} không có từ mới. Bạn đã học hết từ trong lộ trình.</p><Link className="btn" href={home}>Về lịch học</Link></>;

  const go = (i: number) => {
    stopSpeaking();
    setRound(round + 1);
    setPart(null);
    setStep(i);
    requestAnimationFrame(() => heading.current?.focus());
  };
  const endPart = (wrong: Vocab[]) => {
    const all = { ...scores, [part!]: wrong.length };
    setScores(all);
    setPart(null);
    requestAnimationFrame(() => heading.current?.focus());
    if (parts.some((_, i) => all[i] === undefined)) return;
    // Đủ ba phần: từ chưa sai lần nào mà chưa lật thẻ thì cũng tính là đã học
    for (const w of words) if (!missed.current.has(w.en) && !remembered()[w.en]) grade(w.en, true);
    finishTask("m");
  };
  const tested = parts.filter((_, i) => scores[i] !== undefined).length;
  const todo = parts.findIndex((_, i) => scores[i] === undefined);
  const nextSkill = plan.days[day]?.findIndex((t, i) => t[0] !== "m" && !plan.ticks.includes(`${day}.${i}`));
  return (
    <>
      <p className="lead">Buổi {day + 1}: {words.length} từ mới. Xem danh sách, lật thẻ cho nhớ, rồi làm đủ ba phần kiểm tra.</p>
      <nav className="steps" aria-label="Các bước học từ hôm nay">
        {steps.map((s, i) => <button key={s} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>{s}</button>)}
      </nav>
      <section className="day-words">
        <h2 ref={heading} tabIndex={-1}>{part === null ? steps[step] : parts[part].name}</h2>
        {noVoice && <p className="notice" role="status">Trình duyệt này không phát được giọng đọc tiếng Anh. Hãy thử Chrome, Edge hoặc Safari.</p>}
        {step === 0 && (
          <>
            <ul className="words">{words.map((w) => <WordItem key={w.en} w={w} known={isKnown(memory, w.en)} />)}</ul>
            <button className="btn" onClick={() => go(1)}>Học bằng thẻ lật</button>
          </>
        )}
        {step === 1 && (
          <Flashcards key={round} words={words}>
            <button className="btn" onClick={() => go(2)}>Làm bài kiểm tra</button>
            <button className="toggle" onClick={() => go(1)}>Lật lại từ đầu</button>
          </Flashcards>
        )}
        {step === 2 && part === null && (
          <>
            <ol className="test-parts">
              {parts.map((p, i) => (
                <li key={p.mode} data-done={scores[i] !== undefined || undefined}>
                  {scores[i] !== undefined && <DoneStar />}
                  <div><h3>{p.name}</h3><p>{scores[i] === undefined ? p.note : scores[i] ? `Đúng ngay ${words.length - scores[i]} trên ${words.length} từ.` : "Đúng tất cả ngay lần đầu."}</p></div>
                  <button className={i === todo ? "btn" : "toggle"} onClick={() => { setRound(round + 1); setPart(i); }}>{scores[i] === undefined ? "Bắt đầu" : "Làm lại"}</button>
                </li>
              ))}
            </ol>
            {tested === parts.length && (
              <div className="shadow-result one" role="status"><div>
                <h3><CheckIcon weight="bold" aria-hidden /> Xong từ mới của buổi {day + 1}</h3>
                <p>{missed.current.size ? `Các từ sẽ gặp lại trong mục Ôn tập: ${[...missed.current].join(", ")}.` : "Bạn không sai từ nào. Các từ này trở lại trong mục Ôn tập vào ngày mai."}</p>
                <div className="controls"><Link className="btn" href={home}>{nextSkill >= 0 ? "Làm việc tiếp theo" : "Về lịch học"}</Link></div>
              </div></div>
            )}
          </>
        )}
        {step === 2 && part !== null && (
          <WordTest key={round} words={words} pool={pool} mode={parts[part].mode} onDone={endPart} onAnswer={(w, right) => { if (!right) { missed.current.add(w.en); grade(w.en, false); } }} />
        )}
      </section>
    </>
  );
}

const mixed: Mode[] = ["recall", "listen", "mean"];
/** Kiểm tra lại tối đa 20 từ của các buổi vừa rồi, trộn cả ba kiểu câu hỏi. */
export function WeekTest() {
  const plan = usePlan();
  const [data, setData] = useState<{ words: Vocab[]; pool: Vocab[] } | null>(null);
  const [bad, setBad] = useState(false);
  const [wrong, setWrong] = useState<Vocab[] | null>(null);
  const [round, setRound] = useState(0);
  const has = !!plan?.answers.words;
  useEffect(() => {
    if (!has) return;
    let live = true;
    Promise.all([recentWords(), loadAll()]).then(([w, all]) => live && setData({ words: shuffle(w).slice(0, 20), pool: all.flatMap((s) => s.words.map(toVocab)) })).catch(() => live && setBad(true));
    return () => void (live = false);
  }, [has, round]);
  if (plan === undefined) return <Loading />;
  if (!has) return <NoPlan old={!!plan} />;
  if (bad) return <Failed />;
  if (!data) return <Loading />;
  if (!data.words.length) return <><p className="lead">Bạn chưa học từ nào trong các buổi vừa rồi, nên chưa có gì để kiểm tra lại.</p><Link className="btn" href="/lo-trinh/tu-hom-nay">Mở từ hôm nay</Link></>;
  if (wrong)
    return (
      <section className="day-words">
        <h2>Nhớ được {data.words.length - wrong.length} trên {data.words.length} từ</h2>
        <p className="lead">{wrong.length ? `Các từ quay lại mục Ôn tập: ${wrong.map((w) => w.en).join(", ")}.` : "Bạn nhớ hết các từ vừa hỏi."}</p>
        <div className="controls"><Link className="btn" href={home}>Về lịch học</Link><button className="toggle" onClick={() => { setWrong(null); setData(null); setRound(round + 1); }}>Kiểm tra lượt khác</button></div>
      </section>
    );
  return (
    <section className="day-words">
      <p className="lead">{data.words.length} từ lấy từ những buổi gần đây, trộn ba kiểu câu hỏi.</p>
      <WordTest key={round} words={data.words} pool={data.pool} mode={(i) => mixed[i % 3]} onAnswer={(w, right) => { if (!right) grade(w.en, false); }} onDone={(x) => { setWrong(x); finishTask("z"); }} />
    </section>
  );
}

/** Hỏi nhanh các từ dễ hơn trình độ: đúng thì bỏ qua luôn, sai thì vào lịch học. */
export function EasyTest() {
  const plan = usePlan();
  const [data, setData] = useState<Awaited<ReturnType<typeof easyWords>> | null>(null);
  const [bad, setBad] = useState(false);
  const [wrong, setWrong] = useState<Vocab[] | null>(null);
  const [round, setRound] = useState(0);
  const has = !!plan?.answers.words;
  useEffect(() => {
    if (!has) return;
    let live = true;
    easyWords().then((d) => live && setData(d)).catch(() => live && setBad(true));
    return () => void (live = false);
  }, [has, round]);
  if (plan === undefined) return <Loading />;
  if (!has) return <NoPlan old={!!plan} />;
  if (bad) return <Failed />;
  if (!data) return <Loading />;
  const left = data.left - (wrong ? data.list.length : 0);
  if (wrong || !data.list.length)
    return (
      <section className="day-words">
        <h2>{data.list.length ? `Bỏ qua được ${data.list.length - wrong!.length} từ` : "Không còn từ dễ nào cần kiểm tra"}</h2>
        {!!wrong?.length && <p className="lead">{wrong.length} từ được đưa vào lịch học: {wrong.map((w) => w.en).join(", ")}.</p>}
        <p>{left ? `Còn ${left.toLocaleString("vi")} từ dễ chưa kiểm tra. Mỗi buổi học sẽ có một lượt, bạn cũng có thể làm tiếp ngay.` : "Bạn đã đi qua hết các từ dễ hơn trình độ của mình."}</p>
        <div className="controls"><Link className="btn" href={home}>Về lịch học</Link>{left > 0 && <button className="toggle" onClick={() => { setWrong(null); setData(null); setRound(round + 1); }}>Kiểm tra thêm một lượt</button>}</div>
      </section>
    );
  return (
    <section className="day-words">
      <p className="lead">{data.list.length} từ dễ hơn trình độ của bạn. Từ nào đúng thì bỏ qua luôn, từ nào sai thì vào lịch học. Không chắc thì chọn “Mình không biết”.</p>
      <WordTest key={round} words={data.list} pool={data.pool} mode="mean" repeat={false} onAnswer={(w, right) => gradeEasy(w.en, right)} onDone={(x) => { setWrong(x); finishTask("v"); }} />
    </section>
  );
}

/** Các từ của một buổi, hiện ngay trong việc hôm nay. */
export function WordPeek({ day }: { day: number }) {
  const [words, setWords] = useState<Vocab[] | null>(null);
  useEffect(() => {
    let live = true;
    wordsOf(day).then((w) => live && setWords(w)).catch(() => {});
    return () => void (live = false);
  }, [day]);
  return words?.length ? <p className="word-peek" lang="en">{words.map((w) => w.en).join(", ")}</p> : null;
}
