"use client";
import { useEffect } from "react";

// Mỗi loại phần tử hiện ra theo một cách, xem [data-show] trong globals.css
const targets = [".home-today .today-card", ".sample-water", ".sample-body > :is(h2, p)", ".sample .scene", ".sample .controls", ".sample .line", ".pick > :is(h2, a)", ".pick .topics li", ".roadmap > h2", ".roadmap .wave", ".roadmap .stage-head", ".roadmap .unit", ".closing .disc"].join();

/** Trang chủ: phần nằm dưới màn hình hiện dần khi người xem lướt tới. Không có JavaScript thì mọi thứ hiện sẵn. */
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const below = [...document.querySelectorAll<HTMLElement>(targets)].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.92);
    const watch = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting) continue;
          watch.unobserve(target);
          const el = target as HTMLElement;
          // Đã lướt qua rồi thì hiện luôn; các phần tới cùng lúc thì hiện lần lượt
          if (boundingClientRect.bottom < 0) el.removeAttribute("data-show");
          else {
            el.style.setProperty("--n", String(Math.min(n++, 6)));
            el.dataset.show = "in";
          }
        }
      },
      // Mở rộng lên trên để không bỏ sót phần bị nhảy qua (phím End, liên kết, quay lại trang)
      { rootMargin: "100000px 0px -8% 0px" },
    );
    for (const el of below) {
      el.dataset.show = "wait";
      watch.observe(el);
    }
    return () => {
      watch.disconnect();
      for (const el of below) el.removeAttribute("data-show");
    };
  }, []);
  return null;
}
