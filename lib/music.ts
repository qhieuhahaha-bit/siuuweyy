"use client";
import { useSyncExternalStore } from "react";

/** Nhạc nền của lời chào: Canon in D (Pachelbel, hết bản quyền), hòa âm và thu riêng cho website bằng bộ tiếng Fluid R3. */
export const song = "/nhac/canon-in-d.mp3";
const LOW = 0.13; // khi đang có người nói
const HIGH = 0.6;

let on = false;
const listeners = new Set<() => void>();
const set = (v: boolean) => {
  on = v;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export const useMusicOn = () => useSyncExternalStore(subscribe, () => on, () => false);

let now: { audio: HTMLAudioElement; ctx: AudioContext; gain: GainNode } | null = null;
const glide = (to: number, seconds: number) => {
  if (!now) return;
  const { ctx, gain } = now;
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(to, ctx.currentTime, seconds / 3);
};

/** Đang nói thì nhạc bé, nói xong thì nhạc to dần lên. */
export const duck = (speaking: boolean) => glide(speaking ? LOW : HIGH, speaking ? 0.6 : 2.5);

export function stopMusic() {
  if (!now) return;
  glide(0, 0.9);
  const { audio, ctx } = now;
  now = null;
  set(false);
  audio.onended = audio.onerror = null;
  setTimeout(() => {
    audio.pause();
    void ctx.close().catch(() => {});
  }, 1200);
}

/** Gọi trong lúc người dùng bấm nút, vì trình duyệt chặn âm thanh tự phát. Âm lượng đi qua GainNode vì iPhone không cho chỉnh thẳng trên thẻ audio. */
export function startMusic() {
  stopMusic();
  if (typeof AudioContext === "undefined") return;
  const audio = new Audio(song);
  const ctx = new AudioContext();
  const gain = ctx.createGain();
  gain.gain.value = 0;
  ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination);
  const mine = (now = { audio, ctx, gain });
  const end = () => now === mine && stopMusic();
  audio.onended = audio.onerror = end; // hết bài, hoặc không tải được nhạc thì lời chào vẫn đọc
  void ctx.resume().catch(() => {});
  audio.play().catch(end);
  duck(true);
  set(true);
}
