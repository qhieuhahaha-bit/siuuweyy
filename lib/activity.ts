"use client";
import { useSyncExternalStore } from "react";
import { currentUser, onUser } from "./auth";
import { supabase } from "./supabase/client";
import { today } from "./words";

/** Số giây học mỗi ngày, tách theo từng trình duyệt để gộp nhiều máy mà không đếm trùng. */
export type Days = Record<string, Record<string, number>>;
type Log = { me: string; days: Days };

const GUEST = "ronalhieu:gio-hoc";
const keyOf = (id?: string) => (id ? `${GUEST}:${id}` : GUEST);
const KEEP = 400; // chỉ giữ hơn một năm gần nhất
let owner: string | undefined;
let cache: Log | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let watching = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const EMPTY: Days = {};

function clean(v: unknown): Days {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  const out: Days = {};
  for (const [day, by] of Object.entries(v)) {
    if (!/^\d{1,6}$/.test(day) || Number(day) < today() - KEEP || !by || typeof by !== "object") continue;
    const good = Object.entries(by).filter(([, s]) => typeof s === "number" && s > 0 && s <= 86400) as [string, number][];
    if (good.length) out[day] = Object.fromEntries(good);
  }
  return out;
}
function load(key: string): Log {
  const me = Math.random().toString(36).slice(2, 8);
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "null");
    return { me: typeof v?.me === "string" ? v.me : me, days: clean(v?.days) };
  } catch {
    return { me, days: {} };
  }
}
function store(key: string, l: Log) {
  try {
    localStorage.setItem(key, JSON.stringify(l));
  } catch {
    // Trình duyệt chặn lưu trữ: chỉ nhớ trong phiên này.
  }
}
const read = () => (cache ??= load(keyOf(owner)));
function merge(...all: Days[]) {
  const out: Days = {};
  for (const days of all) for (const [d, by] of Object.entries(days)) for (const [who, s] of Object.entries(by)) (out[d] ??= {})[who] = Math.max(out[d][who] ?? 0, s);
  return out;
}
async function sync(id: string) {
  clearTimeout(timer);
  timer = undefined;
  const { data, error } = await supabase()!.from("study_activity").select("days").maybeSingle();
  if (error || owner !== id) return;
  const guest = load(GUEST).days;
  cache = { me: read().me, days: merge(clean(data?.days), read().days, guest) };
  store(keyOf(id), cache);
  emit();
  const sent = await supabase()!.from("study_activity").upsert({ days: cache.days }, { onConflict: "user_id" });
  if (!sent.error) try { localStorage.removeItem(GUEST); } catch { /* như trên */ }
}
function follow() {
  const id = currentUser()?.id;
  if (id === owner) return;
  owner = id;
  cache = null;
  clearTimeout(timer);
  timer = undefined;
  emit();
  if (id) timer = setTimeout(() => void sync(id), 0);
}
function watch() {
  if (watching) return;
  watching = true;
  onUser(follow);
  follow();
}
function subscribe(l: () => void) {
  listeners.add(l);
  watch();
  return () => void listeners.delete(l);
}

export function addSeconds(s: number) {
  watch();
  const { me } = read();
  // Đọc lại từ trình duyệt vì có thể đang mở nhiều thẻ
  const days = merge(read().days, load(keyOf(owner)).days);
  const day = String(today());
  days[day] = { ...days[day], [me]: Math.min(86400, (days[day]?.[me] ?? 0) + s) };
  cache = { me, days };
  store(keyOf(owner), cache);
  emit();
  const id = owner;
  if (id) timer ??= setTimeout(() => void sync(id), 45000);
}
/** Gửi ngay phần đang chờ, khi người học rời trang. */
export const flush = () => void (owner && timer && sync(owner));

export const useActivity = () => useSyncExternalStore(subscribe, () => read().days, () => EMPTY);
export const secondsOn = (days: Days, day: number) => Object.values(days[day] ?? {}).reduce((n, s) => n + s, 0);
