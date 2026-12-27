"use client";
import { useSyncExternalStore } from "react";

/** Mặt nước trên trang lắng nghe sự kiện này để gợn sóng khi có tiếng nói. */
export const ripple = () => window.dispatchEvent(new Event("water:ripple"));

let speakingId: string | null = null;
let failed = false;
let run = 0;
const listeners = new Set<() => void>();
const set = (id: string | null, error = false) => {
  speakingId = id;
  failed = error;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export const useSpeakingId = () => useSyncExternalStore(subscribe, () => speakingId, () => null);
export const useSpeechFailed = () => useSyncExternalStore(subscribe, () => failed, () => false);

function englishVoice() {
  const voices = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  return voices.find((v) => /en[-_]US/i.test(v.lang) && v.localService) ?? voices.find((v) => /en[-_]US/i.test(v.lang)) ?? voices[0];
}

export function stopSpeaking() {
  run++;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  set(null);
}

/** Đọc lần lượt các câu. id cho biết câu nào đang được đọc. */
export function speak(items: { id: string; text: string }[], rate = 0.95) {
  if (!("speechSynthesis" in window)) return set(null, true);
  speechSynthesis.cancel();
  const me = ++run;
  const next = (i: number) => {
    if (me !== run) return;
    if (i >= items.length) return set(null);
    const u = new SpeechSynthesisUtterance(items[i].text);
    u.lang = "en-US";
    const voice = englishVoice();
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onend = () => next(i + 1);
    u.onerror = (e) => {
      if (me === run && e.error !== "canceled" && e.error !== "interrupted") set(null, true);
    };
    set(items[i].id);
    ripple();
    speechSynthesis.speak(u);
  };
  next(0);
}

const contractions: [RegExp, string][] = [
  [/\bi'm\b/g, "i am"],
  [/\b(what|how|it|that|where|who)'s\b/g, "$1 is"],
  [/\blet's\b/g, "let us"],
  [/'ll\b/g, " will"],
  [/'re\b/g, " are"],
];
export function toWords(s: string) {
  let t = s.toLowerCase().replace(/[’‘]/g, "'");
  for (const [re, to] of contractions) t = t.replace(re, to);
  return t.replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
}

/** So câu mẫu với câu trình duyệt nghe được, giữ đúng thứ tự từ (dãy con chung dài nhất). */
export function compare(target: string, heard: string) {
  const a = toWords(target);
  const b = toWords(heard);
  const t = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const words = a.map((w) => ({ w, ok: false }));
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) {
      words[i++].ok = true;
      j++;
    } else if (t[i + 1][j] >= t[i][j + 1]) i++;
    else j++;
  }
  return words;
}
