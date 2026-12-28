"use client";
import { useSyncExternalStore } from "react";
import { castVoice, genders, roleFor, type Role } from "./voices";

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
export const isSpeaking = () => speakingId !== null;
export const useSpeechFailed = () => useSyncExternalStore(subscribe, () => failed, () => false);

const synth = () => (typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null);
/** Máy có giọng nam, giọng nữ hay không. null: chưa biết. Chuỗi để so sánh được giữa các lần vẽ. */
const voiceKinds = () => {
  const g = genders(synth()?.getVoices() ?? []);
  return !g.any ? null : g.f && g.m ? "both" : g.f ? "f" : g.m ? "m" : "unknown";
};
const subscribeVoices = (l: () => void) => {
  const s = synth();
  s?.getVoices(); // Chrome chỉ bắt đầu tải danh sách giọng sau lần hỏi đầu tiên
  s?.addEventListener?.("voiceschanged", l);
  return () => s?.removeEventListener?.("voiceschanged", l);
};
/** Có ít nhất hai giọng cùng giới thì mới đổi giọng được. */
export const useCanSwap = () => useSyncExternalStore(subscribeVoices, () => { const g = genders(synth()?.getVoices() ?? []); return g.f > 1 || g.m > 1; }, () => false);
export const useVoiceKinds = () => useSyncExternalStore(subscribeVoices, voiceKinds, () => null);

let current: SpeechSynthesisUtterance | null = null; // giữ tham chiếu, nếu không Chrome có thể bỏ mất sự kiện kết thúc
export function stopSpeaking() {
  run++;
  current = null;
  synth()?.cancel();
  set(null);
}

/** Danh sách giọng có thể đến trễ ở lần mở trang đầu tiên. */
const voicesReady = (s: SpeechSynthesis) =>
  new Promise<void>((done) => {
    const until = performance.now() + 600;
    const check = () => (s.getVoices().length || performance.now() > until ? done() : void setTimeout(check, 50));
    check();
  });

export type Spoken = { id: string; text: string; as?: Role };
/** Đọc lần lượt các câu. id cho biết câu nào đang được đọc. Không nêu vai thì chọn nam hoặc nữ theo câu đầu. */
export async function speak(items: Spoken[], rate = 0.95) {
  const s = synth();
  if (!s) return set(null, true);
  const me = ++run;
  const busy = s.speaking || s.pending;
  s.cancel();
  s.resume();
  set(items[0]?.id ?? null);
  if (!s.getVoices().length) await voicesReady(s);
  // Chrome và Edge đôi khi bỏ qua câu mới nếu đọc ngay sau khi vừa hủy câu cũ
  if (busy) await new Promise((r) => setTimeout(r, 60));
  const other = roleFor(items[0]?.text ?? "");
  const next = (i: number, offline = false) => {
    if (me !== run) return;
    if (i >= items.length) return set(null);
    const all = s.getVoices();
    const local = all.filter((v) => v.localService);
    const { voice, pitch } = castVoice(offline && local.length ? local : all, items[i].as ?? other);
    const u = (current = new SpeechSynthesisUtterance(items[i].text));
    if (voice) u.voice = voice;
    u.lang = voice?.lang.replace("_", "-") ?? "en-US";
    u.rate = rate;
    u.pitch = pitch;
    u.onend = () => u === current && next(i + 1);
    u.onerror = (e) => {
      if (me !== run || u !== current || e.error === "canceled" || e.error === "interrupted") return;
      // Giọng trên mạng bị lỗi thì thử lại bằng giọng cài sẵn trong máy
      if (!offline && voice && !voice.localService && local.length) next(i, true);
      else set(null, true);
    };
    set(items[i].id);
    ripple();
    s.speak(u);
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
