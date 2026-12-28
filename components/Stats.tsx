"use client";
import { ArrowRightIcon, BookOpenIcon, CalendarCheckIcon, CardsIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";
import { secondsOn, useActivity } from "@/lib/activity";
import { useUser } from "@/lib/auth";
import type { Stage } from "@/lib/curriculum";
import { dateText, weekdayNames, weekdayOf } from "@/lib/plan";
import { currentDay, usePlan } from "@/lib/plan-store";
import { useDone } from "@/lib/progress";
import { mondayOf, streak } from "@/lib/streak";
import { today, useMemory } from "@/lib/words";
import { PlanTabs } from "./PlanTabs";
import { Scene } from "./Scene";

const parts = [["d", "hoi-thoai"], ["w", "tu-vung"], ["n", "luyen-noi"], ["k", "kiem-tra"]];
const short = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

export function Stats({ stages }: { stages: Stage[] }) {
  const user = useUser();
  const plan = usePlan();
  const done = useDone();
  const memory = useMemory();
  const days = useActivity();
  const [back, setBack] = useState(0);
  if (plan === undefined) return <><Scene art="lo-trinh"><h1>Tiến độ</h1></Scene><PlanTabs /><p className="lead" role="status">Đang mở tiến độ của bạn.</p></>;

  const now = today();
  const words = Object.values(memory);
  const due = words.filter((m) => m[1] <= now).length;
  const toDay = (ms: number) => Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000) / 86400000);
  // Ngày có học: học ít nhất một phút, có ôn từ, hoặc xong một buổi
  const active = new Set([
    ...Object.keys(days).map(Number).filter((d) => secondsOn(days, d) >= 60),
    ...words.map((m) => toDay(m[2])),
    ...Object.values(plan?.finish ?? {}),
  ].filter((d) => d <= now));
  const run = streak(active, now, (d) => !!plan && !plan.answers.weekdays.includes(weekdayOf(d)));

  // Bài đang học dở: theo lộ trình nếu có, không thì bài đầu tiên chưa học
  const units = stages.flatMap((s) => s.units);
  const ticked = new Set(plan?.days.flatMap((d, i) => d.filter((_, j) => plan.ticks.includes(`${i}.${j}`))));
  const inPlan = plan?.days.slice(currentDay(plan)).flat().find((t) => "dwnk".includes(t[0]) && t[1] === ":" && !ticked.has(t) && !done.includes(t.slice(2)) && units.some((u) => u.lessons.some((l) => l.slug === t.slice(2))))?.slice(2);
  const slug = inPlan ?? units.flatMap((u) => u.lessons).find((l) => !done.includes(l.slug))?.slug;
  const unit = units.find((u) => u.lessons.some((l) => l.slug === slug));
  const title = unit?.lessons.find((l) => l.slug === slug)?.title;
  const finished = inPlan ? parts.filter(([k]) => ticked.has(`${k}:${slug}`)).length : (unit?.lessons.filter((l) => done.includes(l.slug)).length ?? 0);
  const whole = inPlan ? parts.length : (unit?.lessons.length ?? 1);
  const at = inPlan ? parts.find(([k]) => !ticked.has(`${k}:${slug}`))?.[1] : undefined;

  const monday = mondayOf(now) - back * 7;
  const week = Array.from({ length: 7 }, (_, i) => ({ day: monday + i, minutes: Math.round(secondsOn(days, monday + i) / 60) }));
  const most = Math.max(...week.map((d) => d.minutes), 10);
  const total = week.reduce((n, d) => n + d.minutes, 0);
  const oldest = Math.min(...Object.keys(days).map(Number), now);
  const name = String(user?.user_metadata?.full_name ?? user?.user_metadata?.name ?? "").trim().split(/\s+/).pop();
  const buoi = plan ? Object.keys(plan.finish).length : 0;

  return (
    <>
      <Scene art="lo-trinh">
        <h1>Xin chào{name ? `, ${name}` : ""}!</h1>
        <p className="lead">Theo dõi hành trình học tiếng Anh của bạn.</p>
      </Scene>
      <PlanTabs />
      <ul className="stat-row">
        <li><BookOpenIcon aria-hidden /><p>Bài đã học<strong>{done.length}</strong></p></li>
        <li><CardsIcon aria-hidden /><p>Từ đã học<strong>{words.length.toLocaleString("vi-VN")}</strong></p></li>
        <li><CalendarCheckIcon aria-hidden /><p>Chuỗi ngày học<strong>{run} ngày</strong></p></li>
      </ul>

      <section className="stat-card stat-next" aria-labelledby="hoc-tiep">
        <div>
          <p className="stat-over">{finished ? "Tiếp tục bài học" : "Bài học tiếp theo"}</p>
          <h2 id="hoc-tiep">{title ?? "Bạn đã học hết các bài"}</h2>
          {title && (
            <>
              <progress className="bar" value={finished} max={whole} aria-label={inPlan ? "Tiến độ bài này" : `Tiến độ khóa ${unit!.title}`} />
              <p className="small">{inPlan ? `Xong ${finished} trên ${whole} phần của bài.` : `Xong ${finished} trên ${whole} bài của khóa ${unit!.title}.`}</p>
            </>
          )}
        </div>
        <Link className="pill" href={title ? `/bai-hoc/${slug}${at ? `#${at}` : ""}` : "/luyen-noi"}>{!title ? "Luyện nói" : finished ? "Học tiếp" : "Vào bài"} <span className="pill-end"><ArrowRightIcon aria-hidden /></span></Link>
      </section>

      <div className="stat-two">
        <section className="stat-card" aria-labelledby="hoat-dong">
          <div className="stat-head">
            <h2 id="hoat-dong">{back ? `Tuần từ ${dateText(monday).split(", ")[1]}` : "Hoạt động trong tuần"}</h2>
            <div className="controls">
              {monday > oldest && <button className="link plain" onClick={() => setBack(back + 1)}>Tuần trước</button>}
              {back > 0 && <button className="link plain" onClick={() => setBack(back - 1)}>Tuần sau</button>}
            </div>
          </div>
          <p className="small" aria-live="polite">{total ? `Tổng cộng ${total} phút học.` : back ? "Tuần này không có phút học nào." : "Chưa có phút học nào trong tuần này. Mở một bài học, thời gian sẽ tự được ghi lại."}</p>
          <ol className="week-bars">
            {week.map((d) => (
              <li key={d.day} data-today={d.day === now || undefined} title={`${dateText(d.day)}: ${d.minutes} phút`}>
                <span className="sr">{weekdayNames[weekdayOf(d.day)]}: {d.minutes} phút{d.day === now ? ", hôm nay" : ""}</span>
                <span className="week-col" aria-hidden><span>{d.minutes || ""}</span><i style={{ height: `${(d.minutes / most) * 100}%` }} /></span>
                <span aria-hidden>{short[weekdayOf(d.day)]}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="stat-card stat-due" aria-labelledby="can-on">
          <h2 id="can-on">Từ cần ôn tập</h2>
          <p className="stat-count"><CardsIcon aria-hidden />{due ? `${due} từ đang chờ ôn` : words.length ? "Hôm nay không có từ nào cần ôn" : "Bạn chưa học bộ từ nào"}</p>
          <Link className={due ? "btn" : "toggle"} href={due ? "/on-tap" : "/tu-vung"}>{due ? "Ôn tập ngay" : words.length ? "Học thêm từ mới" : "Chọn bộ từ đầu tiên"}</Link>
        </section>
      </div>

      <section className="stat-card" aria-labelledby="ca-chang">
        <h2 id="ca-chang">Lộ trình của bạn</h2>
        {plan ? (
          <>
            <progress className="bar" value={buoi} max={plan.days.length} aria-labelledby="ca-chang" />
            <p>Xong {buoi} trên {plan.days.length} buổi. Ngày nghỉ trong lịch không làm mất chuỗi ngày học.</p>
            <Link className="toggle" href="/lo-trinh/cua-toi">Mở lịch học</Link>
          </>
        ) : (
          <>
            <p>Bạn chưa có lộ trình. Trả lời vài câu hỏi để có lịch học từng ngày.</p>
            <Link className="btn" href="/lo-trinh/cua-toi">Tạo lộ trình</Link>
          </>
        )}
      </section>
    </>
  );
}
