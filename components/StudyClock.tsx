"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { addSeconds, flush } from "@/lib/activity";
import { isSpeaking } from "@/lib/speech";

const STEP = 15;
const events = ["pointerdown", "pointermove", "keydown", "scroll"] as const;

/** Đếm thời gian học ở các trang bài học. Rời thẻ, hoặc một phút không làm gì mà máy cũng không đọc, thì không đếm. */
export function StudyClock() {
  const studying = /^\/(bai-hoc|tu-vung|on-tap|luyen-noi|phat-am|shadowing|nghe-chep|ngu-phap|giao-tiep-ai)(\/|$)/.test(usePathname());
  useEffect(() => {
    if (!studying) return;
    let last = Date.now();
    const touch = () => void (last = Date.now());
    const timer = setInterval(() => {
      if (document.visibilityState === "visible" && (Date.now() - last < 60000 || isSpeaking())) addSeconds(STEP);
    }, STEP * 1000);
    const leave = () => document.visibilityState === "hidden" && flush();
    for (const e of events) window.addEventListener(e, touch, { passive: true });
    document.addEventListener("visibilitychange", leave);
    return () => {
      clearInterval(timer);
      for (const e of events) window.removeEventListener(e, touch);
      document.removeEventListener("visibilitychange", leave);
    };
  }, [studying]);
  return null;
}
