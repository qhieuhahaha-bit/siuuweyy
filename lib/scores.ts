"use client";
import { useSyncExternalStore } from "react";
import { currentUser, onUser } from "./auth";
import { supabase } from "./supabase/client";

/** Điểm cao nhất từng câu của mỗi bài, từ 0 đến 100. n là số câu của bài. Lưu trên trình duyệt, tách theo tài khoản; đã đăng nhập thì đồng bộ với bảng study_score. */
export type Score = { n: number; s: Record<number, number> };
type All = Record<string, Score>;

const GUEST = "ronalhieu:diem";
const keyOf = (id?: string) => (id ? `${GUEST}:${id}` : GUEST);
const EMPTY: All = {};
let owner: string | undefined;
let cache: All | undefined;
let watching = false;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function clean(v: unknown): All {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  return Object.fromEntries(Object.entries(v as All).filter(([, x]) => Number.isFinite(x?.n) && x.n > 0 && x.s && typeof x.s === "object"));
}
function load(key: string): All {
  try {
    return clean(JSON.parse(localStorage.getItem(key) ?? "{}"));
  } catch {
    return {};
  }
}
function store(key: string, v: All) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    // Trình duyệt chặn lưu trữ: điểm chỉ giữ trong phiên này.
  }
}
const read = () => (cache ??= load(keyOf(owner)));

/** Gộp điểm của hai nơi, mỗi câu lấy lần cao hơn. Bài đã đổi số câu thì giữ bản a. */
function merge(a: All, b: All): All {
  const out = { ...a };
  for (const [k, x] of Object.entries(b)) {
    if (out[k] && out[k].n !== x.n) continue;
    const s = { ...out[k]?.s };
    for (const [i, v] of Object.entries(x.s)) s[+i] = Math.max(s[+i] ?? 0, v);
    out[k] = { n: x.n, s };
  }
  return out;
}
async function sync(id: string) {
  const { data, error } = await supabase()!.from("study_score").select("scores").maybeSingle();
  if (error || owner !== id) return;
  const remote = clean(data?.scores);
  cache = merge(read(), remote);
  store(keyOf(id), cache);
  emit();
  // Còn câu nào ở máy này cao hơn trên tài khoản thì mới gửi
  const fresh = Object.entries(cache).some(([k, x]) => remote[k]?.n !== x.n || Object.entries(x.s).some(([i, v]) => v !== remote[k].s[+i]));
  if (fresh) await supabase()!.from("study_score").upsert({ scores: cache }, { onConflict: "user_id" });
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
  if (id) {
    // Điểm có từ lúc chưa đăng nhập thì chuyển vào tài khoản
    const guest = load(GUEST);
    if (Object.keys(guest).length) {
      cache = merge(read(), guest);
      store(keyOf(id), cache);
      localStorage.removeItem(GUEST);
    }
  }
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

/** Ghi điểm một câu, chỉ giữ lần cao nhất. */
export function setScore(key: string, n: number, i: number, value: number) {
  const v = Math.round(Math.max(0, Math.min(100, value)));
  const old = read()[key];
  if (old?.n === n && (old.s[i] ?? -1) >= v) return;
  cache = { ...read(), [key]: { n, s: old?.n === n ? { ...old.s, [i]: v } : { [i]: v } } };
  store(keyOf(owner), cache);
  emit();
  if (owner) later(owner, 2000);
}
export const useScores = () => useSyncExternalStore(subscribe, read, () => EMPTY);

/** Phần trăm của một bài: câu chưa làm tính 0, nên con số gồm cả độ chính xác lẫn mức hoàn thành. null: chưa làm câu nào. */
export function percent(x?: Score): number | null {
  if (!x) return null;
  const v = Object.values(x.s);
  return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / x.n) : null;
}
/** Phần trăm của thư mục: trung bình các bài, bài chưa làm tính 0. */
export function folderPercent(list: (number | null)[]): number | null {
  if (!list.some((v) => v !== null)) return null;
  return Math.round(list.reduce<number>((a, b) => a + (b ?? 0), 0) / list.length);
}
export const starsOf = (p: number | null) => (p === null ? 0 : p >= 90 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0);
export const stateOf = (p: number | null) => (p === null ? "none" : p >= 70 ? "good" : "low");
