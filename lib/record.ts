"use client";
import { RATE } from "./intonation";

let ctx: AudioContext | null = null;
export const audio = () => (ctx ??= new AudioContext());

/** Đổi bản ghi hoặc tệp âm thanh thành mẫu mono 12 kHz. */
export async function samples(data: ArrayBuffer): Promise<Float32Array> {
  const b = await audio().decodeAudioData(data);
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(b.duration * RATE)), RATE);
  const s = off.createBufferSource();
  s.buffer = b;
  s.connect(off.destination);
  s.start();
  return (await off.startRendering()).getChannelData(0);
}
/** WAV 16 bit để gửi cho AI nghe. */
export function toWav(x: Float32Array) {
  const v = new DataView(new ArrayBuffer(44 + x.length * 2));
  const text = (at: number, s: string) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF"); v.setUint32(4, 36 + x.length * 2, true); text(8, "WAVEfmt "); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); text(36, "data"); v.setUint32(40, x.length * 2, true);
  x.forEach((n, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, n)) * 32767, true));
  const bytes = new Uint8Array(v.buffer);
  let s = "";
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s);
}

export type Taking = { stop(): void; cancel(): void; done: Promise<Blob | null> };
/** Ghi một câu. Tự dừng khi người học đã nói rồi im khoảng một giây, hoặc hết giờ. */
export async function take(maxSeconds: number): Promise<Taking> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const c = audio();
  if (c.state === "suspended") await c.resume().catch(() => {});
  const source = c.createMediaStreamSource(stream);
  const meter = c.createAnalyser();
  meter.fftSize = 1024;
  source.connect(meter);
  const r = new MediaRecorder(stream);
  const parts: Blob[] = [];
  let keep = true;
  const buf = new Float32Array(meter.fftSize);
  const began = performance.now();
  let floor = 0.004, spoke = 0, last = 0;
  const watch = setInterval(() => {
    meter.getFloatTimeDomainData(buf);
    const e = Math.sqrt(buf.reduce((n, v) => n + v * v, 0) / buf.length);
    const t = performance.now() - began;
    if (t < 250) floor = Math.max(0.004, Math.min(e, 0.02));
    else if (e > floor * 3) { spoke += 50; last = t; }
    if ((spoke >= 300 && t - last > 1100) || t > maxSeconds * 1000) stop();
  }, 50);
  const stop = () => {
    clearInterval(watch);
    if (r.state === "recording") r.stop();
  };
  const done = new Promise<Blob | null>((ok) => {
    r.ondataavailable = (e) => void (e.data.size && parts.push(e.data));
    r.onstop = () => {
      clearInterval(watch);
      source.disconnect();
      stream.getTracks().forEach((t) => t.stop());
      ok(keep && parts.length ? new Blob(parts, { type: r.mimeType }) : null);
    };
  });
  r.start();
  return { stop, cancel: () => { keep = false; stop(); }, done };
}
