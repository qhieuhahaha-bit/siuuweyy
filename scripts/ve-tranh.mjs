// Vẽ tranh cho hội thoại: npm run tranh
// Mỗi bài có một cảnh (tranh/<bài>.svg) và một đồ vật (tranh/vat/<bài>.svg), mỗi người nói có một chân dung (tranh/nguoi/<tên>.svg).
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { scenes, people } from "./tranh/canh.mjs";
import { places } from "./tranh/noi-chon.mjs";
import { props } from "./tranh/do-vat.mjs";
import { person } from "./tranh/nguoi.mjs";
import { hero } from "./tranh/bien.mjs";
import { floats, practiceArt, seabed, sprites } from "./tranh/luyen-tap.mjs";
import { C, g, slug } from "./tranh/net.mjs";

const out = "public/tranh";
rmSync(out, { recursive: true, force: true });
for (const d of ["", "/vat", "/nguoi", "/luyen"]) mkdirSync(out + d, { recursive: true });
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`.replace(/(\d+\.\d)\d+/g, "$1").replace(/\s*\n\s*/g, "");

for (const [name, look] of Object.entries(people)) {
  const bg = look.bg ?? (look.f ? "#ecdad2" : "#c9eef8");
  writeFileSync(`${out}/nguoi/${slug(name)}.svg`, svg(160, 160, `<rect width="160" height="160" fill="${bg}"/>${g(80, 158, 0.61, person(look, { pose: "none" }))}`));
}
writeFileSync(`${out}/bien.svg`, hero);
for (const [name, art] of Object.entries({ ...practiceArt, "day-bien": seabed, ...sprites, ...Object.fromEntries(Object.entries(floats).map(([k, v]) => [`${k}-noi`, v])) })) writeFileSync(`${out}/luyen/${name}.svg`, art.replace(/(\d+\.\d)\d+/g, "$1").replace(/\n/g, ""));
const index = {};
for (const [id, s] of Object.entries(scenes)) {
  const cast = s.who.map((n) => people[n] ?? (() => { throw new Error(`${id}: chưa có ${n}`); })());
  const item = props[s.prop] ?? (() => { throw new Error(`${id}: chưa có đồ vật ${s.prop}`); })();
  let body;
  if (s.split) {
    // Gọi điện: hai nơi, ngăn bằng một mép sóng
    const [l, r] = s.split.map((p) => places[p]);
    const wave = "M600 -10C560 90 650 170 600 260S640 430 590 520 620 640 600 690";
    body = `<clipPath id="b"><path d="${wave}H1210V-10Z"/></clipPath>${g(-300, 0, 1, l.back)}${g(300, 520, 1.42, person(cast[0], { pose: s.pose?.[0] ?? "phone" }))}${g(-300, 0, 1, l.front ?? "")}
<g clip-path="url(#b)">${g(300, 0, 1, r.back)}${g(905, 520, 1.42, person(cast[1], { pose: s.pose?.[1] ?? "phone", flip: true }))}${g(300, 0, 1, r.front ?? "")}</g>
<path d="${wave}" fill="none" stroke="${C.paper}" stroke-width="16"/>`;
  } else {
    const p = places[s.place];
    const at = cast.length === 3 ? [250, 600, 950] : [355, 845];
    const size = cast.length === 3 ? 1.22 : 1.36;
    body = p.back + cast.map((c, i) => g(at[i], p.y ?? 505, size, person(c, { pose: s.pose?.[i] ?? "rest", flip: i > 0 && i === cast.length - 1 }))).join("") + (p.front ?? "") + (s.on === false ? "" : g(s.at?.[0] ?? 600, s.at?.[1] ?? p.item ?? 520, s.at?.[2] ?? 0.62, item.draw));
  }
  writeFileSync(`${out}/${id}.svg`, svg(1200, 675, body));
  const [bg, blob] = [["#c9eef8", "#9fdcec"], ["#ecdad2", "#dcbfb1"], ["#e6f0ee", "#c4ddd8"]][Object.keys(index).length % 3];
  writeFileSync(`${out}/vat/${id}.svg`, svg(640, 360, `<rect width="640" height="360" fill="${bg}"/><path d="M0 262C110 214 210 226 320 252S540 290 640 236V360H0Z" fill="${blob}"/>${g(320, 180, 1.18, item.draw)}`));
  index[id] = { alt: s.alt, en: item.en, vi: item.vi };
}
writeFileSync("lib/pictures-index.ts", `// Tệp tự sinh bởi npm run tranh. Đừng sửa tay.\nexport const pictures: Record<string, { alt: string; en: string; vi: string }> = ${JSON.stringify(index, null, 1)};\nexport const portraits: Record<string, "f" | "m"> = ${JSON.stringify(Object.fromEntries(Object.entries(people).map(([n, look]) => [slug(n), look.f ? "f" : "m"])))};\n`);
console.log(Object.keys(index).length, "cảnh,", Object.keys(people).length, "chân dung");
