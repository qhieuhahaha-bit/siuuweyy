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
