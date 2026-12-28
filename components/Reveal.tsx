"use client";
import { useEffect } from "react";

// Mỗi loại phần tử hiện ra theo một cách, xem [data-show] trong globals.css
const targets = [".hero-text > *", ".dock > *", ".home-today .today-card", ".sample-water", ".sample-body > :is(h2, p)", ".sample .scene", ".sample .controls", ".sample .line", ".pick > :is(h2, a)", ".pick .topics li", ".roadmap > h2", ".roadmap .wave", ".roadmap .stage-head", ".roadmap .unit", ".closing .disc", ".phases > ol > li"].join();

/**
 * Trang chủ: mỗi phần hiện ra khi vào màn hình, kéo xuống hay kéo lên đều chạy lại.
 * Ra khỏi màn hình hẳn thì trở về trạng thái chờ. Không có JavaScript thì mọi thứ hiện sẵn.
 */
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const all = [...document.querySelectorAll<HTMLElement>(targets)];
    let last = scrollY;
    let up = false;
    const scrolled = () => {
      if (scrollY !== last) up = scrollY < last;
      last = scrollY;
    };
    window.addEventListener("scroll", scrolled, { passive: true });
    // Kéo nhanh thì một phần có thể báo vào rồi ra trong cùng một lượt: chỉ tin lần báo cuối
    const latest = (entries: IntersectionObserverEntry[]) => new Map(entries.map((e) => [e.target as HTMLElement, e.isIntersecting]));
    const enter = new IntersectionObserver(
      (entries) => {
        const come = [...latest(entries)].filter(([el, inside]) => inside && el.dataset.show === "wait").map(([el]) => el);
        // Kéo lên thì phần dưới tới trước, và hiện từ trên xuống
        if (up) come.reverse();
        come.forEach((el, n) => {
          el.style.setProperty("--n", String(Math.min(n, 6)));
          el.style.setProperty("--dir", up ? "-1" : "1");
          el.dataset.show = "in";
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    // Chừa 160px để hiệu ứng đang dịch chuyển phần tử không bị tính là đã ra khỏi màn hình
    const leave = new IntersectionObserver(
      (entries) => {
        for (const [el, near] of latest(entries)) {
          if (near) continue;
          // Hiệu ứng mở dần bằng clip-path làm phần tử bị báo nhầm là đã ra: đo lại vị trí thật
          const { top, bottom } = el.getBoundingClientRect();
          if (bottom < -100 || top > innerHeight + 100) el.dataset.show = "wait";
        }
      },
      { rootMargin: "160px" },
    );
    for (const el of all) {
      if (el.getBoundingClientRect().top > innerHeight * 0.92) el.dataset.show = "wait";
      enter.observe(el);
      leave.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", scrolled);
      enter.disconnect();
      leave.disconnect();
      for (const el of all) el.removeAttribute("data-show");
    };
  }, []);
  return null;
}
