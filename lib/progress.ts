"use client";
import { useSyncExternalStore } from "react";
import { currentUser, onUser } from "./auth";
import { supabase } from "./supabase/client";

// Khách: lưu trên trình duyệt. Đã đăng nhập: lưu trên Supabase, trình duyệt giữ bản sao
// riêng cho từng tài khoản để không mất bài khi mạng lỗi.
const GUEST = "ronalhieu:done";
const keyOf = (id?: string) => (id ? `${GUEST}:${id}` : GUEST);
const EMPTY: string[] = [];

let owner: string | undefined;
let cache: string[] | null = null;
let watching = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function load(key: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(v) ? v.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}
function store(key: string, list: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Trình duyệt chặn lưu trữ: tiến độ chỉ giữ trong phiên này.
  }
}
const read = () => (cache ??= load(keyOf(owner)));

async function upload(slugs: string[]) {
  const { error } = await supabase()!
    .from("lesson_progress")
    .upsert(slugs.map((lesson_slug) => ({ lesson_slug })), { onConflict: "user_id,lesson_slug", ignoreDuplicates: true });
  return !error;
}

/** Gộp tiến độ trên máy chủ, bản sao của tài khoản, và những bài đã học khi chưa đăng nhập. */
async function sync(id: string) {
  const { data, error } = await supabase()!.from("lesson_progress").select("lesson_slug");
  if (error || owner !== id) return;
  const remote = data.map((r) => r.lesson_slug as string);
  const guest = load(GUEST);
  cache = [...new Set([...remote, ...read(), ...guest])];
  store(keyOf(id), cache);
  emit();
  const missing = cache.filter((s) => !remote.includes(s));
  if ((!missing.length || (await upload(missing))) && guest.length) localStorage.removeItem(GUEST);
}

function follow() {
  const id = currentUser()?.id;
  if (id === owner) return;
  owner = id;
  cache = null;
  emit();
  // Tách khỏi lượt gọi của onAuthStateChange, vì gọi Supabase ngay trong đó sẽ bị khóa chờ.
  if (id) setTimeout(() => void sync(id), 0);
}

/** Gọi ở phần đầu trang, để trang nào cũng biết tiến độ thuộc về tài khoản nào. */
export function watchProgress() {
  if (watching) return;
  watching = true;
  onUser(follow);
  follow();
}

function subscribe(l: () => void) {
  listeners.add(l);
  watchProgress();
  return () => void listeners.delete(l);
}

export function markDone(slug: string) {
  if (read().includes(slug)) return;
  cache = [...read(), slug];
  store(keyOf(owner), cache);
  emit();
  if (owner) void upload([slug]); // Nếu lỗi, lần mở sau sync() sẽ gửi lại
}

export const useDone = () => useSyncExternalStore(subscribe, read, () => EMPTY);
