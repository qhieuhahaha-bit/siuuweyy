"use client";
import { useSyncExternalStore } from "react";

// Tiến độ tạm lưu trên trình duyệt. Khi có Supabase, thay phần đọc/ghi ở đây.
const KEY = "ronalhieu:done";
const EMPTY: string[] = [];
let cache: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(v) ? v : [];
  } catch {
    cache = [];
  }
  return cache;
}

export function markDone(slug: string) {
  if (read().includes(slug)) return;
  cache = [...read(), slug];
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Trình duyệt chặn lưu trữ: tiến độ chỉ giữ trong phiên này.
  }
  listeners.forEach((l) => l());
}

export const useDone = () =>
  useSyncExternalStore((l) => (listeners.add(l), () => void listeners.delete(l)), read, () => EMPTY);
