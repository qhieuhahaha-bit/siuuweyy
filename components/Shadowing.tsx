"use client";
import { ArrowRightIcon, CheckIcon, EarIcon, MicrophoneIcon, PlayIcon, SpeakerHighIcon, StopIcon, WarningCircleIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useUser } from "@/lib/auth";
import { likeness, RATE, remarks, shape, tune, type Tune } from "@/lib/intonation";
import type { Line } from "@/lib/lessons";
import { audioOf, shortShadow, type Mark } from "@/lib/library";
import { listen, micErrors, useCanListen, type Recognition } from "@/lib/listen";
import { personGender } from "@/lib/pictures";
import { finishTask } from "@/lib/plan-store";
import { samples, take, toWav, type Taking } from "@/lib/record";
import { shadowWords } from "@/lib/shadow-words";
import { setScore, useScores } from "@/lib/scores";
import { clipUrl, compare, perWord, ripple, speak, stopSpeaking, useSpeakingId } from "@/lib/speech";
import { getLang } from "@/lib/lang";
import { castDialogue, hash, type Role } from "@/lib/voices";
import type { Vocab } from "@/lib/words";
import { Dialogue } from "./Dialogue";
import { Library, Long } from "./Library";
import { useMarks, Words } from "./Words";
import { WordItem } from "./WordSet";

const steps = ["Nghe hiểu", "Từ mới", "Nói theo từng câu", "Nói cùng lúc"];
/** Một câu mẫu: câu trong bài ngắn có người nói và nghĩa, câu trong bài dài có mốc thời gian. */
type Say = Line & { src: string; at?: [number, number]; as?: Role; mark?: Mark };
type Lesson = { id: string; title: string; lines: Say[]; source?: { title: string; link: string }; long?: boolean; auto?: boolean };

function short(id: string): Lesson {
  const s = shortShadow(id)!;
  const roles = castDialogue(s.lines.map((l) => l.who), (who) => personGender(who, who === s.lines[0].who), hash(s.id));
  return { ...s, lines: s.lines.map((l) => ({ ...l, as: roles[l.who], src: clipUrl(l.en, roles[l.who]) })) };
}

export function Shadowing({ ai }: { ai: boolean }) {
  return (
    <Library kind="h" path="/shadowing">
      {(e, next) => e.seconds ? (
        <Long id={e.id}>{(d) => <Practice ai={false} words={d.w} next={next.open} nextTitle={next.title} lesson={{ id: e.id, title: e.title, long: true, auto: !!d.m, source: d.link ? { title: d.title, link: d.link } : undefined, lines: d.s.map(([from, to, en, vi, t, p]) => ({ who: "", en, vi, src: audioOf(e.id), at: [from, to], mark: { p, t } })) }} />}</Long>
      ) : <Practice lesson={short(e.id)} words={shadowWords[e.id]} ai={ai} next={next.open} nextTitle={next.title} />}
    </Library>
  );
}

function Practice({ lesson: given, words, ai, next, nextTitle }: { lesson: Lesson; words?: (Vocab & { level: string })[]; ai: boolean; next: () => void; nextTitle: string }) {
  const [lesson] = useState(given); // giữ nguyên một bản, để lưu điểm không làm vẽ lại từ đầu
  const marks = useMarks(lesson.long ? "" : lesson.id);
  const [step, setStep] = useState(0);
  const shown = steps.filter((_, i) => i !== 1 || words?.length);
  const name = shown[step];
  const heading = useRef<HTMLHeadingElement>(null);
  const go = (i: number) => {
    stopSpeaking();
    setStep(i);
    requestAnimationFrame(() => heading.current?.focus());
  };
  return (
    <section className="shadow" aria-labelledby="buoc">
      <nav className="steps" aria-label="Các bước">
        {shown.map((s, i) => <button key={s} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>{s}</button>)}
      </nav>
      <h2 id="buoc" ref={heading} tabIndex={-1}>{lesson.title}</h2>
      {lesson.source && <p className="small">Giọng thật, cắt từ bài <a className="link" href={lesson.source.link} target="_blank" rel="noreferrer" lang="en">{lesson.source.title}</a> của VOA Learning English (learningenglish.voanews.com).</p>}
      {lesson.auto && <p className="small">Nghĩa tiếng Việt của bài này do máy dịch, có chỗ chưa sát. Phần tiếng Anh đúng theo bài gốc.</p>}
      {lesson.long && !lesson.source && <p className="small">Bài do RonalHieu English soạn, giọng đọc máy.</p>}
      {name === steps[0] && <><p>Nghe cả {lesson.long ? "bài" : "đoạn"} một lần và đọc nghĩa. Chưa cần nói theo. Bấm vào chữ nào thì nghe riêng chữ đó.</p>{lesson.long ? <Whole lesson={lesson} /> : <Dialogue lines={lesson.lines} id={lesson.id} mark={marks} />}</>}
      {name === steps[1] && <><p>Các từ dưới đây có trong bài. Nghe trước để lát nữa không bị vấp.{lesson.long && " Nghĩa ghi ở đây là nghĩa hay gặp, trong bài có thể hơi khác."}</p><ul className="words">{words?.map((w) => <WordItem key={w.en} w={w} tag={w.level || "Cụm từ"} />)}</ul></>}
      {name === steps[2] && <Lines lesson={lesson} ai={ai} marks={marks} />}
      {name === steps[3] && <><p>Bấm nghe cả đoạn và nói cùng lúc với bản mẫu, trễ khoảng nửa giây. Nên đeo tai nghe để không bị vọng tiếng. Bước này không chấm điểm, chỉ cần bắt được nhịp.</p>{lesson.long ? <Whole lesson={lesson} /> : <Dialogue lines={lesson.lines} id={lesson.id} mark={marks} />}</>}
      <div className="controls">
        {step + 1 < shown.length ? <button className="btn" onClick={() => go(step + 1)}>Tiếp: {shown[step + 1]} <ArrowRightIcon aria-hidden /></button> : <button className="btn" onClick={next}>Bài tiếp: {nextTitle} <ArrowRightIcon aria-hidden /></button>}
      </div>
    </section>
  );
}

/** Cả bài dài: nghe liền một mạch, câu đang đọc được tô đậm, bấm vào chữ nào nghe chữ đó. */
function Whole({ lesson }: { lesson: Lesson }) {
  const [slow, setSlow] = useState(false);
  const [vi, setVi] = useState(true);
  const [ipa, setIpa] = useState(false);
  const now = useSpeakingId();
  const items = lesson.lines.map((l, n) => ({ id: `ca${n}`, text: l.en, src: l.src, at: l.at }));
  return (
    <>
      <div className="controls">
        <button className="btn" onClick={() => (now ? stopSpeaking() : speak(items, slow ? 0.65 : 0.95))}>{now ? <StopIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />} {now ? "Dừng" : "Nghe cả bài"}</button>
        <button className="toggle" aria-pressed={slow} onClick={() => setSlow(!slow)}>Đọc chậm</button>
        <button className="toggle" aria-pressed={vi} onClick={() => setVi(!vi)}>Hiện tiếng Việt</button>
        <button className="toggle" aria-pressed={ipa} onClick={() => setIpa(!ipa)}>Hiện cách đọc</button>
      </div>
      <ol className="whole passage">{lesson.lines.map((l, n) => (
        <li key={n} data-on={now === `ca${n}`}>
          <button className="mini-disc" aria-label={`Nghe từ câu: ${l.en}`} onClick={() => speak(items.slice(n), slow ? 0.65 : 0.95)}><SpeakerHighIcon aria-hidden /></button>
          <div><span className="rule-en"><Words en={l.en} src={l.src} mark={l.mark} ipa={ipa} /></span>{vi && l.vi && <span className="vi">{l.vi}</span>}</div>
        </li>
      ))}</ol>
    </>
  );
}

type Result = { words: { w: string; ok: boolean }[] | null; mine: Tune | null; url: string; wav: string };
type Phase = "idle" | "listen" | "ready" | "record" | "check";
/** Tệp vừa giải mã, để các câu trong cùng một bài dài không phải tải lại. */
let last: { src: string; x: Promise<Float32Array> } | null = null;
const wave = (src: string) => {
  if (last?.src !== src) {
    const x = fetch(src).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status))))).then(samples);
    last = { src, x };
    x.catch(() => (last = null));
  }
  return last!.x;
};
const canRecord = () => typeof window !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== "undefined";

/** Nghe một câu, nói lại, xem nhận xét, rồi mới sang câu sau. */
function Lines({ lesson, ai, marks }: { lesson: Lesson; ai: boolean; marks: ReturnType<typeof useMarks> }) {
  const old = useScores()[`h:${lesson.id}`];
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [hide, setHide] = useState(false);
  const [ipa, setIpa] = useState(true);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<Record<number, Result>>({});
  const [model, setModel] = useState<Tune | null>(null);
  const canListen = useCanListen();
  const taking = useRef<Taking | null>(null);
  const rec = useRef<Recognition | null>(null);
  const turn = useRef(0); // đổi câu hoặc rời trang thì bỏ kết quả của lượt cũ
  const urls = useRef<string[]>([]);
  const line = lesson.lines[i];
  const r = results[i];
  const mark = line.mark ?? marks(line.en, line.src);

  const reset = () => {
    turn.current++;
    taking.current?.cancel();
    rec.current?.abort();
    stopSpeaking();
    setPhase("idle");
  };
  useEffect(() => () => {
    turn.current++;
    taking.current?.cancel();
    rec.current?.abort();
    stopSpeaking();
    urls.current.forEach((u) => URL.revokeObjectURL(u));
  }, []);
  useEffect(() => {
    let live = true;
    setModel(null);
    wave(line.src).then((x) => {
      if (live) setModel(tune(line.at ? x.subarray(Math.round(line.at[0] * RATE), Math.round(line.at[1] * RATE)) : x));
    }).catch(() => {});
    return () => void (live = false);
  }, [line]);

  const hear = () => {
    setPhase("listen");
    const me = ++turn.current;
    speak([{ id: "shadow", text: line.en, as: line.as, src: line.src, at: line.at }], slow ? 0.65 : 0.95, () => me === turn.current && setPhase("idle"));
  };
  const start = () => {
    setError("");
    const me = ++turn.current;
    setPhase("listen");
    speak([{ id: "shadow", text: line.en, as: line.as, src: line.src, at: line.at }], slow ? 0.65 : 0.95, () => me === turn.current && void record(me));
  };
  const record = async (me: number) => {
    setPhase("ready");
    let t: Taking;
    try {
      t = await take(Math.max(6, (model?.seconds ?? 3) * 2.2 + 3));
    } catch (e) {
      if (me !== turn.current) return;
      setPhase("idle");
      const n = e instanceof DOMException ? e.name : "";
      return setError(n === "NotAllowedError" ? micErrors["not-allowed"] : n === "NotFoundError" ? micErrors["audio-capture"] : "Chưa bật được micro. Hãy đóng ứng dụng khác đang dùng micro rồi thử lại.");
    }
    if (me !== turn.current) return t.cancel();
    taking.current = t;
    setPhase("record");
    ripple();
    // Nhận chữ chạy song song với ghi âm; trình duyệt không cho thì vẫn còn phần ngữ điệu
    let heard = "";
    const end = new Promise<void>((ok) => {
      rec.current = canListen ? listen({ text: (x) => (heard = x), error: () => {}, end: ok }) : null;
      if (!rec.current) ok();
    });
    const blob = await t.done;
    if (me !== turn.current) return rec.current?.abort();
    setPhase("check");
    rec.current?.stop();
    await Promise.race([end, new Promise((ok) => setTimeout(ok, 3000))]);
    if (me !== turn.current) return;
    const x = blob ? await samples(await blob.arrayBuffer()).catch(() => null) : null;
    if (me !== turn.current) return;
    const mine = x && tune(x);
    setPhase("idle");
    if (!mine && !heard) return setError("Chưa nghe rõ giọng bạn. Hãy nói to hơn và gần micro hơn.");
    const url = blob ? URL.createObjectURL(blob) : "";
    if (url) urls.current.push(url);
    const words = heard ? compare(line.en, heard) : null;
    // Không nhận được chữ thì chấm bằng mức giống ngữ điệu
    if (words) setScore(`h:${lesson.id}`, lesson.lines.length, i, (words.filter((w) => w.ok).length / words.length) * 100);
    else if (mine && model) setScore(`h:${lesson.id}`, lesson.lines.length, i, likeness(model, mine) * 100);
    setResults((all) => ({ ...all, [i]: { words, mine, url, wav: x ? toWav(x.slice(0, 12000 * 15)) : "" } }));
  };
  const move = (n: number) => {
    reset();
    setError("");
    setI(n);
  };
  useEffect(() => { if (Object.keys(results).length === lesson.lines.length) finishTask(`h:${lesson.id}`); }, [results, lesson]);
  const busy = phase !== "idle";
  const label = { idle: r ? "Nói lại câu này" : "Nghe rồi nói", listen: "Nghe mẫu", ready: "Chuẩn bị", record: "Đến lượt bạn", check: "Đang chấm" }[phase];
  const press = () => (phase === "record" ? taking.current?.stop() : phase === "listen" ? reset() : phase === "idle" ? start() : undefined);

  return (
    <div className="shadow-lines">
      <ol className="shadow-dots" aria-label="Các câu trong bài">
        {lesson.lines.map((l, n) => <li key={n}><button aria-current={n === i ? "step" : undefined} aria-label={`Câu ${n + 1}${results[n] ? ", đã nói" : ""}`} data-done={Boolean(results[n]) || old?.s[n] !== undefined} onClick={() => move(n)}>{n + 1}</button></li>)}
      </ol>
      <div className="shadow-main">
        <div className="shadow-text">
          {line.who && <p className="who">{line.who}</p>}
          {hide && !r ? <p className="lead">Chữ đang ẩn. Nghe kỹ rồi nói lại.</p> : <p className="say"><Words en={line.en} src={line.src} mark={mark} ipa={ipa} /></p>}
          {!(hide && !r) && line.vi && <p className="vi">{line.vi}</p>}
          <div className="controls">
            <button className="toggle" disabled={busy} onClick={hear}><SpeakerHighIcon aria-hidden /> Nghe mẫu</button>
            <button className="toggle" aria-pressed={slow} onClick={() => setSlow(!slow)}>Đọc chậm</button>
            <button className="toggle" aria-pressed={hide} onClick={() => setHide(!hide)}>Ẩn chữ</button>
            <button className="toggle" aria-pressed={ipa} onClick={() => setIpa(!ipa)}>Hiện cách đọc</button>
          </div>
        </div>
        <button className="disc" data-on={phase === "record"} disabled={phase === "ready" || phase === "check"} onClick={press}>
          {phase === "record" ? <MicrophoneIcon weight="fill" aria-hidden /> : phase === "listen" ? <EarIcon weight="light" aria-hidden /> : <MicrophoneIcon weight="light" aria-hidden />}
          <span>{label}</span>
          {phase === "record" && <small>Nói xong sẽ tự dừng</small>}
        </button>
      </div>
      <p className="sr" role="status">{busy ? label : ""}</p>
      {error && <p className="notice" role="alert">{error}</p>}
      {!canRecord() && <p className="notice">Trình duyệt này không ghi âm được. Hãy mở bằng Chrome, Edge hoặc Safari mới.</p>}
      {r && phase !== "record" && phase !== "check" && <Feedback key={r.url} r={r} model={model} text={line.en} src={line.src} mark={mark} id={lesson.id} line={i} ai={ai} />}
      <div className="controls">
        {i > 0 && <button className="toggle" onClick={() => move(i - 1)}>Câu trước</button>}
        {i + 1 < lesson.lines.length && <button className={r ? "btn" : "toggle"} onClick={() => move(i + 1)}>Câu tiếp <ArrowRightIcon aria-hidden /></button>}
      </div>
      <p className="small">Từ được chấm bằng bộ nhận giọng nói của trình duyệt, có thể gửi âm thanh tới hãng đó. Ngữ điệu được đo ngay trên máy bạn. Bản ghi mất khi bạn rời trang.</p>
    </div>
  );
}

const verdict = (like: number) => (like >= 0.8 ? "Ngữ điệu rất gần bản mẫu" : like >= 0.6 ? "Ngữ điệu khá giống bản mẫu" : "Ngữ điệu còn khác bản mẫu");
function Feedback({ r, model, text, src, mark, id, line, ai }: { r: Result; model: Tune | null; text: string; src: string; mark?: Mark; id: string; line: number; ai: boolean }) {
  const each = r.words && perWord(text, r.words);
  const all = each?.filter((w) => w.counts) ?? [];
  const ok = all.filter((w) => w.ok).length;
  const said = useMemo(() => (model && r.mine ? remarks(text, model, r.mine) : null), [text, model, r.mine]);
  const mine = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  return (
    <div className="shadow-result" aria-live="polite">
      <div>
        <h3>Từ</h3>
        {each ? (
          <>
            <p className="heard"><Words en={text} src={src} mark={mark} ipa bad={each.map((w) => !w.ok)} /></p>
            <p>{ok === all.length ? "Máy nghe đúng cả câu." : `Máy nghe đúng ${ok} trên ${all.length} từ. Nói rõ lại các từ gạch chân.`} Bấm vào chữ để nghe lại cách đọc trong bản mẫu.</p>
          </>
        ) : <p>Trình duyệt này chưa nhận được chữ khi đang ghi âm, nên lần này chỉ chấm ngữ điệu.</p>}
        {r.url && (
          <>
            <button className="toggle" onClick={() => { stopSpeaking(); if (on) mine.current?.pause(); else void mine.current?.play(); }}>{on ? <StopIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />} Nghe giọng của bạn</button>
            <audio ref={mine} src={r.url} onPlay={() => setOn(true)} onPause={(e) => { setOn(false); e.currentTarget.currentTime = 0; }} />
          </>
        )}
      </div>
      <div>
        <h3>{said ? verdict(said.like) : "Ngữ điệu"}</h3>
        {model && r.mine ? <Curve model={model} mine={r.mine} /> : <p>Câu này chưa đo được ngữ điệu. Hãy nói to hơn một chút rồi thử lại.</p>}
        <ul className="remarks">{said?.list.map((x) => <li key={x.text} data-good={x.good}>{x.good ? <CheckIcon weight="bold" aria-label="Tốt" /> : <WarningCircleIcon weight="bold" aria-label="Cần sửa" />}<span>{x.text}</span></li>)}</ul>
      </div>
      <Coach ai={ai} id={id} line={line} wav={r.wav} />
    </div>
  );
}

function Curve({ model, mine }: { model: Tune; mine: Tune }) {
  const a = shape(model.points), b = shape(mine.points);
  const top = Math.max(6, ...a, ...b), low = Math.min(-6, ...a, ...b);
  const path = (l: number[]) => l.map((v, i) => `${i ? "L" : "M"}${((i / (l.length - 1)) * 300).toFixed(1)} ${(8 + ((top - v) / (top - low)) * 84).toFixed(1)}`).join("");
  return (
    <figure className="curve">
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Đường lên xuống của bản mẫu và của bạn, từ đầu đến cuối câu">
        <path className="curve-model" d={path(a)} />
        <path className="curve-mine" d={path(b)} />
      </svg>
      <figcaption><span className="key-model">Bản mẫu</span><span className="key-mine">Bạn</span></figcaption>
    </figure>
  );
}

/** Lời nhận xét của AI: chỉ khi người học tự bấm, vì bản ghi được gửi ra ngoài. */
function Coach({ ai, id, line, wav }: { ai: boolean; id: string; line: number; wav: string }) {
  const user = useUser();
  const [adult, setAdult] = useState(false);
  const [state, setState] = useState<{ text?: string; error?: string; busy?: boolean }>({});
  if (!ai || !wav) return null;
  if (!user) return <p className="coach"><Link className="link" href="/dang-nhap">Đăng nhập để nghe thêm nhận xét của AI</Link></p>;
  const ask = async () => {
    setState({ busy: true });
    try {
      const r = await fetch("/api/nhan-xet", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, line, lang: getLang(), audio: wav }) });
      const d = await r.json();
      setState(r.ok ? { text: d.text } : { error: d.error });
    } catch {
      setState({ error: "Không kết nối được. Kiểm tra mạng rồi thử lại." });
    }
  };
  return (
    <div className="coach">
      <h3>Nhận xét của AI</h3>
      {state.text ? <p>{state.text}</p> : (
        <>
          <label className="check"><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} /> Tôi từ 18 tuổi trở lên và đồng ý gửi bản ghi câu này tới Google Gemini</label>
          <button className="btn" disabled={!adult || state.busy} onClick={ask}>{state.busy ? "Đang nghe" : "Nhờ AI nhận xét"}</button>
          <p className="small">Mỗi lần dùng một lượt AI trong ngày. AI có thể nghe nhầm.</p>
        </>
      )}
      {state.error && <p className="notice" role="alert">{state.error}</p>}
    </div>
  );
}
