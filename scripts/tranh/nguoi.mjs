import { C, c, e, l, p, r } from "./net.mjs";
// Gốc tọa độ ở giữa ngực dưới; đầu nằm quanh (0, -152). Nhìn hơi nghiêng về bên phải.
const shade = (hex, k) => "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, "0")).join("");

const hairBack = {
  long: (h) => p("M-58 -160C-62 -230 62 -236 60 -156C60 -110 74 -70 62 -34C30 -20 -36 -20 -66 -36C-76 -76 -58 -116 -58 -160Z", h),
  bob: (h) => p("M-58 -156C-66 -232 66 -234 60 -152C62 -124 64 -108 56 -94H-58C-66 -112 -58 -130 -58 -156Z", h),
  pony: (h) => p("M-34 -196C-92 -206 -100 -140 -88 -92C-84 -76 -74 -84 -72 -96C-68 -130 -56 -150 -40 -168Z", h),
  bun: (h) => c(-26, -224, 25, h),
  curly: (h) => [[-48, -186, 28], [-56, -152, 26], [-52, -118, 22], [50, -186, 28], [58, -152, 24], [54, -120, 20], [0, -208, 34], [-26, -204, 28], [28, -204, 28]].map(([x, y, k]) => c(x, y, k, h)).join(""),
};
const fringe = {
  long: (h) => p("M-52 -146C-60 -212 -14 -226 12 -222C48 -218 58 -186 52 -146C44 -166 34 -180 16 -190C-8 -176 -40 -174 -52 -146Z", h),
  bob: (h) => p("M-52 -142C-58 -214 -20 -226 6 -224C46 -222 58 -188 52 -142C48 -156 48 -164 46 -172C18 -166 -24 -166 -44 -172C-46 -162 -50 -154 -52 -142Z", h),
  pony: (h) => p("M-52 -148C-58 -212 -18 -224 8 -222C46 -220 56 -186 51 -152C40 -182 14 -192 -6 -192C-28 -188 -44 -174 -52 -148Z", h),
  curly: (h) => [[-34, -196, 20], [-10, -204, 20], [16, -204, 20], [38, -194, 18]].map(([x, y, k]) => c(x, y, k, h)).join(""),
  short: (h) => p("M-53 -148C-66 -212 -26 -234 12 -230C52 -230 62 -190 52 -148C50 -164 46 -174 38 -182C12 -176 -22 -178 -38 -184C-46 -174 -50 -162 -53 -148Z", h),
  side: (h) => p("M-53 -146C-64 -206 -34 -228 -4 -230C40 -240 66 -200 52 -148C50 -166 42 -178 32 -186C6 -184 -14 -190 -26 -200C-30 -184 -46 -172 -53 -146Z", h),
  crop: (h) => p("M-52 -150C-58 -206 -26 -222 2 -222C36 -222 58 -202 52 -150C48 -172 40 -186 22 -190C0 -194 -26 -192 -38 -184C-46 -174 -50 -164 -52 -150Z", h),
  bald: (h) => p("M-53 -138C-60 -160 -56 -176 -48 -186C-46 -168 -48 -152 -53 -138Z", h) + p("M52 -138C58 -160 56 -176 48 -186C48 -168 50 -152 52 -138Z", h),
};
fringe.bun = fringe.pony;

const sleeve = (d, col) => l(d, col, 43);
const hand = (x, y, s) => c(x, y, 17, s);
function arm(pose, col, skin, long) {
  const sh = shade(col, 0.88);
  const fore = (d, hx, hy, up) => l(up, sh, 47, `transform="translate(-3 3)"`) + sleeve(up, col) + (long ? l(d, col, 36) : l(d, skin, 27)) + hand(hx, hy, skin);
  return {
    none: () => "",
    rest: () => fore("M96 70C92 104 70 128 40 132", 34, 132, "M92 -10C102 20 104 46 97 70"),
    phone: () => fore("M112 50C122 0 96 -70 62 -118", 60, -122, "M92 -10C108 8 116 28 112 50") + `<g transform="rotate(-14 56 -132)">${r(47, -172, 20, 70, C.ink, 6)}</g>`,
    wave: () => fore("M130 34C152 0 156 -50 146 -92", 145, -100, "M92 -10C108 4 122 18 130 34") + [[-14, -24], [-3, -29], [9, -26]].map(([a, b]) => l(`M145 -104L${145 + a} ${-100 + b}`, skin, 9)).join(""),
    give: () => fore("M118 46C138 60 162 62 186 54", 190, 52, "M92 -10C102 8 110 26 118 46"),
    point: () => fore("M122 26C146 14 166 -4 184 -26", 186, -30, "M92 -10C104 0 114 12 122 26") + l("M188 -32L202 -52", skin, 9),
    think: () => fore("M106 62C100 10 74 -48 44 -84", 42, -86, "M92 -10C104 14 110 40 106 62"),
    throat: () => fore("M106 44C92 4 58 -36 26 -60", 22, -62, "M92 -10C104 8 110 26 106 44"),
    text: () => fore("M104 60C98 74 76 74 58 62", 52, 58, "M92 -10C104 14 108 38 104 60") + `<g transform="rotate(10 40 34)">${r(20, 2, 40, 68, C.ink, 7)}${r(24, 9, 32, 52, C.sky, 3)}</g>` + l("M36 60L50 58", skin, 13),
  }[pose]();
}

export function person(o, { pose = "rest", flip = false }) {
  const { skin = "#eec1a0", hair = "#2b1f20", style = "short", top = C.teal, wear = "tee", glasses, beard, long } = o;
  const dark = shade(skin, 0.87);
  const cloth = wear === "coat" ? "#ffffff" : top;
  const line = shade(cloth, 0.86);
  const body = "M-34 -62C-84 -54 -116 -40 -120 8L-132 180H132L120 8C116 -40 84 -54 34 -62C22 -44 -22 -44 -34 -62Z";
  const neck = p("M-24 -104H24V-58C18 -36 -18 -36 -24 -58Z", dark);
  const chest = {
    tee: "",
    hoodie: p("M-44 -64C-58 -30 -30 -14 0 -14S58 -30 44 -64C34 -44 -34 -44 -44 -64Z", line) + l("M-14 -16V18M14 -16V18", C.paper, 4),
    shirt: p("M-30 -64L0 -34L30 -64L44 -52L22 -12L0 -34L-22 -12L-44 -52Z", shade(cloth, 1.12)) + l("M0 -30V180", line, 3),
    blazer: p("M-34 -62L0 40L34 -62C20 -46 -20 -46 -34 -62Z", C.paper) + p("M-34 -62L-52 -50L-44 -8L0 60V44Z", line) + p("M34 -62L52 -50L44 -8L0 60V44Z", line),
    coat: p("M-34 -62L0 40L34 -62C20 -46 -20 -46 -34 -62Z", top) + p("M-34 -62L-52 -50L-44 -8L0 60V44Z", C.shell) + p("M34 -62L52 -50L44 -8L0 60V44Z", C.shell) + l("M0 60V180", "#cfd8d9", 3),
    apron: p("M-50 6H50L66 180H-66Z", o.apron ?? C.deep) + l("M-48 8L-38 -58M48 8L38 -58", o.apron ?? C.deep, 11),
    dress: p("M-38 -62C-26 -14 26 -14 38 -62L30 -62C18 -34 -18 -34 -30 -62Z", line),
  }[wear];
  const back = hairBack[style]?.(hair) ?? "";
  const other = sleeve("M-92 -8C-104 24 -106 50 -100 76", cloth) + (long || wear === "coat" || wear === "blazer" || wear === "hoodie" ? l("M-100 76C-92 106 -70 126 -44 132", cloth, 36) : l("M-100 76C-92 106 -70 126 -44 132", skin, 27)) + hand(-38, 132, skin);
  const face =
    e(-51, -146, 10, 15, dark) + e(51, -146, 9, 14, skin) +
    p("M-52 -160C-54 -206 54 -208 52 -158C53 -112 28 -84 2 -84S-50 -112 -52 -160Z", skin) +
    (beard ? p("M-50 -136C-46 -96 -22 -82 2 -82S48 -96 51 -136C42 -118 32 -116 6 -116S-38 -118 -50 -136Z", hair) : "") +
    e(-24, -124, 11, 7, "#e08f7a55") + e(36, -124, 10, 7, "#e08f7a55") +
    e(-14, -148, 5, 6.5, C.ink) + e(28, -148, 5, 6.5, C.ink) +
    l("M-24 -165Q-14 -171 -5 -166M20 -166Q29 -171 38 -165", shade(hair, 0.9), 4) +
    l("M9 -144Q15 -132 7 -130", dark, 4) +
    (o.smile === "open" ? p("M-6 -114Q8 -110 22 -114Q18 -98 8 -98T-6 -114Z", "#8c3b34") : o.smile === "sad" ? l("M-3 -106Q8 -112 19 -106", "#9c4a3c", 4.5) : l("M-7 -112Q8 -101 22 -112", "#9c4a3c", 4.5)) +
    (glasses ? `<g fill="none" stroke="${C.ink}" stroke-width="4"><circle cx="-14" cy="-147" r="16"/><circle cx="29" cy="-147" r="16"/><path d="M2 -149Q7 -153 13 -149M-30 -150L-50 -154"/></g>` : "");
  const cloths = p(body, cloth) + chest;
  return `<g${flip ? ' transform="scale(-1 1)"' : ""}>${back}${neck}${cloths}${pose === "none" ? "" : other}${face}${fringe[style](hair)}${o.scarf ? p("M-40 -78C-20 -56 26 -56 42 -78L46 -52C24 -30 -24 -30 -46 -52Z", o.scarf) + p("M-30 -46L-46 40L-16 36L-8 -40Z", o.scarf) : ""}${arm(pose, cloth, skin, long || ["coat", "blazer", "hoodie"].includes(wear))}</g>`;
}
