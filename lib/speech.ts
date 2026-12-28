"use client";
import { useSyncExternalStore } from "react";
import { audio } from "./audio";
import { castVoice, clipName, genders, phrases, roleFor, softRole, studioVoice, type Role } from "./voices";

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

let device = false; // đã phải dùng giọng của máy vì câu nào đó chưa có bản thu
export const useDeviceVoice = () => useSyncExternalStore(subscribe, () => device, () => false);

let player: HTMLAudioElement | null = null; // dùng một thẻ cho mọi câu, vì iPhone chỉ cho phát tiếp trên thẻ đã được người dùng bấm
let wait: ReturnType<typeof setTimeout> | undefined;
let file = ""; // tệp đang nằm trong thẻ
let tick: ReturnType<typeof setInterval> | undefined;
let piece: AudioBufferSourceNode | null = null; // một chữ đang phát
let current: SpeechSynthesisUtterance | null = null; // giữ tham chiếu, nếu không Chrome có thể bỏ mất sự kiện kết thúc
function quiet() {
  current = null;
  clearTimeout(wait);
  clearInterval(tick);
  if (piece) {
    piece.onended = null;
    piece.stop();
    piece = null;
  }
  if (player) {
    player.onended = player.onerror = player.onplaying = null;
    player.pause();
  }
}
export function stopSpeaking() {
  run++;
  quiet();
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

export const clipUrl = (text: string, role: Role) => `/giong/${clipName(text, studioVoice(role))}.mp3`;
/** live: câu mới sinh ra, chắc chắn chưa có bản thu. at: chỉ phát từ giây này đến giây kia của tệp src. */
export type Spoken = { id: string; text: string; as?: Role; live?: boolean; src?: string; at?: [number, number] };
/** Hai đoạn nằm liền nhau trong cùng một tệp thì phát tiếp luôn, giữ nguyên nhịp nghỉ của người đọc. */
const flows = (a?: Spoken, b?: Spoken) => Boolean(a?.at && b?.at && a.src === b.src && b.at[0] >= a.at[1] - 0.05 && b.at[0] - a.at[1] < 2.5);
/**
 * Đọc lần lượt các câu. id cho biết câu nào đang được đọc. Không nêu vai thì chọn nam hoặc nữ theo câu đầu.
 * Ưu tiên bản thu có ngữ điệu trong /giong; câu chưa có bản thu thì dùng giọng của máy.
 */
export function speak(items: Spoken[], rate = 0.95, done?: () => void) {
  const me = ++run;
  const s = synth();
  const busy = Boolean(s?.speaking || s?.pending);
  quiet();
  s?.cancel();
  const other = roleFor(items[0]?.text ?? "");
  const clip = (i: number) => items[i].src ?? clipUrl(items[i].text, items[i].as ?? other);

  const next = (i: number) => {
    if (me !== run) return;
    if (i >= items.length) {
      set(null);
      return done?.();
    }
    set(items[i].id);
    if (items[i].live) return void machine(i, 0);
    const p = (player ??= new Audio());
    const { at } = items[i];
    const ended = () => {
      if (me !== run) return;
      clearInterval(tick);
      if (at && flows(items[i], items[i + 1])) return next(i + 1);
      if (at) p.pause();
      wait = setTimeout(() => next(i + 1), 260); // nghỉ một nhịp giữa hai câu
    };
    const watch = () => {
      clearInterval(tick);
      if (at) tick = setInterval(() => p.currentTime >= at[1] && ended(), 20);
    };
    p.onended = ended;
    if (flows(items[i - 1], items[i]) && !p.paused) return watch();
    const instead = () => {
      if (me !== run) return;
      quiet();
      if (!device) {
        device = true;
        listeners.forEach((l) => l());
      }
      void machine(i, 0);
    };
    p.onplaying = () => {
      clearTimeout(wait);
      watch();
      ripple();
    };
    p.onerror = instead;
    wait = setTimeout(instead, at ? 15000 : 6000); // mạng quá chậm
    if (at && file === clip(i) && p.readyState > 0) p.currentTime = at[0];
    else p.src = at ? `${clip(i)}#t=${at[0]}` : clip(i);
    file = clip(i);
    p.playbackRate = p.defaultPlaybackRate = rate < 0.8 ? 0.74 : 1;
    p.play().catch((e: DOMException) => {
      if (me === run && e.name === "NotAllowedError") {
        quiet();
        set(null, true);
      }
    });
    if (items[i + 1] && !items[i + 1].live && !items[i + 1].at) fetch(clip(i + 1)).catch(() => {}); // tải trước câu sau
  };

  const machine = async (i: number, part: number, offline = false): Promise<void> => {
    if (!s) return set(null, true);
    s.resume();
    if (!s.getVoices().length) await voicesReady(s);
    // Chrome và Edge đôi khi bỏ qua câu mới nếu đọc ngay sau khi vừa hủy câu cũ
    if (busy && !i && !part) await new Promise((r) => setTimeout(r, 60));
    if (me !== run) return;
    const all = s.getVoices();
    const local = all.filter((v) => v.localService);
    const { voice, pitch } = castVoice(offline && local.length ? local : all, items[i].as ?? other);
    const list = phrases(items[i].text);
    const u = (current = new SpeechSynthesisUtterance(list[part].t));
    if (voice) u.voice = voice;
    u.lang = voice?.lang.replace("_", "-") ?? "en-US";
    u.rate = rate * list[part].rate;
    u.pitch = pitch * list[part].pitch;
    u.onend = () => u === current && (part + 1 < list.length ? void machine(i, part + 1, offline) : next(i + 1));
    u.onerror = (e) => {
      if (me !== run || u !== current || e.error === "canceled" || e.error === "interrupted") return;
      // Giọng trên mạng bị lỗi thì thử lại bằng giọng cài sẵn trong máy
      if (!offline && voice && !voice.localService && local.length) void machine(i, part, true);
      else set(null, true);
    };
    ripple();
    s.speak(u);
  };
  next(0);
}

let sound: { src: string; x: Promise<AudioBuffer> } | null = null; // giữ tệp vừa giải mã, vì các chữ trong một câu nằm cùng tệp
/** Câu để thu riêng cho một chữ không tìm được mốc trong bản thu gốc. */
export const loneWord = (w: string) => `${w}.`;
/** Phát đúng một chữ cắt từ bản thu gốc. Không có mốc thì phát bản thu riêng của chữ đó; không tải được thì đọc bằng giọng của máy. */
export async function playWord(id: string, word: string, src: string, from: number, to: number) {
  stopSpeaking();
  const me = run;
  const machine = () => me === run && speak([{ id, text: word, live: true }]);
  if (from < 0 || to <= from) return speak([{ id, text: loneWord(word), as: softRole }]);
  const ctx = audio();
  void ctx.resume(); // phải gọi ngay trong lúc bấm, nếu không iPhone chặn tiếng
  set(id);
  try {
    if (sound?.src !== src) sound = { src, x: fetch(src).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status))))).then((d) => new OfflineAudioContext(1, 1, 24000).decodeAudioData(d)) };
    const buffer = await sound.x;
    if (me !== run) return;
    const start = Math.max(0, from - 0.02), long = Math.min(buffer.duration, to + 0.04) - start;
    const node = ctx.createBufferSource(), gain = ctx.createGain(), at = ctx.currentTime + 0.02;
    node.buffer = buffer;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(1, at + 0.015);
    gain.gain.setValueAtTime(1, at + long - 0.03);
    gain.gain.linearRampToValueAtTime(0, at + long);
    node.connect(gain).connect(ctx.destination);
    node.onended = () => {
      piece = null;
      if (me === run) set(null);
    };
    piece = node;
    node.start(at, start, long);
    ripple();
  } catch {
    sound = null;
    machine();
  }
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

/** Gộp kết quả của compare về đúng các chữ viết trong câu: "That's" gồm hai từ "that" và "is". */
export function perWord(target: string, words: { ok: boolean }[]) {
  let k = 0;
  return target.split(/\s+/).filter(Boolean).map((w) => {
    const n = toWords(w).length;
    const part = words.slice(k, (k += n));
    return { w, counts: n > 0, ok: part.every((x) => x.ok) };
  });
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
