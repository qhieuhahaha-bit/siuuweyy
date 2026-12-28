"use client";
import { useSyncExternalStore } from "react";
import { currentUser, onUser } from "./auth";
import { supabase } from "./supabase/client";
import type { WordSet } from "./vocabulary-index";

export type Vocab = { en: string; ipa: string; vi: string; ex: string; exVi: string };
export type VocabRow = [en: string, ipa: string, vi: string, ex: string, exVi: string];
export const toVocab = ([en, ipa, vi, ex, exVi]: VocabRow): Vocab => ({ en, ipa, vi, ex, exVi });

/** Mỗi từ đã học: [mức nhớ, ngày cần ôn, lúc học gần nhất]. Nhớ đúng thì ngày ôn lùi xa dần. */
type Memory = Record<string, [box: number, due: number, at: number]>;
const gaps = [0, 1, 3, 7, 14, 30, 75, 150];
const EMPTY: Memory = {};
const GUEST = "ronalhieu:tu";
const keyOf = (id?: string) => (id ? `${GUEST}:${id}` : GUEST);
/** Số thứ tự của ngày theo giờ máy của người học. */
export const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

let owner: string | undefined;
let cache: Memory | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let watching = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function clean(v: unknown): Memory {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  return Object.fromEntries(Object.entries(v).filter(([, m]) => Array.isArray(m) && m.length === 3 && m.every(Number.isFinite)));
}
function load(key: string): Memory {
  try {
    return clean(JSON.parse(localStorage.getItem(key) ?? "{}"));
  } catch {
    return {};
  }
}
function store(key: string, m: Memory) {
  try {
    localStorage.setItem(key, JSON.stringify(m));
  } catch {
    // Trình duyệt chặn lưu trữ: chỉ nhớ trong phiên này.
  }
}
const read = () => (cache ??= load(keyOf(owner)));
/** Cùng một từ thì giữ lần học mới hơn. */
function merge(...all: Memory[]) {
  const out: Memory = {};
  for (const m of all) for (const [w, v] of Object.entries(m)) if (!out[w] || v[2] > out[w][2]) out[w] = v;
  return out;
}

async function sync(id: string) {
  const table = supabase()!.from("word_progress");
  const { data, error } = await table.select("words").maybeSingle();
  if (error || owner !== id) return;
  const guest = load(GUEST);
  cache = merge(clean(data?.words), read(), guest);
  store(keyOf(id), cache);
  emit();
  const sent = await supabase()!.from("word_progress").upsert({ words: cache }, { onConflict: "user_id" });
  if (!sent.error) try { localStorage.removeItem(GUEST); } catch { /* như trên */ }
}
function later(id: string, ms: number) {
  clearTimeout(timer);
  timer = setTimeout(() => void sync(id), ms);
}
function follow() {
  const id = currentUser()?.id;
  if (id === owner) return;
  owner = id;
  cache = null;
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

export function grade(en: string, right: boolean) {
  const box = right ? Math.min((read()[en]?.[0] ?? 0) + 1, gaps.length - 1) : 0;
  cache = { ...read(), [en]: [box, today() + gaps[box], Date.now()] };
  store(keyOf(owner), cache);
  emit();
  if (owner) later(owner, 2000);
}
/** Từ đã từng học, kể cả từ đang quên. Dùng khi chọn từ mới cho buổi học. */
export const remembered = () => read();
export const useMemory = () => useSyncExternalStore(subscribe, read, () => EMPTY);
export const isKnown = (m: Memory, en: string) => (m[en]?.[0] ?? 0) > 0;

export type FullSet = Pick<WordSet, "slug" | "title"> & { words: VocabRow[] };
let all: Promise<FullSet[]> | null = null;
/** Cả kho từ, chỉ tải khi ôn tập hoặc tìm từ. */
export function loadAll() {
  all ??= Promise.all(["sand", "shallow", "deep"].map(async (s) => {
    const r = await fetch(`/tu-vung/${s}.json`);
    if (!r.ok) throw new Error(String(r.status));
    return (await r.json()) as FullSet[];
  })).then((x) => x.flat());
  all.catch(() => (all = null));
  return all;
}
/** Chỗ bắt đầu và kết thúc của riêng từ đó trong bản thu "từ. câu ví dụ", tính bằng phần trăm giây. */
let marks: Promise<Record<string, [number, number]>> | null = null;
export function loadMarks() {
  marks ??= fetch("/tu-vung/moc.json").then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
  marks.catch(() => (marks = null));
  return marks;
}
export function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
