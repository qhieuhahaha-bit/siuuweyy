"use client";
import { CheckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useUser } from "@/lib/auth";
import type { Stage } from "@/lib/curriculum";
import { dateText, datesFor, monthText, weekdayOf } from "@/lib/plan";
import { phaseOf, phases } from "@/lib/phases";
import { isPractice } from "@/lib/practice";
import { currentDay, finishedOn, usePlan, type Plan } from "@/lib/plan-store";
import { authReady } from "@/lib/supabase/config";
import { today, useMemory } from "@/lib/words";
import { PlanQuiz } from "./PlanQuiz";
import { PlanTabs } from "./PlanTabs";
import { dayMinutes, TaskList, viewTask } from "./PlanTasks";
import { Scene } from "./Scene";
import { DoneStar } from "./DoneStar";

const home = "/lo-trinh/cua-toi";

/** Hôm nay nên mở buổi nào, và vì sao. */
function useToday(plan: Plan | null | undefined) {
  if (!plan) return null;
  const now = today();
  const day = currentDay(plan);
  const finished = finishedOn(plan, now);
  const studyDay = plan.answers.weekdays.includes(weekdayOf(now));
  const dates = datesFor(plan.days.length - day, plan.answers.weekdays, now, finished.length > 0);
  return { now, day, finished, studyDay, dates, over: day >= plan.days.length };
}

export function MyPlan({ stages }: { stages: Stage[] }) {
  const plan = usePlan();
  const user = useUser();
  const [asking, setAsking] = useState(false);
  const [whole, setWhole] = useState(false);
  const [early, setEarly] = useState<number | null>(null);
  const top = useRef<HTMLHeadingElement>(null);
  const t = useToday(plan);
  const learned = Object.keys(useMemory()).length;
  const end = () => {
    setAsking(false);
    setEarly(null);
    requestAnimationFrame(() => top.current?.focus());
  };
  const heading = <><Scene art="lo-trinh"><h1 ref={top} tabIndex={-1}>Lộ trình của bạn</h1></Scene><PlanTabs /></>;
  if (plan === undefined) return <>{heading}<p className="lead" role="status">Đang mở lộ trình của bạn.</p></>;
  if (asking || !plan || !t)
    return (
      <>
        {heading}
        {!plan && <p className="lead">Trả lời vài câu hỏi, bạn sẽ biết mỗi ngày nên học gì và luyện gì.</p>}
        <PlanQuiz stages={stages} onEnd={end} />
      </>
    );

  const total = plan.days.length;
  const phase = phases.find((p) => p.id === phaseOf(plan.answers))!;
  const perWeek = plan.answers.weekdays.length;
  // Hôm nay đã học xong hoặc là ngày nghỉ thì chưa mở buổi tiếp theo, trừ khi người học muốn học trước
  const rest = !t.over && early !== t.day && (t.finished.length > 0 || !t.studyDay) && !plan.ticks.some((x) => x.startsWith(`${t.day}.`));
  return (
    <>
      {heading}
      <section className="today" aria-labelledby="hom-nay">
        {t.over ? (
          <>
            <h2 id="hom-nay">Bạn đã học hết {total} buổi</h2>
            <p className="lead">Làm lại bộ câu hỏi để có lộ trình tiếp theo. Bài đã học sẽ không xếp lại từ đầu.</p>
            <button className="btn" onClick={() => setAsking(true)}>Tạo lộ trình tiếp theo</button>
          </>
        ) : rest ? (
          <>
            <h2 id="hom-nay">{t.finished.length ? "Xong buổi học hôm nay" : "Hôm nay là ngày nghỉ"}</h2>
            <p className="lead">Buổi {t.day + 1} vào {dateText(t.dates[0]).toLowerCase()}, khoảng {dayMinutes(plan.days[t.day])} phút.</p>
            <button className="toggle" onClick={() => setEarly(t.day)}>Học trước buổi {t.day + 1}</button>
          </>
        ) : (
          <>
            <h2 id="hom-nay">Hôm nay, {dateText(t.now).toLowerCase()}</h2>
            <p className="lead">Buổi {t.day + 1} trên {total}, khoảng {dayMinutes(plan.days[t.day])} phút. Làm lần lượt từ trên xuống, việc nào xong thì đánh dấu.</p>
            <TaskList plan={plan} day={t.day} stages={stages} />
          </>
        )}
        {!plan.answers.words && !t.over && <p className="small">Lộ trình này được tạo trước khi có phần từ mới mỗi ngày. <button className="link plain" onClick={() => setAsking(true)}>Trả lời lại câu hỏi</button> để có lộ trình học hết 5.001 từ.</p>}
        {t.finished.length > 0 && (
          <details className="today-done">
            <summary>Xem lại buổi {t.finished[0] + 1} vừa xong</summary>
            <TaskList plan={plan} day={t.finished[0]} stages={stages} />
          </details>
        )}
      </section>

      <section className="plan-phase" aria-labelledby="giai-doan">
        <h2 id="giai-doan">Giai đoạn {phase.id}: {phase.name}</h2>
        <p className="lead">{phase.goal}</p>
        <p><b>Đích đến:</b> {phase.output}</p>
        <Link className="link" href="/lo-trinh#bon-giai-doan">Xem cả bốn giai đoạn</Link>
      </section>

      <section className="plan-all" aria-labelledby="ca-lo-trinh">
        <h2 id="ca-lo-trinh">Cả lộ trình</h2>
        <p className="lead">Đã xong {Object.keys(plan.finish).length} trên {total} buổi{plan.answers.words ? <>, đã học {learned.toLocaleString("vi")} từ. Đều đặn thì xong vào {monthText(t.dates.at(-1) ?? t.now)}</> : ""}. Lỡ một ngày cũng không sao, các buổi sau tự lùi lại.</p>
        <progress className="bar" value={Object.keys(plan.finish).length} max={total} aria-label={`Đã xong ${Object.keys(plan.finish).length} trên ${total} buổi`} />
        {Array.from({ length: Math.ceil(total / perWeek) }, (_, w) => {
          const from = w * perWeek;
          // Lộ trình có thể dài hơn trăm tuần, nên chỉ mở sẵn vài tuần quanh hôm nay
          const here = Math.floor(Math.min(t.day, total - 1) / perWeek);
          if (!whole && Math.ceil(total / perWeek) > 12 && (w < here - 1 || w > here + 4)) return null;
          const list = plan.days.slice(from, from + perWeek);
          const done = list.filter((_, i) => plan.finish[from + i] !== undefined).length;
          return (
            <details key={w} className="plan-week" data-done={done === list.length || undefined} open={Math.min(t.day, total - 1) >= from && Math.min(t.day, total - 1) < from + perWeek}>
              <summary><span>Tuần {w + 1}{done === list.length && <DoneStar />}</span><span>{done}/{list.length} buổi</span></summary>
              <ol>
                {list.map((d, i) => {
                  const day = from + i;
                  const fin = plan.finish[day];
                  const date = fin ?? t.dates[day - t.day];
                  return (
                    <li key={day} data-now={(fin === undefined && day === t.day) || undefined} data-done={fin !== undefined || undefined}>
                      {fin !== undefined && <DoneStar />}
                      <p><b>Buổi {day + 1}</b><span>{date !== undefined && dateText(date)}</span>{fin !== undefined && <span className="tick"><CheckIcon weight="bold" aria-hidden /> Đã xong</span>}</p>
                      <ul>{d.map((x) => <li key={x}>{viewTask(x, stages)?.name ?? "Bài này không còn trên web"}</li>)}</ul>
                    </li>
                  );
                })}
              </ol>
            </details>
          );
        })}
        {!whole && Math.ceil(total / perWeek) > 12 && <button className="link plain" onClick={() => setWhole(true)}>Xem cả {Math.ceil(total / perWeek)} tuần</button>}
        <div className="controls">
          <button className="toggle" onClick={() => setAsking(true)}>Trả lời lại câu hỏi</button>
          <Link className="link" href="/lo-trinh">Xem tất cả khóa học</Link>
        </div>
        {authReady && user === null && <p className="small">Lộ trình đang lưu trên trình duyệt này. <Link href={`/dang-nhap?tiep=${home}`}>Đăng nhập</Link> để mở trên máy khác.</p>}
        {!authReady && <p className="small">Lộ trình được lưu trên trình duyệt này.</p>}
      </section>
    </>
  );
}

/** Thẻ nhỏ ở trang chủ, trang Lộ trình và trang cá nhân. */
export function TodayCard({ stages }: { stages: Stage[] }) {
  const plan = usePlan();
  const t = useToday(plan);
  const left = plan && t && !t.over ? plan.days[t.day].map((x, i) => (plan.ticks.includes(`${t.day}.${i}`) ? null : viewTask(x, stages)?.name)).filter((x) => x) : [];
  const resting = t && !t.over && (t.finished.length > 0 || !t.studyDay) && left.length === plan!.days[t.day].length;
  return (
    <section className="today-card" aria-labelledby="hoc-gi">
      <div>
        <h2 id="hoc-gi">{!plan || !t ? "Lộ trình cho riêng bạn" : t.over ? "Bạn đã học hết lộ trình" : resting ? (t.finished.length ? "Xong buổi học hôm nay" : "Hôm nay là ngày nghỉ") : "Hôm nay học gì?"}</h2>
        <p className="lead">{!plan || !t ? "Trả lời vài câu hỏi về mục tiêu, trình độ và thời gian. Bạn sẽ có lịch học từng ngày." : t.over ? "Tạo lộ trình tiếp theo từ chỗ bạn đã dừng." : resting ? `Buổi ${t.day + 1} vào ${dateText(t.dates[0]).toLowerCase()}.` : `Buổi ${t.day + 1} trên ${plan.days.length}, còn ${left.length} việc.`}</p>
        <Link className="btn" href={home}>{!plan || !t ? "Tạo lộ trình" : resting ? "Xem lộ trình" : t.over ? "Tạo lộ trình tiếp theo" : "Mở việc hôm nay"}</Link>
      </div>
      {!resting && left.length > 0 && <ol>{left.map((x) => <li key={x}>{x}</li>)}</ol>}
      {(!plan || !t) && <img src="/tranh/hen-lich.svg" alt="" width={1200} height={675} loading="lazy" />}
    </section>
  );
}

/** Lối về việc hôm nay, khi người học đang mở một bài trong lộ trình. */
export function BackToPlan() {
  const path = usePathname();
  const plan = usePlan();
  if (!plan || !(/^\/(bai-hoc|tu-vung|on-tap|giao-tiep-ai)(\/|$)/.test(path) || isPractice(path))) return null;
  const day = currentDay(plan);
  // Vừa xong việc cuối của buổi thì vẫn hiện, để người học biết mình đã xong
  const [last] = finishedOn(plan, today());
  const show = day < plan.days.length && plan.days[day].some((_, i) => plan.ticks.includes(`${day}.${i}`)) ? day : last ?? day;
  const tasks = plan.days[show];
  if (!tasks) return null;
  const n = tasks.filter((_, i) => plan.ticks.includes(`${show}.${i}`)).length;
  return <p className="back-plan wrap"><Link className="toggle" href={home}>{n === tasks.length ? <><CheckIcon weight="bold" aria-hidden /> Xong buổi {show + 1}</> : `Lộ trình của bạn: xong ${n} trên ${tasks.length} việc`}</Link></p>;
}
