"use client";
import { useEffect } from "react";
import { getLang, useLang } from "@/lib/lang";
import { translator } from "@/lib/i18n/translate";

/** Phần giữ nguyên: nội dung bài học, tức câu tiếng Anh, nghĩa tiếng Việt và phiên âm. */
const keep = 'body [lang="en"], body [lang="vi"], .vi:not([data-dich]), .ipa, [data-goc], script, style, textarea, noscript';
const attrs = ["aria-label", "placeholder", "title", "alt"];
const suffix = / \| RonalHieu English$/;
type Memo = { src: string; out: string };

/** Dịch giao diện ngay trên trang. Bản gốc của từng đoạn chữ được nhớ lại, nên đổi về tiếng Việt là trả đúng như cũ. */
function start(dict: Record<string, string>) {
  const tr = translator(dict);
  const texts = new Map<Text, Memo>();
  const labels = new Map<Element, Record<string, Memo>>();
  const srcOf = (t: Text) => {
    const m = texts.get(t);
    return m && m.out === t.data ? m.src : t.data;
  };
  const put = (t: Text, src: string, out: string) => {
    if (src === out) texts.delete(t);
    else texts.set(t, { src, out });
    if (t.data !== out) t.data = out;
  };
  /** React tách “{n} bài” thành hai nút chữ liền nhau, nên phải ghép cả dãy rồi mới tra. */
  function run(list: Text[]) {
    const src = list.map(srcOf);
    const whole = src.join("");
    if (!whole.trim()) return;
    let out = tr(whole);
    if (out === null && list[0].parentElement?.tagName === "TITLE") {
      const head = suffix.test(whole) && tr(whole.replace(suffix, ""));
      if (head) out = `${head} | RonalHieu English`;
    }
    list.forEach((t, i) => put(t, src[i], out === null ? src[i] : i ? "" : out));
  }
  function runsIn(el: Element) {
    let list: Text[] = [];
    for (const n of el.childNodes) {
      if (n.nodeType === 3) list.push(n as Text);
      else if (n.nodeType === 1) {
        if (list.length) run(list);
        list = [];
      }
    }
    if (list.length) run(list);
  }
  function label(el: Element) {
    for (const a of attrs) {
      const now = el.getAttribute(a);
      if (!now) continue;
      const memo = labels.get(el)?.[a];
      const src = memo?.out === now ? memo.src : now;
      const out = tr(src) ?? src;
      if (out !== src) labels.set(el, { ...labels.get(el), [a]: { src, out } });
      if (out !== now) el.setAttribute(a, out);
    }
  }
  function visit(el: Element) {
    if (!el.isConnected || el.closest(keep)) return;
    const walk = document.createTreeWalker(el, 1, (n) => (n !== el && (n as Element).matches(keep) ? 2 : 1));
    for (let n: Node | null = el; n; n = walk.nextNode()) {
      runsIn(n as Element);
      label(n as Element);
    }
  }
  const watch = new MutationObserver((list) => {
    const deep = new Set<Element>();
    const flat = new Set<Element>();
    for (const m of list) {
      if (m.type === "attributes") flat.add(m.target as Element);
      else if (m.type === "characterData") m.target.parentElement && flat.add(m.target.parentElement);
      else {
        flat.add(m.target as Element);
        m.addedNodes.forEach((n) => n.nodeType === 1 && deep.add(n as Element));
      }
    }
    deep.forEach(visit);
    flat.forEach((el) => {
      if (!el.isConnected || el.closest(keep)) return;
      runsIn(el);
      label(el);
    });
    watch.takeRecords(); // bỏ qua những thay đổi do chính mình vừa viết
    if (texts.size + labels.size > 4000) {
      for (const t of texts.keys()) if (!t.isConnected) texts.delete(t);
      for (const e of labels.keys()) if (!e.isConnected) labels.delete(e);
    }
  });
  visit(document.head);
  visit(document.body);
  watch.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attrs });
  return () => {
    watch.disconnect();
    texts.forEach((m, t) => t.data === m.out && (t.data = m.src));
    labels.forEach((all, el) => Object.entries(all).forEach(([a, m]) => el.getAttribute(a) === m.out && el.setAttribute(a, m.src)));
  };
}

/** Vài phần của trang được React gắn vào muộn hơn. Phải đợi xong mới sửa chữ, nếu không React báo lệch và vẽ lại. */
async function hydrated() {
  const until = performance.now() + 2000;
  const ready = () => [...document.querySelectorAll("#noi-dung :is(h1, h2, h3, p, a, button, li, label)")].every((e) => Object.keys(e).some((k) => k.startsWith("__react")));
  while (!ready() && performance.now() < until) await new Promise((r) => setTimeout(r, 30));
}

export function Translate() {
  const lang = useLang();
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    if (lang === "vi") return root.removeAttribute("data-cho");
    let stop: (() => void) | undefined;
    let gone = false;
    import("@/lib/i18n/en.json").then(async (m) => {
      await hydrated();
      if (!gone) stop = start(m.default);
    }).catch(() => undefined).finally(() => {
      if (getLang() !== "vi") root.removeAttribute("data-cho");
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, [lang]);
  return null;
}
