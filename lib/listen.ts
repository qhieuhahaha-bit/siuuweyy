"use client";
import { useSyncExternalStore } from "react";
import { stopSpeaking } from "./speech";

type Recognition = {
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
  "service-not-allowed": "Trình duyệt chưa cho nhận giọng nói. Trên iPhone, hãy mở web bằng Safari, rồi vào Cài đặt > Cài đặt chung > Bàn phím và bật Đọc chính tả.",
  network: "Nhận giọng nói cần kết nối mạng. Kiểm tra mạng rồi thử lại.",
};

/** stop: nói xong, vẫn nhận nốt chữ. abort: bỏ luôn. */
export type Listening = { stop(): void; abort(): void };
let active: Listening | null = null;

/**
 * Nghe một câu tiếng Anh. live: báo cả phần chữ đang nghe dở. Trả về null nếu không bật được micro.
 * iPhone đôi khi báo lỗi hoặc nhận lệnh dừng mà không bao giờ báo đã kết thúc, nên end luôn do hàm này tự gọi, đúng một lần.
 */
export function listen(on: { live?: boolean; text(t: string): void; error(message: string): void; end(): void }): Listening | null {
  const R = getRecognition();
  if (!R) return null;
  active?.abort();
  stopSpeaking();
  const r = new R();
  let ended = false;
  let closed = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const end = () => {
    if (ended) return;
    ended = true;
    on.end();
  };
  const close = () => {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    r.onresult = r.onerror = r.onend = null;
    if (active === me) active = null;
    try {
      r.abort();
    } catch {
      // Trình duyệt đã tự dừng trước đó
    }
    end();
  };
  const closeIn = (ms: number) => {
    clearTimeout(timer);
    timer = setTimeout(close, ms);
  };
  const me: Listening = {
    abort: close,
    stop: () => {
      if (closed) return;
      if (on.live) end(); // nút đổi lại ngay, phần chữ đến muộn vẫn được nhận thêm một lúc
      closeIn(on.live ? 1500 : 2800);
      try {
        r.stop();
      } catch {
        close();
      }
    },
  };
  r.lang = "en-US";
  r.interimResults = Boolean(on.live);
  r.maxAlternatives = 1;
  r.onresult = (e) => {
    on.text(Array.from(e.results, (x) => x[0].transcript.trim()).join(" "));
    if (on.live && !ended) closeIn(4000); // im lặng 4 giây thì coi như nói xong
  };
  r.onerror = (e) => {
    if (e.error !== "aborted" && !ended) on.error(micErrors[e.error] ?? `Chưa nhận được giọng nói. Hãy thử lại. (${e.error})`);
    close();
  };
  r.onend = close;
  try {
    r.start();
  } catch {
    closed = true;
    on.error("Chưa bật được micro. Hãy thử lại.");
    return null;
  }
  active = me;
  timer = setTimeout(() => {
    if (on.live) on.error(micErrors["no-speech"]);
    close();
  }, on.live ? 12000 : 40000);
  return me;
}
