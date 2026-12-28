"use client";
import { useSyncExternalStore } from "react";
import { currentUser, onUser } from "./auth";
import { EASY, easySets, pickSets, type Answers, type Task } from "./plan";
import { supabase } from "./supabase/client";
import { wordSets } from "./vocabulary-index";
import { loadAll, remembered, today, toVocab, type Vocab } from "./words";

/** ticks: "buổi.việc" đã xong. finish: ngày học xong của từng buổi. */
export type Plan = { id: number; at: number; answers: Answers; days: Task[][]; ticks: string[]; finish: Record<string, number>;
  picked?: Record<string, string[]>; // từ của vài buổi gần đây, chốt lúc mở buổi
  easy?: number; // đã kiểm tra nhanh bao nhiêu từ dễ
  extra?: string[]; // từ dễ trả lời sai, được đưa vào lịch học
};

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
const KEEP = 8;
const rowsOf = async (slugs: string[]) => {
  const all = new Map((await loadAll()).map((s) => [s.slug, s.words]));
  return slugs.flatMap((s) => all.get(s) ?? []);
};
const asWords = async (list: string[]): Promise<Vocab[]> => {
  const all = new Map((await loadAll()).flatMap((s) => s.words.map((w) => [w[0], w] as const)));
  return list.flatMap((w) => (all.has(w) ? [toVocab(all.get(w)!)] : []));
};
/** Từ mới của một buổi. Lần đầu mở buổi thì chọn các từ chưa học tiếp theo rồi giữ nguyên, để cả ngày thấy cùng một danh sách. */
export async function wordsOf(day: number) {
  const before = read();
  const per = Number(before?.days[day]?.find((t) => t[0] === "m")?.slice(2) ?? 0);
  if (!before || !per) return [];
  if (before.picked?.[day]) return asWords(before.picked[day]);
  const main = (await rowsOf(pickSets(before.answers, wordSets, []))).map((w) => w[0]);
  const p = read();
  if (!p || p.id !== before.id) return [];
  if (p.picked?.[day]) return asWords(p.picked[day]);
  const memory = remembered();
  // Từ dễ mà trả lời sai được học trước, nhưng chỉ chiếm tối đa nửa buổi
  const extra = (p.extra ?? []).filter((w) => !memory[w]);
  const rest = main.filter((w) => !memory[w]);
  const list = [...extra.slice(0, Math.max(Math.ceil(per / 2), per - rest.length)), ...rest].slice(0, per);
  const old = Object.entries(p.picked ?? {}).sort((a, b) => Number(b[0]) - Number(a[0])).slice(0, KEEP - 1);
  save({ ...p, picked: { ...Object.fromEntries(old), [day]: list } });
  return asWords(list);
}
/** Từ của các buổi gần đây, để kiểm tra lại. */
export const recentWords = async () => asWords([...new Set(Object.values(read()?.picked ?? {}).flat())].filter((w) => remembered()[w]));
/** Lượt từ dễ tiếp theo cần kiểm tra nhanh, kèm số từ còn lại. */
export async function easyWords() {
  const p = read();
  if (!p) return { list: [], pool: [], left: 0 };
  const pool = (await rowsOf(easySets(p.answers, wordSets))).map(toVocab);
  const at = p.easy ?? 0;
  return { list: pool.slice(at, at + EASY), pool, left: Math.max(0, pool.length - at) };
}
/** Ghi một câu trả lời của lượt kiểm tra nhanh. Từ sai vào lịch học, đủ một buổi thì lộ trình dài thêm một buổi. */
export function gradeEasy(en: string, right: boolean) {
  const p = read();
  if (!p?.answers.words) return;
  const extra = p.extra ?? [];
  const add = !right && !extra.includes(en);
  const per = p.answers.words;
  const days = add && extra.length % per === 0 ? [...p.days, ["o", `m:${per}`]] : p.days;
  save({ ...p, easy: (p.easy ?? 0) + 1, extra: add ? [...extra, en] : extra, days });
}

/** Học xong ở trang khác thì tự đánh dấu việc tương ứng của buổi đang học. */
export function finishTask(task: Task) {
  const p = read();
  if (!p) return;
  const day = currentDay(p);
  const i = p.days[day]?.findIndex((t) => t === task || (task === "m" && t[0] === "m")) ?? -1;
  if (i >= 0 && !p.ticks.includes(`${day}.${i}`)) setTick(day, i, true);
}

/** undefined: đang dựng trang trên máy chủ, chưa biết có lộ trình hay không. */
export const usePlan = () => useSyncExternalStore<Plan | null | undefined>(subscribe, read, () => undefined);
