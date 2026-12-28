"use client";
import { useLayoutEffect, useRef } from "react";

/** Miếng nền trượt tới mục đang chọn. Đặt trong khung chứa có position khác static. */
export function Glider({ target, at }: { target: string; at: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const pill = ref.current!;
    const box = pill.parentElement!;
    const place = (jump: boolean) => {
      const el = box.querySelector(target);
      pill.style.opacity = el ? "1" : "0";
      if (!el) return;
      const a = el.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      if (jump || !("glide" in box.dataset)) pill.style.transition = "none";
      pill.style.width = `${a.width}px`;
      pill.style.height = `${a.height}px`;
      pill.style.transform = `translate(${a.left - b.left - box.clientLeft}px, ${a.top - b.top - box.clientTop}px)`;
      pill.getBoundingClientRect(); // chốt vị trí trước khi bật lại chuyển động
      pill.style.transition = "";
      box.dataset.glide = "";
    };
    place(false);
    // Lần báo đầu tiên của ResizeObserver không phải là đổi kích thước
    let first = true;
    const size = new ResizeObserver(() => (first ? (first = false) : place(true)));
    size.observe(box);
    return () => size.disconnect();
  }, [target, at]);
  return <span ref={ref} className="glider" aria-hidden="true" />;
}
