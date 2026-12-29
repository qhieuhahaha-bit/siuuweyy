"use client";
import { useSyncExternalStore } from "react";

/** Ngôn ngữ của giao diện, nhớ trên từng trình duyệt. Mã được đọc sớm trong layout.tsx để trang không chớp tiếng Việt. */
export type Lang = "vi" | "en";
export const langKey = "ronalhieu:ngon-ngu";
export const langNames: Record<Lang, string> = { vi: "Tiếng Việt", en: "English" };

let cache: Lang | undefined;
const listeners = new Set<() => void>();
export function getLang(): Lang {
  if (!cache) {
    try {
      cache = localStorage.getItem(langKey) === "en" ? "en" : "vi";
    } catch {
      cache = "vi";
    }
  }
  return cache;
}
const set = (l: Lang) => {
  cache = l;
  listeners.forEach((f) => f());
};
export function setLang(l: Lang) {
  try {
    localStorage.setItem(langKey, l);
  } catch {
    // Trình duyệt chặn lưu trữ: chỉ đổi trong phiên này.
  }
  set(l);
}
// Đổi ở thẻ này thì các thẻ khác đổi theo
const onStorage = (e: StorageEvent) => e.key === langKey && set(e.newValue === "en" ? "en" : "vi");
function subscribe(f: () => void) {
  if (!listeners.size) addEventListener("storage", onStorage);
  listeners.add(f);
  return () => {
    listeners.delete(f);
    if (!listeners.size) removeEventListener("storage", onStorage);
  };
}
export const useLang = () => useSyncExternalStore(subscribe, getLang, () => "vi" as Lang);
