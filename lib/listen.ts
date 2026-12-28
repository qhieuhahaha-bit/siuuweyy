"use client";
import { useSyncExternalStore } from "react";
import { stopSpeaking } from "./speech";

export type Recognition = {
  lang: string; interimResults: boolean; maxAlternatives: number;
  start(): void; stop(): void; abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type RecognitionClass = new () => Recognition;
const getRecognition = () => {
  const w = window as unknown as { SpeechRecognition?: RecognitionClass; webkitSpeechRecognition?: RecognitionClass };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
export const useCanListen = () => useSyncExternalStore(() => () => {}, () => Boolean(getRecognition()), () => true);

export const micErrors: Record<string, string> = {
  "not-allowed": "Micro đang bị chặn. Bấm biểu tượng ổ khóa trên thanh địa chỉ, cho phép micro rồi thử lại.",
  "audio-capture": "Không tìm thấy micro. Hãy cắm hoặc bật micro rồi thử lại.",
  "no-speech": "Chưa nghe thấy gì. Hãy nói to hơn và gần micro hơn.",
  network: "Nhận giọng nói cần kết nối mạng. Kiểm tra mạng rồi thử lại.",
};

/** Nghe một câu tiếng Anh. live: báo cả phần chữ đang nghe dở. Trả về null nếu không bật được micro. */
export function listen(on: { live?: boolean; text(t: string): void; error(message: string): void; end(): void }): Recognition | null {
  const R = getRecognition();
  if (!R) return null;
  stopSpeaking();
  const r = new R();
  r.lang = "en-US";
  r.interimResults = Boolean(on.live);
  r.maxAlternatives = 1;
  r.onresult = (e) => on.text(Array.from(e.results, (x) => x[0].transcript.trim()).join(" "));
  r.onerror = (e) => e.error !== "aborted" && on.error(micErrors[e.error] ?? "Chưa nhận được giọng nói. Hãy thử lại.");
  r.onend = on.end;
  try {
    r.start();
    return r;
  } catch {
    on.error("Chưa bật được micro. Hãy thử lại.");
    return null;
  }
}
