"use client";
import { CheckIcon } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import type { Stage } from "@/lib/curriculum";
import { buildPlan, goals, levelFor, placement, weaks, weekdayNames, type Answers } from "@/lib/plan";
import { createPlan, usePlan } from "@/lib/plan-store";
import { useDone } from "@/lib/progress";
import { wordSets } from "@/lib/vocabulary-index";
import { dayMinutes, viewTask } from "./PlanTasks";
import { levels } from "./Roadmap";

type Draft = Partial<Answers> & { fresh?: boolean; goal?: Answers["goals"][number] };
const week = [1, 2, 3, 4, 5, 6, 0];
const unsure = "Mình không biết";

/** Bộ câu hỏi trước khi dựng lộ trình. Mỗi màn hình một câu. */
export function PlanQuiz({ stages, onEnd }: { stages: Stage[]; onEnd: () => void }) {
  const old = usePlan();
  const done = useDone();
  const [a, setA] = useState<Draft>(() => (old ? { ...old.answers, goals: old.answers.goals ?? [(old.answers as Draft).goal ?? "daily"], level: undefined } : { goals: [], topics: [], weekdays: [1, 3, 5] }));
  const [test, setTest] = useState<(number | undefined)[]>([]);
  const [at, setAt] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const put = (x: Draft) => setA({ ...a, ...x });

  const right = placement.filter((q, i) => test[i] === q.answer).length;
  const advised = a.fresh ? "sand" : levelFor(right);
  const steps = ["goal", "level", ...(a.fresh === false ? placement.map((_, i) => `test${i}`) : []), "topics", "weak", "minutes", "weekdays", "weeks", "end"];
  const step = steps[at];
  const n = step.startsWith("test") ? Number(step.slice(4)) : -1;
  const go = (d: number) => {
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
        { id: false, label: "Mình biết một ít rồi", note: `Làm ${placement.length} câu ngắn để chọn đúng trình độ.` },
      ], (fresh) => put({ fresh, level: undefined })),
    },
    topics: { q: "Bạn muốn học sớm chủ đề nào?", note: "Chọn bao nhiêu cũng được. Bỏ trống thì chủ đề được chọn theo mục tiêu của bạn.", ok: true, body: many(a.topics ?? [], stages.flatMap((s) => s.units).map((u) => ({ id: u.slug, label: u.title })), (topics) => put({ topics })) },
    weak: { q: "Điều gì làm bạn khó nói chuyện nhất?", note: "Phần này được luyện thêm trong lộ trình.", ok: !!a.weak, body: one(a.weak, weaks, (weak) => put({ weak })) },
    minutes: {
      q: "Mỗi buổi bạn học được bao lâu?",
      ok: !!a.minutes,
      body: one<Answers["minutes"]>(a.minutes, [
        { id: 10, label: "10 phút", note: "Mỗi buổi một, hai việc nhỏ." },
        { id: 20, label: "20 phút", note: "Hai buổi xong một bài." },
        { id: 30, label: "30 phút", note: "Thêm một bộ từ và luyện điểm yếu mỗi buổi." },
        { id: 40, label: "40 phút", note: "Mỗi buổi trọn một bài và một bộ từ." },
      ], (minutes) => put({ minutes })),
    },
    weekdays: { q: "Bạn học vào những ngày nào?", note: a.weekdays?.length ? `${a.weekdays.length} buổi mỗi tuần.` : "Chọn ít nhất một ngày.", ok: !!a.weekdays?.length, body: many(a.weekdays ?? [], week.map((d) => ({ id: d, label: weekdayNames[d] })), (weekdays) => put({ weekdays })) },
    weeks: { q: "Bạn muốn lộ trình dài bao lâu?", note: "Học xong, bạn làm tiếp lộ trình mới từ chỗ đã dừng.", ok: !!a.weeks, body: one<Answers["weeks"]>(a.weeks, [{ id: 4, label: "4 tuần" }, { id: 8, label: "8 tuần" }, { id: 12, label: "12 tuần" }], (weeks) => put({ weeks })) },
  };

  if (step === "end") {
    const answers: Answers = { goals: goals.filter((g) => aims.includes(g.id)).map((g) => g.id), level: a.level ?? advised, topics: a.topics ?? [], weak: a.weak!, minutes: a.minutes!, weekdays: [...a.weekdays!].sort(), weeks: a.weeks! };
    // Bộ từ đã học trong lộ trình trước thì không xếp lại
    const known = old ? old.days.flatMap((d, i) => d.filter((t, j) => t[0] === "b" && old.ticks.includes(`${i}.${j}`)).map((t) => t.slice(2))) : [];
    const days = buildPlan(answers, stages, wordSets, done, known);
    const count = (k: string) => new Set(days.flat().filter((t) => t[0] === k)).size;
    return (
      <div className="plan-quiz">
        <h2 ref={title} tabIndex={-1}>Lộ trình dành cho bạn</h2>
        <p className="lead">{days.length} buổi trong {answers.weeks} tuần, mỗi buổi khoảng {answers.minutes} phút: {count("d")} bài hội thoại mới và {count("b")} bộ từ.</p>
        <div className="plan-level">
          <p>{a.fresh === false ? `Bạn trả lời đúng ${right} trên ${placement.length} câu, nên bắt đầu từ ${stages.find((s) => s.id === advised)!.name}. Bạn đổi được nếu thấy chưa hợp.` : "Bạn bắt đầu từ Bờ cát. Bạn đổi được nếu thấy chưa hợp."}</p>
          <div className="controls" role="group" aria-label="Trình độ bắt đầu">
            {stages.map((s) => <button key={s.id} className="toggle" aria-pressed={answers.level === s.id} onClick={() => put({ level: s.id })}>{s.name}: {levels[s.id]}</button>)}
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
        note: `Câu kiểm tra ${n + 1} trên ${placement.length}. Không biết thì cứ chọn “${unsure}”.`,
        ok: test[n] !== undefined,
        body: one(test[n], [...placement[n].options, unsure].map((label, id) => ({ id: label === unsure ? -1 : id, label })), (v) => setTest(Object.assign([...test], { [n]: v }))),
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
