"use client";
import { CheckIcon, FlameIcon, MoonIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { secondsOn } from "@/lib/activity";
import { useLang } from "@/lib/lang";
import { dateText, weekdayNames, weekdayOf } from "@/lib/plan";
import { useStreak } from "@/lib/streak-store";
import { mondayOf } from "@/lib/streak";
import { ReminderSwitch } from "./ReminderSwitch";

const short = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const ranges = [{ id: "7", name: "7 ngày" }, { id: "30", name: "30 ngày" }, { id: "12", name: "12 tuần" }];

/** Bảng báo cáo: chuỗi ngày học, biểu đồ thời gian học và nhắc học qua email. */
export function Report({ mail }: { mail: boolean }) {
  const { now, days, active, isRest, run, best } = useStreak();
  const [range, setRange] = useState("7");
  const [at, setAt] = useState(-1);
  const en = useLang() === "en";
  const dayMonth = (d: number) => (en ? new Date(d * 86400000).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric" }) : dateText(d).split(", ")[1]);
  const monday = mondayOf(now);
  const week = Array.from({ length: 7 }, (_, i) => monday + i);
  const minutes = (d: number) => Math.round(secondsOn(days, d) / 60);
  const bars = range === "12"
    ? Array.from({ length: 12 }, (_, i) => {
        const from = monday - (11 - i) * 7;
        return { key: from, name: `Tuần từ ${dateText(from).split(", ")[1]}`, tick: i % 3 === 2 || i === 0 ? dayMonth(from) : "", n: Math.round([0, 1, 2, 3, 4, 5, 6].reduce((s, d) => s + secondsOn(days, from + d), 0) / 60), last: i === 11 };
      })
    : Array.from({ length: +range }, (_, i) => {
        const d = now - (+range - 1 - i);
        return { key: d, name: dateText(d), tick: range === "7" ? short[weekdayOf(d)] : (+range - 1 - i) % 7 === 0 ? dayMonth(d) : "", n: minutes(d), last: d === now };
      });
  const most = Math.max(...bars.map((b) => b.n));
  const step = [5, 10, 20, 30, 60, 120, 300, 600, 1200].find((s) => s * 2 >= most) ?? Math.ceil(most / 2);
  const total = bars.reduce((s, b) => s + b.n, 0);
  const pick = bars[at];
  const did = active.has(now);
  const status = did ? "Hôm nay bạn đã học. Chuỗi đã được giữ." : isRest(now) ? "Hôm nay là ngày nghỉ trong lịch, chuỗi không bị mất." : run ? "Hôm nay bạn chưa học. Học ít nhất 1 phút để giữ chuỗi." : "Học ít nhất 1 phút hôm nay để bắt đầu chuỗi.";

  return (
    <section className="report" aria-labelledby="bao-cao">
      <h2 id="bao-cao">Báo cáo học tập</h2>
      <div className="report-grid">
        <div className="stat-card report-run">
          <h3>Chuỗi ngày học</h3>
          <p className="run-now" data-on={did || undefined}><FlameIcon weight={did ? "fill" : "regular"} aria-hidden /><strong>{run} ngày</strong></p>
          <p role="status">{status}</p>
          <ol className="run-week" aria-label="Các ngày trong tuần này">
            {week.map((d) => {
              const state = active.has(d) ? "done" : d > now ? "next" : isRest(d) ? "rest" : d === now ? "today" : "miss";
              const say = { done: "đã học", next: "chưa tới", rest: "ngày nghỉ", today: "hôm nay chưa học", miss: "không học" }[state];
              return (
                <li key={d} data-state={state} data-today={d === now || undefined}>
                  <i aria-hidden>{state === "done" ? <CheckIcon weight="bold" /> : state === "rest" ? <MoonIcon /> : null}</i>
                  <span aria-hidden>{short[weekdayOf(d)]}</span>
                  <span className="sr">{weekdayNames[weekdayOf(d)]}: {say}</span>
                </li>
              );
            })}
          </ol>
          <dl className="run-facts">
            <div><dt>Chuỗi dài nhất</dt><dd>{best} ngày</dd></div>
            <div><dt>Tổng số ngày đã học</dt><dd>{active.size} ngày</dd></div>
          </dl>
        </div>

        <div className="stat-card report-chart">
          <div className="stat-head">
            <h3>Biểu đồ tiến độ học tập</h3>
            <div className="range" role="group" aria-label="Khoảng thời gian">
              {ranges.map((r) => <button key={r.id} aria-pressed={range === r.id} onClick={() => { setRange(r.id); setAt(-1); }}>{r.name}</button>)}
            </div>
          </div>
          <p className="chart-say">{pick ? <><b>{pick.n} phút</b> <span>{pick.name}</span></> : <><b>{total} phút</b> <span>tổng thời gian học</span></>}</p>
          <div className="chart" aria-hidden="true" onPointerLeave={() => setAt(-1)}>
            {[2, 1, 0].map((k) => <span key={k} className="chart-line" style={{ bottom: `${k * 50}%` }}>{k * step}</span>)}
            <ol data-range={range}>
              {bars.map((b, i) => (
                <li key={b.key} data-on={at === i || undefined} data-last={b.last || undefined} onPointerEnter={() => setAt(i)} onPointerDown={() => setAt(i)}>
                  <i style={{ height: `${(b.n / (step * 2)) * 100}%` }} />
                  <span>{b.tick}</span>
                </li>
              ))}
            </ol>
            {!total && <p className="chart-empty">Chưa có phút học nào. Mở một bài học, thời gian sẽ tự được ghi lại.</p>}
          </div>
          <details className="chart-data">
            <summary>Xem số liệu</summary>
            <table>
              <thead><tr><th scope="col">Thời gian</th><th scope="col">Số phút học</th></tr></thead>
              <tbody>{bars.toReversed().map((b) => <tr key={b.key}><th scope="row">{b.name}</th><td>{b.n}</td></tr>)}</tbody>
            </table>
          </details>
        </div>
      </div>
      <ReminderSwitch ready={mail} />
    </section>
  );
}
