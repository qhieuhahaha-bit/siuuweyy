"use client";
import { useActivity } from "./activity";
import { weekdayOf } from "./plan";
import { usePlan } from "./plan-store";
import { activeDays, longest, streak } from "./streak";
import { today, useMemory } from "./words";

/** Chuỗi ngày học của người đang dùng, tính lại mỗi khi có thêm phút học hay từ vừa ôn. */
export function useStreak() {
  const days = useActivity();
  const memory = useMemory();
  const plan = usePlan();
  const now = today();
  const active = activeDays(days, memory, plan?.finish, (ms) => Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000) / 86400000), now);
  const isRest = (d: number) => !!plan && !plan.answers.weekdays.includes(weekdayOf(d));
  return { now, days, active, isRest, run: streak(active, now, isRest), best: longest(active, now, isRest) };
}
