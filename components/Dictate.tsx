"use client";
import { CheckCircleIcon, ArrowRightIcon, SpeakerHighIcon, StopIcon, XCircleIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Dictation, Segment } from "@/lib/dictation";
import { dictationWords } from "@/lib/dictation-words";
import { audioOf, shortDictation } from "@/lib/library";
import { finishTask } from "@/lib/plan-store";
import { setScore, useScores } from "@/lib/scores";
import { shadowWords } from "@/lib/shadow-words";
import { clipUrl, compare, speak, stopSpeaking, useSpeakingId } from "@/lib/speech";
import { dictationRole } from "@/lib/voices";
import type { Vocab } from "@/lib/words";
import { Library, Long } from "./Library";
import { useMarks, Words } from "./Words";
import { WordItem } from "./WordSet";

const steps = ["Nghe và chép", "Cả bài", "Từ mới"];

export function Dictate() {
  return (
    <Library kind="c" path="/nghe-chep">
      {(e, next) => e.seconds ? (
        <Long id={e.id}>{(d) => <Practice next={next.open} nextTitle={next.title} words={d.w} d={{ id: e.id, band: e.band, title: e.title, about: "", voice: "f", auto: !!d.m, source: d.link ? { title: d.title, link: d.link } : undefined, segments: d.s.map(([from, to, en, vi, t, p]) => ({ en, vi, src: audioOf(e.id), at: [from, to], mark: { p, t } })) }} />}</Long>
      ) : <Practice d={shortDictation(e.id)} words={dictationWords[e.id] ?? shadowWords[e.id]} next={next.open} nextTitle={next.title} />}
    </Library>
  );
}

type Answer = { text: string; seen?: boolean }; // seen: đã xem đáp án thay vì tự chép đúng
function Practice({ d, words, next, nextTitle }: { d: Dictation; words?: (Vocab & { level: string })[]; next: () => void; nextTitle: string }) {
  const old = useScores()[`c:${d.id}`];
  const shown = steps.filter((s) => s !== steps[2] || words?.length);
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
  const marks = useMarks(d.segments[0].mark ? "" : d.id);
  const written = (x: Segment) => { const src = x.src ?? clipUrl(x.en, role); return <Words en={x.en} src={src} mark={x.mark ?? marks(x.en, src)} ipa={ipa} />; };
  const [ipa, setIpa] = useState(true);
  const ipaButton = <button type="button" className="toggle" aria-pressed={ipa} onClick={() => setIpa(!ipa)}>Hiện cách đọc</button>;
  const checked = done[i];
  const result = checked && compare(s.en, checked.text);
  const right = result?.every((w) => w.ok);
  const good = d.segments.filter((x, n) => done[n] && !done[n].seen && compare(x.en, done[n].text).every((w) => w.ok)).length;
  const all = Object.keys(done).length === d.segments.length;

  useEffect(() => { if (all) finishTask(`c:${d.id}`); }, [all, d.id]);

  const play = (n: number) => (speaking === `nc${n}` ? stopSpeaking() : speak([{ id: `nc${n}`, text: d.segments[n].en, as: role, src: d.segments[n].src, at: d.segments[n].at }], slow ? 0.65 : 0.95));
  const move = (n: number, listen = false) => {
    stopSpeaking();
    setI(n);
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
    if (listen) speak([{ id: `nc${n}`, text: d.segments[n].en, as: role, src: d.segments[n].src, at: d.segments[n].at }], slow ? 0.65 : 0.95);
  };
  const go = (n: number) => {
    stopSpeaking();
    setStep(n);
    requestAnimationFrame(() => heading.current?.focus());
  };
  const check = () => {
    const text = (draft[i] ?? "").trim();
    if (!text) return;
    setDone({ ...done, [i]: { text } });
    const w = compare(s.en, text);
    setScore(`c:${d.id}`, d.segments.length, i, checked?.seen ? 0 : (w.filter((x) => x.ok).length / w.length) * 100);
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
      {d.auto && <p className="small">Nghĩa tiếng Việt của bài này do máy dịch, có chỗ chưa sát. Phần tiếng Anh đúng theo bài gốc.</p>}
      {!d.source && d.segments[0].at && <p className="small">Bài do RonalHieu English soạn, giọng đọc máy.</p>}
      {step === 0 && (
        <>
          <ol className="shadow-dots" aria-label="Các đoạn trong bài">
            {d.segments.map((_, n) => <li key={n}><button aria-current={n === i ? "step" : undefined} aria-label={`Đoạn ${n + 1}${done[n] ? ", đã làm" : ""}`} data-done={Boolean(done[n]) || old?.s[n] !== undefined} onClick={() => move(n)}>{n + 1}</button></li>)}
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
              {!right && !checked?.seen && <button type="button" className="toggle" onClick={() => { setDone({ ...done, [i]: { text: draft[i] ?? "", seen: true } }); setScore(`c:${d.id}`, d.segments.length, i, 0); }}>Xem đáp án</button>}
            </div>
          </form>
          <div aria-live="polite">
            {checked && (
              <div className="shadow-result one" data-right={right ? true : checked.seen ? undefined : false}>
                <div>
                  <h3>{right ? <CheckCircleIcon weight="fill" aria-hidden /> : !checked.seen && <XCircleIcon weight="fill" aria-hidden />}{right ? "Đúng cả câu" : checked.seen ? "Đáp án" : `Đúng ${result!.filter((w) => w.ok).length} trên ${result!.length} từ`}</h3>
                  {right || checked.seen ? <><p className="heard">{written(s)}</p>{s.vi && <p className="vi">{s.vi}</p>}<p className="small">Bấm vào từng chữ để nghe riêng chữ đó.</p></> : (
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
          <div className="controls"><button className="btn" onClick={() => (speaking ? stopSpeaking() : speak(d.segments.map((x, n) => ({ id: `nc${n}`, text: x.en, as: role, src: x.src, at: x.at })), slow ? 0.65 : 0.95))}>{speaking ? <><StopIcon weight="fill" aria-hidden /> Dừng</> : <><SpeakerHighIcon weight="fill" aria-hidden /> Nghe cả bài</>}</button>{ipaButton}</div>
          <ol className="whole">{d.segments.map((x, n) => <li key={n} data-on={speaking === `nc${n}`}><span className="rule-en">{written(x)}</span>{x.vi && <span className="vi">{x.vi}</span>}</li>)}</ol>
          <div className="controls">{words?.length ? <button className="btn" onClick={() => go(2)}>Học từ mới <ArrowRightIcon aria-hidden /></button> : <button className="btn" onClick={next}>Bài tiếp: {nextTitle} <ArrowRightIcon aria-hidden /></button>}</div>
        </>
      )}
      {step === 2 && (
        <>
          {d.segments[0].at && <p>Nghĩa ghi ở đây là nghĩa hay gặp, trong bài có thể hơi khác.</p>}
          <ul className="words">{words?.map((w) => <WordItem key={w.en} w={w} tag={w.level || "Cụm từ"} />)}</ul>
          <div className="controls"><button className="btn" onClick={next}>Bài tiếp: {nextTitle} <ArrowRightIcon aria-hidden /></button></div>
        </>
      )}
    </section>
  );
}
