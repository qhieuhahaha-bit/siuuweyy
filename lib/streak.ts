/** Số ngày học liên tiếp tính tới hôm nay. Hôm nay chưa học thì chưa mất chuỗi; ngày nghỉ trong lộ trình không cộng cũng không làm đứt. */
export function streak(active: Set<number>, today: number, isRest: (day: number) => boolean) {
  let n = 0;
  const first = active.size ? Math.min(...active) : today + 1;
  for (let d = today; d >= first; d--) {
    if (active.has(d)) n++;
    else if (d !== today && !isRest(d)) break;
  }
  return n;
}
/** Thứ hai của tuần chứa ngày này. Ngày 0 (1/1/1970) là thứ năm. */
export const mondayOf = (day: number) => day - ((((day + 3) % 7) + 7) % 7);
/** Chuỗi dài nhất từng có, cùng cách tính với streak. */
export function longest(active: Set<number>, today: number, isRest: (day: number) => boolean) {
  let best = 0, n = 0;
  for (let d = active.size ? Math.min(...active) : today + 1; d <= today; d++) {
    if (active.has(d)) best = Math.max(best, ++n);
    else if (d !== today && !isRest(d)) n = 0;
  }
  return best;
}
/** Ngày có học: học ít nhất một phút, có ôn từ, hoặc xong một buổi. Dùng chung cho trang web và thư nhắc nên không tin sẵn kiểu dữ liệu. */
export function activeDays(days: unknown, words: unknown, finish: unknown, toDay: (ms: number) => number, now: number) {
  const obj = (v: unknown): [string, unknown][] => (v && typeof v === "object" ? Object.entries(v) : []);
  const out = [
    ...obj(days).filter(([, by]) => obj(by).reduce((n, [, s]) => n + (typeof s === "number" ? s : 0), 0) >= 60).map(([d]) => Number(d)),
    ...obj(words).map(([, m]) => (Array.isArray(m) ? toDay(Number(m[2])) : NaN)),
    ...obj(finish).map(([, d]) => Number(d)),
  ];
  // Chỉ nhận ngày từ năm 2020 tới nay, để dữ liệu hỏng không làm vòng lặp chạy quá dài
  return new Set(out.filter((d) => Number.isInteger(d) && d <= now && d > 18262));
}
