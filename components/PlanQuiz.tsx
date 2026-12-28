"use client";
import { CheckIcon, SpeakerHighIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Stage } from "@/lib/curriculum";
import { buildPlan, datesFor, easySets, EASY, goals, monthText, pickSets, placement, sessionsFor, weaks, weekdayNames, type Answers, type PerDay } from "@/lib/plan";
import { PER_PHASE, phaseFor, phases, selfRatings, testedPhase, type Phase } from "@/lib/phases";
import { createPlan, usePlan } from "@/lib/plan-store";
import { useDone } from "@/lib/progress";
import { speak, stopSpeaking } from "@/lib/speech";
import { wordSets } from "@/lib/vocabulary-index";
import { softRole } from "@/lib/voices";
import { loadAll, today, useMemory } from "@/lib/words";
import { dayMinutes, viewTask } from "./PlanTasks";

type Draft = Partial<Answers> & { fresh?: boolean; self?: Phase; goal?: Answers["goals"][number] };
const week = [1, 2, 3, 4, 5, 6, 0];
const unsure = "Mình không biết";

/** Bộ câu hỏi trước khi dựng lộ trình. Mỗi màn hình một câu. */
export function PlanQuiz({ stages, onEnd }: { stages: Stage[]; onEnd: () => void }) {
  const old = usePlan();
  const done = useDone();
  const [a, setA] = useState<Draft>(() => (old ? { ...old.answers, goals: old.answers.goals ?? [(old.answers as Draft).goal ?? "daily"], level: undefined, phase: undefined } : { goals: [], topics: [], weekdays: [1, 3, 5] }));
  const [test, setTest] = useState<(number | undefined)[]>([]);
  const [at, setAt] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const put = (x: Draft) => setA({ ...a, ...x });

  const right = placement.map((q, i) => test[i] === q.answer);
  const tested = testedPhase(right);
  const advised: Phase = a.fresh ? 1 : phaseFor(a.self ?? 1, tested);
  // Trượt bậc nào thì dừng ở bậc đó, không bắt người mới làm tiếp các câu khó
  const asked = placement.map((_, i) => i).filter((i) => Math.floor(i / PER_PHASE) < tested);
  const steps = ["goal", "level", ...(a.fresh === false ? ["self", ...asked.map((i) => `test${i}`)] : []), "topics", "weak", "minutes", "weekdays", "words", "end"];
  const step = steps[at];
  const n = step.startsWith("test") ? Number(step.slice(4)) : -1;
  const go = (d: number) => {
    stopSpeaking();
    setAt(at + d);
    requestAnimationFrame(() => title.current?.focus());
  };

  const rows = <T,>(several: boolean, chosen: (id: T) => boolean, list: { id: T; label: string; note?: string }[], pick: (v: T) => void) => (
    <div className="options" role={several ? "group" : "radiogroup"} aria-labelledby="cau-hoi">
      {list.map((o) => (
        <button key={String(o.id)} role={several ? "checkbox" : "radio"} aria-checked={chosen(o.id)} onClick={() => pick(o.id)}>
          <b>{o.label}{o.note && <small>{o.note}</small>}</b>
          {chosen(o.id) && <CheckIcon weight="bold" aria-hidden />}
        </button>
      ))}
    </div>
  );
  const one = <T,>(value: T | undefined, list: { id: T; label: string; note?: string }[], pick: (v: T) => void) => rows(false, (id) => value === id, list, pick);
  const many = <T,>(value: T[], list: { id: T; label: string }[], pick: (v: T[]) => void) => (
    <div className="controls chips" role="group" aria-labelledby="cau-hoi">
      {list.map((o) => {
        const on = value.includes(o.id);
        return <button key={String(o.id)} className="toggle" aria-pressed={on} onClick={() => pick(on ? value.filter((v) => v !== o.id) : [...value, o.id])}>{on && <CheckIcon weight="bold" aria-hidden />}{o.label}</button>;
      })}
    </div>
  );

  const phaseId = a.phase ?? advised;
  const answers: Answers = { goals: goals.filter((g) => (a.goals ?? []).includes(g.id)).map((g) => g.id), level: phases.find((p) => p.id === phaseId)!.stage, phase: phaseId, topics: a.topics ?? [], weak: a.weak ?? "listen", minutes: a.minutes ?? 10, weekdays: [...(a.weekdays ?? [])].sort(), words: a.words ?? 10 };
  // Từ đã học thì không xếp lại
  const memory = useMemory();
  const [stock, setStock] = useState<Map<string, string[]> | null>(null);
  useEffect(() => { loadAll().then((all) => setStock(new Map(all.map((s) => [s.slug, s.words.map((w) => w[0])])))).catch(() => {}); }, []);
  const countOf = (slugs: string[], skip: boolean) => slugs.reduce((n, s) => n + (skip && stock ? stock.get(s)!.filter((w) => !memory[w]).length : wordSets.find((x) => x.slug === s)!.count), 0);
  const fresh = countOf(pickSets(answers, wordSets, []), true);
  const easy = countOf(easySets(answers, wordSets), false);
  const endOf = (words: PerDay) => { const n = sessionsFor({ ...answers, words }, fresh, easy); return { n, date: datesFor(n, answers.weekdays, today(), false).at(-1) ?? today() }; };
  const num = (n: number) => n.toLocaleString("vi");

  const aims = a.goals ?? [];
  const screens: Record<string, { q: string; note?: string; ok: boolean; body: React.ReactNode }> = {
    goal: {
      q: "Bạn học tiếng Anh để làm gì?",
      note: "Chọn được nhiều câu trả lời. Lộ trình sẽ xen kẽ các mục tiêu bạn chọn.",
      ok: aims.length > 0,
      body: rows(true, (id) => aims.includes(id), goals, (id) => put({ goals: aims.includes(id) ? aims.filter((g) => g !== id) : [...aims, id] })),
    },
    level: {
      q: "Bạn đang ở đâu?",
      ok: a.fresh !== undefined,
      body: one(a.fresh, [
        { id: true, label: "Mình học lại từ đầu", note: "Bắt đầu với câu chào và những từ quen nhất." },
        { id: false, label: "Mình biết một ít rồi", note: `Tự đánh giá rồi làm tối đa ${placement.length} câu ngắn, có cả câu nghe.` },
      ], (fresh) => put({ fresh, phase: undefined })),
    },
    self: { q: "Câu nào giống bạn nhất?", note: "Chọn theo cảm nhận của bạn. Phần sau có câu hỏi để kiểm tra lại.", ok: !!a.self, body: one(a.self, selfRatings, (self) => put({ self, phase: undefined })) },
    topics: { q: "Bạn muốn học sớm chủ đề nào?", note: "Chọn bao nhiêu cũng được. Bỏ trống thì chủ đề được chọn theo mục tiêu của bạn.", ok: true, body: many(a.topics ?? [], stages.flatMap((s) => s.units).map((u) => ({ id: u.slug, label: u.title })), (topics) => put({ topics })) },
    weak: { q: "Điều gì làm bạn khó nói chuyện nhất?", note: "Phần này được luyện thêm trong lộ trình.", ok: !!a.weak, body: one(a.weak, weaks, (weak) => put({ weak })) },
    minutes: {
      q: "Ngoài học từ, mỗi buổi bạn luyện nghe nói được bao lâu?",
      ok: !!a.minutes,
      body: one<Answers["minutes"]>(a.minutes, [
        { id: 10, label: "10 phút", note: "Mỗi buổi một bài ngắn: hội thoại, shadowing hoặc phát âm." },
        { id: 20, label: "20 phút", note: "Buổi nào cũng có shadowing, thêm nửa bài hội thoại hoặc luyện điểm yếu." },
        { id: 30, label: "30 phút", note: "Thêm phát âm, ngữ pháp, nghe chép và luyện điểm yếu." },
        { id: 40, label: "40 phút", note: "Mỗi buổi đủ cả các phần trên." },
      ], (minutes) => put({ minutes })),
    },
    weekdays: { q: "Bạn học vào những ngày nào?", note: a.weekdays?.length ? `${a.weekdays.length} buổi mỗi tuần.` : "Chọn ít nhất một ngày.", ok: !!a.weekdays?.length, body: many(a.weekdays ?? [], week.map((d) => ({ id: d, label: weekdayNames[d] })), (weekdays) => put({ weekdays })) },
    words: {
      q: "Mỗi buổi bạn học bao nhiêu từ mới?",
      note: `Trình độ của bạn có ${num(fresh)} từ mới cần học. Học ít mà đều dễ giữ hơn học nhiều rồi bỏ.`,
      ok: !!a.words,
      body: one<PerDay>(a.words, ([10, 15, 20, 30] as const).map((n) => ({ id: n, label: `${n} từ`, note: `Hết sau ${endOf(n).n} buổi, khoảng ${monthText(endOf(n).date)}.` })), (words) => put({ words })),
    },
  };

  if (step === "end") {
    const phase = phases.find((p) => p.id === answers.phase)!;
    const days = buildPlan(answers, stages, fresh, easy, done);
    const talk = new Set(days.flat().filter((t) => "ighc".includes(t[0]))).size;
    const count = (k: string) => new Set(days.flat().filter((t) => t[0] === k)).size;
    return (
      <div className="plan-quiz">
        <h2 ref={title} tabIndex={-1}>Lộ trình dành cho bạn</h2>
        <p className="lead">{days.length} buổi, {answers.weekdays.length} buổi mỗi tuần, học đều thì xong vào {monthText(endOf(answers.words!).date)}. Trong đó có {num(fresh)} từ mới, {count("d")} bài hội thoại và {talk} bài phát âm, ngữ pháp, shadowing, nghe chép.</p>
        {easy > 0 && <p>{num(easy)} từ dễ hơn trình độ của bạn được kiểm tra nhanh, mỗi buổi {EASY} từ. Từ nào biết rồi thì bỏ qua, từ nào sai mới vào lịch học.</p>}
        <div className="plan-level">
          <h3>Giai đoạn {phase.id}: {phase.name}</h3>
          <p>{phase.goal} Đích đến: {phase.output.charAt(0).toLowerCase() + phase.output.slice(1)}</p>
          <p>{a.fresh === false ? `Bạn đúng ${right.filter((x, i) => x && asked.includes(i)).length} trên ${asked.length} câu, hợp với giai đoạn ${tested}.${advised < tested ? ` Bạn tự thấy phần nói chưa tới mức đó, nên lộ trình bắt đầu từ giai đoạn ${advised}.` : ""} Bạn đổi được nếu thấy chưa hợp.` : "Bạn học lại từ đầu nên bắt đầu ở giai đoạn 1. Bạn đổi được nếu thấy quá dễ."}</p>
          <div className="controls" role="group" aria-label="Giai đoạn bắt đầu">
            {phases.map((p) => <button key={p.id} className="toggle" aria-pressed={phase.id === p.id} onClick={() => put({ phase: p.id })}>{p.id}. {p.name}</button>)}
          </div>
        </div>
        <h3>Ba buổi đầu</h3>
        <ol className="plan-preview">
          {days.slice(0, 3).map((d, i) => (
            <li key={i}><b>Buổi {i + 1}</b><span>{dayMinutes(d)} phút</span><ul>{d.map((t) => <li key={t}>{viewTask(t, stages)?.name}</li>)}</ul></li>
          ))}
        </ol>
        <div className="controls">
          <button className="btn" onClick={() => { createPlan(answers, days); onEnd(); }}>{old ? "Thay bằng lộ trình này" : "Bắt đầu lộ trình"}</button>
          <button className="toggle" onClick={() => go(-1)}>Sửa câu trả lời</button>
          {old && <button className="link plain" onClick={onEnd}>Giữ lộ trình cũ</button>}
        </div>
      </div>
    );
  }

  const s = n >= 0
    ? {
        q: placement[n].q,
        note: `Câu kiểm tra ${n + 1}. ${placement[n].hear ? "Bấm nghe rồi chọn, nghe lại được nhiều lần. " : ""}Không biết thì cứ chọn “${unsure}”.`,
        ok: test[n] !== undefined,
        body: <>{placement[n].hear && <div className="controls"><button className="toggle" onClick={() => speak([{ id: "xep-lop", text: placement[n].hear!, as: softRole }], 0.95)}><SpeakerHighIcon weight="fill" aria-hidden /> Nghe câu này</button></div>}{one(test[n], [...placement[n].options, unsure].map((label, id) => ({ id: label === unsure ? -1 : id, label })), (v) => setTest(Object.assign([...test], { [n]: v })))}</>,
      }
    : screens[step];
  return (
    <div className="plan-quiz">
      <progress className="bar" value={at + 1} max={steps.length} aria-label={`Bước ${at + 1} trên ${steps.length}`} />
      <h2 ref={title} tabIndex={-1} id="cau-hoi">{s.q}</h2>
      {s.note && <p className="lead">{s.note}</p>}
      {s.body}
      <div className="controls">
        <button className="btn" disabled={!s.ok} onClick={() => go(1)}>{steps[at + 1] === "end" ? "Xem lộ trình" : "Tiếp tục"}</button>
        {at > 0 && <button className="toggle" onClick={() => go(-1)}>Quay lại</button>}
        {old && <button className="link plain" onClick={onEnd}>Giữ lộ trình cũ</button>}
      </div>
    </div>
  );
}
