"use client";
import { useSyncExternalStore } from "react";
import { currentUser, onUser } from "./auth";
import type { Answers, Task } from "./plan";
import { supabase } from "./supabase/client";
import { today } from "./words";

/** ticks: "buổi.việc" đã xong. finish: ngày học xong của từng buổi. */
export type Plan = { id: number; at: number; answers: Answers; days: Task[][]; ticks: string[]; finish: Record<string, number> };

const GUEST = "ronalhieu:lo-trinh";
const keyOf = (id?: string) => (id ? `${GUEST}:${id}` : GUEST);
let owner: string | undefined;
let cache: Plan | null | undefined; // undefined: chưa đọc
let timer: ReturnType<typeof setTimeout> | undefined;
let watching = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function clean(v: unknown): Plan | null {
  const p = v as Plan | null;
  const ok =
    p && typeof p === "object" && Number.isFinite(p.id) && Number.isFinite(p.at) &&
    Array.isArray(p.days) && p.days.length > 0 && p.days.every((d) => Array.isArray(d) && d.every((t) => typeof t === "string")) &&
    Array.isArray(p.ticks) && p.finish && typeof p.finish === "object" &&
    Array.isArray(p.answers?.weekdays) && p.answers.weekdays.length > 0 && p.answers.weekdays.every((d) => Number.isInteger(d) && d >= 0 && d < 7);
  return ok ? p : null;
}
function load(key: string) {
  try {
    return clean(JSON.parse(localStorage.getItem(key) ?? "null"));
  } catch {
    return null;
  }
}
function store(key: string, p: Plan | null) {
  try {
    if (p) localStorage.setItem(key, JSON.stringify(p));
    else localStorage.removeItem(key);
  } catch {
    // Trình duyệt chặn lưu trữ: lộ trình chỉ giữ trong phiên này.
  }
}
const read = () => (cache === undefined ? (cache = load(keyOf(owner))) : cache);

/** Hai lộ trình khác nhau: giữ cái tạo sau. Cùng một lộ trình trên hai máy: lấy bản sửa sau. */
function newer(a: Plan | null, b: Plan | null) {
  if (!a || !b) return a ?? b;
  if (a.id !== b.id) return a.id > b.id ? a : b;
  return a.at >= b.at ? a : b;
}
async function sync(id: string) {
  const { data, error } = await supabase()!.from("study_plan").select("plan").maybeSingle();
  if (error || owner !== id) return;
  const remote = clean(data?.plan);
  const best = newer(newer(read(), remote), load(GUEST));
  if (!best) return;
  cache = best;
  store(keyOf(id), best);
  emit();
  if (remote && remote.id === best.id && remote.at === best.at) return store(GUEST, null);
  const sent = await supabase()!.from("study_plan").upsert({ plan: best }, { onConflict: "user_id" });
  if (!sent.error) store(GUEST, null);
}
function later(id: string, ms: number) {
  clearTimeout(timer);
  timer = setTimeout(() => void sync(id), ms);
}
function follow() {
  const id = currentUser()?.id;
  if (id === owner) return;
  owner = id;
  cache = undefined;
  emit();
  if (id) later(id, 0);
}
function subscribe(l: () => void) {
  listeners.add(l);
  if (!watching) {
    watching = true;
    onUser(follow);
    follow();
  }
  return () => void listeners.delete(l);
}
function save(p: Plan) {
  cache = { ...p, at: Date.now() };
  store(keyOf(owner), cache);
  emit();
  if (owner) later(owner, 1500);
}

export const createPlan = (answers: Answers, days: Task[][]) => save({ id: Date.now(), at: 0, answers, days, ticks: [], finish: {} });

/** Buổi đang học: buổi đầu tiên chưa xong. Bằng số buổi nếu đã học hết. */
export const currentDay = (p: Plan) => {
  const i = p.days.findIndex((_, d) => p.finish[d] === undefined);
  return i < 0 ? p.days.length : i;
};
export const finishedOn = (p: Plan, day: number) => Object.keys(p.finish).filter((k) => p.finish[k] === day).map(Number).sort((a, b) => b - a);

export function setTick(day: number, i: number, on: boolean) {
  const p = read();
  const list = p?.days[day];
  if (!p || !list?.[i]) return;
  const id = `${day}.${i}`;
  const ticks = p.ticks.filter((t) => t !== id);
  if (on) ticks.push(id);
  const finish = { ...p.finish };
  if (list.every((_, n) => ticks.includes(`${day}.${n}`))) finish[day] ??= today();
  else delete finish[day];
  save({ ...p, ticks, finish });
}
/** Học xong ở trang khác thì tự đánh dấu việc tương ứng của buổi đang học. */
export function finishTask(task: Task) {
  const p = read();
  if (!p) return;
  const day = currentDay(p);
  const i = p.days[day]?.indexOf(task) ?? -1;
  if (i >= 0 && !p.ticks.includes(`${day}.${i}`)) setTick(day, i, true);
}

/** undefined: đang dựng trang trên máy chủ, chưa biết có lộ trình hay không. */
export const usePlan = () => useSyncExternalStore<Plan | null | undefined>(subscribe, read, () => undefined);
