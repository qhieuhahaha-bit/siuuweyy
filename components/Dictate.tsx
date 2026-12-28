"use client";
import { ArrowRightIcon, SpeakerHighIcon, StopIcon } from "@phosphor-icons/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { dictations, type Dictation } from "@/lib/dictation";
import { dictationWords } from "@/lib/dictation-words";
import { finishTask } from "@/lib/plan-store";
import { compare, speak, stopSpeaking, useSpeakingId } from "@/lib/speech";
import { dictationRole } from "@/lib/voices";
import { BandPicker } from "./BandPicker";
import { WordItem } from "./WordSet";

const items = dictations.map((d) => ({ id: d.id, band: d.band, title: d.title, note: d.source ? `Giọng thật từ VOA. ${d.about}` : d.about }));
const steps = ["Nghe và chép", "Cả bài", "Từ mới"];

export function Dictate() {
  const wanted = useSearchParams().get("bai");
  const d = dictations.find((x) => x.id === wanted) ?? dictations[0];
  const open = (id: string) => window.history.replaceState(null, "", `/nghe-chep?bai=${id}`);
  const next = dictations[(dictations.indexOf(d) + 1) % dictations.length];
  return (
    <>
      <p className="lead">Bài được chia thành từng đoạn ngắn. Nghe bao nhiêu lần cũng được, gõ lại những gì bạn nghe thấy rồi bấm kiểm tra. Từ B1 có thêm bài cắt từ chương trình của đài VOA.</p>
      <BandPicker list={items} at={items.find((x) => x.id === d.id)!} open={open} />
      <Practice key={d.id} d={d} next={() => open(next.id)} nextTitle={next.title} />
    </>
  );
}

type Answer = { text: string; seen?: boolean }; // seen: đã xem đáp án thay vì tự chép đúng
function Practice({ d, next, nextTitle }: { d: Dictation; next: () => void; nextTitle: string }) {
  const words = dictationWords[d.id];
  const shown = steps.filter((s) => s !== steps[2] || words);
  const [step, setStep] = useState(0);
  const [i, setI] = useState(0);
  const [slow, setSlow] = useState(false);
  const [draft, setDraft] = useState<Record<number, string>>({});
  const [done, setDone] = useState<Record<number, Answer>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const speaking = useSpeakingId();
  useEffect(() => stopSpeaking, []);
  const s = d.segments[i];
  const role = dictationRole(d.voice, d.id);
  const checked = done[i];
  const result = checked && compare(s.en, checked.text);
  const right = result?.every((w) => w.ok);
  const good = d.segments.filter((x, n) => done[n] && !done[n].seen && compare(x.en, done[n].text).every((w) => w.ok)).length;
  const all = Object.keys(done).length === d.segments.length;

  useEffect(() => { if (all) finishTask(`c:${d.id}`); }, [all, d.id]);

  const play = (n: number) => (speaking === `nc${n}` ? stopSpeaking() : speak([{ id: `nc${n}`, text: d.segments[n].en, as: role, src: d.segments[n].src }], slow ? 0.65 : 0.95));
  const move = (n: number, listen = false) => {
    stopSpeaking();
    setI(n);
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
    if (listen) speak([{ id: `nc${n}`, text: d.segments[n].en, as: role, src: d.segments[n].src }], slow ? 0.65 : 0.95);
  };
  const go = (n: number) => {
    stopSpeaking();
    setStep(n);
    requestAnimationFrame(() => heading.current?.focus());
  };
  const check = () => {
    const text = (draft[i] ?? "").trim();
    if (text) setDone({ ...done, [i]: { text } });
  };
  // Gợi ý: chữ cái đầu của mỗi từ
  const [hint, setHint] = useState<number | null>(null);
  const initials = s.en.replace(/[A-Za-z']+/g, (w) => w[0] + "·".repeat(Math.max(0, w.length - 1)));

  return (
    <section className="shadow" aria-labelledby="bai-chep">
      <nav className="steps" aria-label="Các bước">
        {shown.map((x, n) => <button key={x} aria-current={n === step ? "step" : undefined} onClick={() => go(n)}>{x}</button>)}
      </nav>
      <h2 id="bai-chep" ref={heading} tabIndex={-1}>{d.title}</h2>
      {d.source && <p className="small">Giọng thật, cắt từ bài <a className="link" href={d.source.link} target="_blank" rel="noreferrer" lang="en">{d.source.title}</a> của VOA Learning English (learningenglish.voanews.com).</p>}
      {step === 0 && (
        <>
          <ol className="shadow-dots" aria-label="Các đoạn trong bài">
            {d.segments.map((_, n) => <li key={n}><button aria-current={n === i ? "step" : undefined} aria-label={`Đoạn ${n + 1}${done[n] ? ", đã làm" : ""}`} data-done={Boolean(done[n])} onClick={() => move(n)}>{n + 1}</button></li>)}
          </ol>
          <div className="controls">
            <button className="btn" onClick={() => play(i)}>{speaking === `nc${i}` ? <><StopIcon weight="fill" aria-hidden /> Dừng</> : <><SpeakerHighIcon weight="fill" aria-hidden /> Nghe đoạn {i + 1}</>}</button>
            <button className="toggle" aria-pressed={slow} onClick={() => setSlow(!slow)}>Đọc chậm</button>
          </div>
          <form className="field dictate" onSubmit={(e) => { e.preventDefault(); check(); }}>
            <label htmlFor="chep">Bạn nghe thấy gì?</label>
            <textarea id="chep" ref={input} rows={2} lang="en" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} maxLength={300} value={draft[i] ?? ""} placeholder="Gõ câu tiếng Anh ở đây" onChange={(e) => setDraft({ ...draft, [i]: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); check(); } }} />
            {hint === i && !right && <p className="initials" lang="en">{initials}</p>}
            <div className="controls">
              <button className={right || checked?.seen ? "toggle" : "btn"} disabled={!draft[i]?.trim()}>Kiểm tra</button>
              {!right && hint !== i && <button type="button" className="toggle" onClick={() => setHint(i)}>Gợi ý chữ đầu</button>}
              {!right && !checked?.seen && <button type="button" className="toggle" onClick={() => setDone({ ...done, [i]: { text: draft[i] ?? "", seen: true } })}>Xem đáp án</button>}
            </div>
          </form>
          <div aria-live="polite">
            {checked && (
              <div className="shadow-result one">
                <div>
                  <h3>{right ? "Đúng cả câu" : checked.seen ? "Đáp án" : `Đúng ${result!.filter((w) => w.ok).length} trên ${result!.length} từ`}</h3>
                  {right || checked.seen ? <><p className="heard" lang="en">{s.en}</p><p className="vi">{s.vi}</p></> : (
                    <>
                      <p className="heard" lang="en">{result!.map((w, n) => <span key={n}>{w.ok ? w.w : <u aria-label={`Từ còn thiếu, ${w.w.length} chữ`}>{"\u2007".repeat(Math.max(3, w.w.length))}</u>} </span>)}</p>
                      <p>Chỗ gạch chân là từ thiếu hoặc sai. Nghe lại rồi sửa trong ô trên.</p>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="controls">
            {i + 1 < d.segments.length ? <button className={right || checked?.seen ? "btn" : "toggle"} onClick={() => move(i + 1, true)}>Đoạn tiếp <ArrowRightIcon aria-hidden /></button> : all && <button className="btn" onClick={() => go(1)}>Xem cả bài <ArrowRightIcon aria-hidden /></button>}
          </div>
          {all && <p className="lead">Bạn tự chép đúng {good} trên {d.segments.length} đoạn.</p>}
        </>
      )}
      {step === 1 && (
        <>
          <div className="controls"><button className="btn" onClick={() => (speaking ? stopSpeaking() : speak(d.segments.map((x, n) => ({ id: `nc${n}`, text: x.en, as: role, src: x.src })), slow ? 0.65 : 0.95))}>{speaking ? <><StopIcon weight="fill" aria-hidden /> Dừng</> : <><SpeakerHighIcon weight="fill" aria-hidden /> Nghe cả bài</>}</button></div>
          <ol className="whole">{d.segments.map((x, n) => <li key={n} data-on={speaking === `nc${n}`}><span className="rule-en" lang="en">{x.en}</span><span className="vi">{x.vi}</span></li>)}</ol>
          <div className="controls">{words ? <button className="btn" onClick={() => go(2)}>Học từ mới <ArrowRightIcon aria-hidden /></button> : <button className="btn" onClick={next}>Bài tiếp: {nextTitle} <ArrowRightIcon aria-hidden /></button>}</div>
        </>
      )}
      {step === 2 && (
        <>
          <ul className="words">{words.map((w) => <WordItem key={w.en} w={w} tag={w.level || "Cụm từ"} />)}</ul>
          <div className="controls"><button className="btn" onClick={next}>Bài tiếp: {nextTitle} <ArrowRightIcon aria-hidden /></button></div>
        </>
      )}
    </section>
  );
}
