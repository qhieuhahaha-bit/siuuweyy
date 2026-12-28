import { people } from "./canh.mjs";
import { C, c, e, g, l, p, r } from "./net.mjs";
import { person } from "./nguoi.mjs";
import { palm, plant } from "./noi-chon.mjs";
// Dải tranh đầu trang Luyện tập: cùng một vùng biển, mỗi kỹ năng một góc. Nửa trái để trống cho tựa đề, hình dồn sang phải.
const W = 1600, H = 620, sea0 = 372;
const grad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`).join("")}</linearGradient>`;
const karst = (x, w, h, fill) => p(`M${x} ${sea0 + 4}C${x + w * 0.03} ${sea0 - h * 0.5} ${x + w * 0.1} ${sea0 - h * 0.62} ${x + w * 0.18} ${sea0 - h * 0.72}C${x + w * 0.25} ${sea0 - h * 1.02} ${x + w * 0.38} ${sea0 - h * 1.04} ${x + w * 0.45} ${sea0 - h * 0.78}C${x + w * 0.52} ${sea0 - h * 0.9} ${x + w * 0.66} ${sea0 - h * 0.86} ${x + w * 0.72} ${sea0 - h * 0.58}C${x + w * 0.86} ${sea0 - h * 0.56} ${x + w * 0.97} ${sea0 - h * 0.3} ${x + w} ${sea0 + 4}Z`, fill);
const gull = (x, y, s, col = C.deep) => l(`M${x - 18 * s} ${y - 8 * s}Q${x - 8 * s} ${y - 13 * s} ${x} ${y}Q${x + 8 * s} ${y - 13 * s} ${x + 18 * s} ${y - 8 * s}`, col, 3 * s);
const glints = (list) => list.map(([x, y, w, a = 0.6]) => l(`M${x} ${y}h${w}`, "#fff", 4, `opacity="${a}"`)).join("");
const swell = (y, fill, k = 0) => p(`M0 ${y}C${180 + k} ${y - 22} ${330 + k} ${y + 18} ${540 + k} ${y}S${900 + k} ${y - 20} ${1100 + k} ${y + 2}S${1450 + k} ${y + 16} ${W} ${y - 6}V${H}H0Z`, fill);
export const PAGE = "#eff9fb"; // trùng màu nền ngay dưới dải tranh
const edge = p(`M0 566C190 520 380 596 640 566S1080 520 1290 560S1520 582 ${W} 552V${H + 1}H0Z`, "#fff", 'opacity="0.75"') + p(`M0 588C200 546 400 612 660 584S1100 544 1300 580S1520 600 ${W} 576V${H + 1}H0Z`, PAGE);

const day = { sky: [[0, "#bfe8f3"], [0.6, "#e9f7f8"], [1, "#fbeee4"]], sea: [[0, "#8fdcec"], [0.45, "#3fbcd4"], [1, "#0fa0b8"]], far: ["#c5e5ea", "#b0dae1"], sun: "#ffe3a8" };
const dusk = { sky: [[0, "#b9d9ea"], [0.5, "#f3e3e0"], [1, "#fbcfb6"]], sea: [[0, "#f0c3ad"], [0.22, "#7cc5d3"], [1, "#0b8ca5"]], far: ["#c3cfdc", "#aebfd0"], sun: "#fff1d6" };
const paint = (t, back, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -120 ${W} ${H + 120}"><defs>${grad("s", t.sky)}${grad("w", t.sea)}</defs>${r(0, -120, W, H + 120, "url(#s)")}${back}${r(0, sea0, W, H - sea0, "url(#w)")}${body}${edge}</svg>`;
const sunAt = (t, x, y, k = 46) => c(x, y, k * 2.6, `${t.sun}55`) + c(x, y, k * 1.7, `${t.sun}88`) + c(x, y, k, t.sun);

const whale = (x, y, s, body, belly, dark) => g(x, y, s,
  p("M-196 6C-200 -76 -116 -124 -8 -120C92 -116 148 -66 200 -70C228 -72 236 -100 226 -138C254 -140 274 -124 284 -102C298 -122 322 -130 348 -120C340 -80 310 -52 284 -40C262 16 190 70 66 74C-64 78 -194 66 -196 6Z", body) +
  p("M-196 8C-150 34 -70 40 10 26C40 20 60 30 52 48C46 62 30 74 8 76C-90 78 -190 62 -196 8Z", belly) +
  l("M-150 44C-110 54 -60 56 -10 50M-120 60C-90 66 -50 68 -14 64", dark, 3, 'opacity="0.35"') +
  p("M10 22C40 34 70 70 62 108C30 104 -8 74 -10 34Z", dark) + c(-122, -20, 9, C.ink) + c(-125, -23, 3, "#fff") + e(-104, 6, 15, 8, "#ffffff33") +
  l("M-186 12C-164 22 -148 20 -138 10", C.ink, 4) + l("M-60 -132C-64 -158 -84 -170 -102 -164M-56 -132C-52 -162 -34 -174 -14 -166M-58 -132V-182", "#fff", 8));
const boat = (x, y, s, sail = "#fff6ea") => g(x, y, s, p("M-60 0H64C52 26 38 30 0 30S-46 26 -60 0Z", C.wood2) + l("M0 0V-104", C.wood2, 5) + p("M6 -100C52 -76 62 -40 60 -10H6Z", sail) + p("M-5 -84C-36 -60 -46 -34 -44 -10H-5Z", C.sand));
const tower = (x, y, s) => g(x, y, s, p("M-34 0L-24 -190H24L34 0Z", C.paper) + p("M-31 -56L-28 -104H28L31 -56Z", C.coral) + p("M-26 -146L-24 -190H24L26 -146Z", C.coral) + r(-32, -204, 64, 14, C.deep, 4) + r(-18, -242, 36, 38, "#ffe9b8") + l("M-18 -242V-204M18 -242V-204M0 -242V-204", C.deep, 4) + p("M-26 -242C-20 -268 20 -268 26 -242Z", C.deep) + r(-9, -34, 18, 34, C.wood2, 8));
const bubble = (x, y, w, flip, fill = "#fff") => g(x, y, 1, r(-w / 2, -38, w, 76, fill, 34) + p(flip ? `M${w / 2 - 62} 30L${w / 2 - 24} 30L${w / 2 - 22} 64Z` : `M${-w / 2 + 62} 30L${-w / 2 + 24} 30L${-w / 2 + 22} 64Z`, fill) + l(`M${-w / 2 + 34} 0q12 -20 24 0t24 0t24 0${w > 170 ? "t24 0t24 0" : ""}`, C.teal, 6));
const sandbar = (x, y, w, h = 60) => p(`M${x} ${y + h}C${x + w * 0.12} ${y + 8} ${x + w * 0.34} ${y - 6} ${x + w * 0.55} ${y}S${x + w * 0.96} ${y + 20} ${x + w} ${y + h}Z`, "#f3dfd2");

const isle = (x, y, w, h) => p(`M${x - w / 2} ${y + h * 0.4}C${x - w * 0.36} ${y - h * 0.2} ${x - w * 0.14} ${y - h * 0.3} ${x} ${y - h * 0.24}S${x + w * 0.4} ${y - h * 0.1} ${x + w / 2} ${y + h * 0.4}C${x + w * 0.3} ${y + h * 0.7} ${x - w * 0.3} ${y + h * 0.7} ${x - w / 2} ${y + h * 0.4}Z`, "#f3dfd2");
const flag = (x, y, s, col, n) => g(x, y, s, l("M0 4V-104", C.wood2, 6) + p("M3 -104C26 -116 44 -92 72 -102V-52C44 -42 26 -66 3 -54Z", col) + `<text x="36" y="-65" font-family="Georgia,serif" font-size="36" text-anchor="middle" fill="${n === 3 ? "#fff" : C.ink}">${n}</text>`);
const turtle = (x, y, s) => g(x, y, s,
  p("M96 -6C140 -2 168 24 186 44C150 48 108 40 84 18ZM-92 -4C-128 6 -150 28 -156 48C-124 46 -88 34 -72 14Z", C.leaf) + p("M-104 -18C-122 -16 -134 -6 -142 6C-126 10 -110 6 -98 -2Z", C.leaf) +
  p("M104 -30C124 -58 150 -84 184 -82C214 -80 226 -54 210 -36C192 -18 156 -8 108 0Z", C.leaf2) + c(188, -60, 6, C.ink) + c(186, -62, 2, "#fff") + l("M196 -42C204 -40 210 -42 216 -48", C.ink, 3.5) +
  p("M-116 4C-112 -72 -56 -112 4 -112S120 -72 124 4C60 22 -56 22 -116 4Z", C.wood) + p("M-124 2C-60 20 64 20 132 2C132 14 120 22 108 24C48 34 -44 34 -100 24C-114 22 -124 14 -124 2Z", "#f3dfd2") +
  l("M4 -108L-34 -72L-22 -26H32L44 -72ZM-34 -72L-92 -56M44 -72L100 -56M-22 -26L-46 10M32 -26L56 10", C.wood2, 7));
const stall = (x, y, s, col, light, goods) => g(x, y, s, r(-88, -178, 176, 178, light) + r(-88, -66, 176, 66, C.wood) + r(-98, -72, 196, 14, C.wood2, 4) + goods + [0, 1, 2, 3, 4, 5].map((i) => p(`M${-105 + i * 35} -196H${-70 + i * 35}V-150a17.5 17.5 0 0 1 -35 0Z`, i % 2 ? "#fff" : col)).join("") + r(-109, -206, 218, 14, C.deep, 5));
const card = ([x, y, a, col, t]) => `<g transform="translate(${x} ${y}) rotate(${a})">${r(-44, -58, 88, 116, col, 12)}<text x="0" y="14" font-family="Georgia,serif" font-size="44" text-anchor="middle" fill="${C.deep}">${t === "&" ? "&amp;" : t}</text>${l("M-22 34H22", C.sand, 5)}</g>`;

export const practiceArt = {
  "luyen-tap": paint(day, sunAt(day, 1010, 236) + karst(620, 360, 120, day.far[0]) + karst(860, 420, 170, day.far[1]),
    glints([[930, 392, 150, 0.8], [960, 410, 90, 0.8], [700, 430, 110], [500, 460, 150], [1060, 450, 120], [860, 500, 170, 0.5]]) +
    p("M1290 420C1310 330 1370 300 1440 296C1530 290 1580 320 1610 330V470H1280Z", "#3c8472") + p("M1250 470C1290 392 1370 360 1450 366S1580 390 1610 396V520H1230Z", "#5c9f90") + tower(1440, 330, 0.92) + palm(1548, 372, 0.52) + sandbar(1180, 446, 520, 70) + swell(520, "#35b3cb", 60)),
  "phat-am": paint(day, sunAt(day, 760, 250, 38) + karst(560, 330, 110, day.far[0]) + karst(1240, 420, 190, day.far[1]),
    glints([[600, 420, 140], [820, 400, 90, 0.8], [720, 470, 170, 0.5]]) + sandbar(900, 440, 760, 130) + palm(1500, 470, 0.95) + palm(1420, 474, 0.66) +
    [96, 146, 200, 258].map((k, i) => l(`M${1010 - k * 0.72} ${410 - k * 0.78}A${k * 1.06} ${k * 1.06} 0 0 0 ${1010 - k * 0.86} ${410 + k * 0.5}`, [C.coral, C.teal, C.sun, C.deep][i], 9, `opacity="${1 - i * 0.16}"`)).join("") +
    g(1120, 420, 1.15, p("M-96 40C-128 -6 -104 -66 -44 -84C10 -100 70 -78 96 -34C118 -30 142 -20 158 0C140 14 120 20 100 20C76 62 -50 92 -96 40Z", C.blush) + p("M-96 40C-116 8 -106 -34 -74 -44C-40 -54 -14 -24 -24 10C-34 44 -72 62 -96 40Z", C.coral) + p("M-88 30C-100 8 -92 -20 -70 -26C-48 -32 -34 -10 -42 12C-50 32 -74 44 -88 30Z", "#b85f4a") + l("M-30 -82C-4 -50 -2 20 -26 64M12 -90C38 -54 42 14 20 60M52 -78C76 -48 82 0 64 42M90 -46C104 -26 106 -4 98 16", "#c98f7a", 6)) + swell(530, "#35b3cb", 40)),
  shadowing: paint(day, sunAt(day, 1420, 180, 40) + karst(520, 300, 100, day.far[0]) + karst(1290, 380, 130, day.far[0]),
    glints([[560, 410, 130], [420, 460, 160, 0.5], [1420, 410, 120, 0.7]]) + swell(420, "#5fc8db", -80) + whale(1010, 392, 0.98, C.teal, "#e4f6f9", C.deep) + whale(1400, 424, 0.58, "#4fc0d8", "#f3fbfc", C.teal) +
    swell(462, "#35b3cb", 30) + l("M640 486q30 -30 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0", "#e9fafc", 6, 'opacity="0.8"') + swell(516, "#1ea6be", 90)),
  "nghe-chep": paint(dusk, sunAt(dusk, 1200, 260, 52) + karst(600, 340, 120, dusk.far[0]) + karst(1330, 360, 170, dusk.far[1]),
    glints([[1120, 392, 160, 0.8], [1150, 410, 100, 0.8], [600, 430, 140], [780, 470, 150, 0.5]]) + tower(1462, 268, 0.56) + swell(438, "#4fb4c9", -30) +
    `<g transform="translate(1060 420) rotate(-17)">${r(-170, -62, 250, 124, "#d9f2f4", 56, 'opacity="0.92"')}${p("M66 -40H132C142 -40 148 -34 148 -24V24C148 34 142 40 132 40H66Z", "#d9f2f4", 'opacity="0.92"')}${r(144, -25, 44, 50, C.wood, 8)}${r(-130, -38, 176, 76, "#fff6ea", 10)}${l("M-108 -16H14M-108 2H22M-108 20H-26", C.deep, 6)}${r(-142, -44, 22, 88, C.sun, 11)}${l("M-140 -42C-90 -56 -10 -58 50 -52", "#fff", 7, 'opacity="0.9"')}</g>` +
    swell(476, "#2ba3ba", 70) + swell(528, "#0f92aa", 20)),
  // Rương từ vựng trên bãi cát: mỗi thẻ chữ là một từ
  "tu-vung": paint(day, sunAt(day, 900, 240, 42) + karst(560, 340, 120, day.far[0]) + karst(1260, 400, 170, day.far[1]),
    glints([[600, 420, 140], [820, 400, 110, 0.8], [700, 470, 150, 0.5]]) + sandbar(860, 446, 820, 130) + palm(1520, 470, 0.9) +
    g(1132, 500, 1, r(-150, -112, 300, 112, C.wood, 10) + r(-150, -112, 300, 20, C.sun) + r(-106, -112, 20, 112, C.sun) + r(86, -112, 20, 112, C.sun) + r(-20, -104, 40, 46, C.deep, 8) + c(0, -84, 7, C.sun)) + swell(534, "#35b3cb", 30)),
  // Bốn hòn đảo có cờ, nối nhau bằng tuyến thuyền: bốn giai đoạn của lộ trình
  "lo-trinh": paint(day, sunAt(day, 1080, 214, 40) + karst(540, 300, 100, day.far[0]) + karst(860, 340, 140, day.far[1]) + karst(1240, 300, 110, day.far[0]),
    glints([[560, 410, 130, 0.8], [900, 400, 100, 0.7], [1120, 414, 90, 0.8]]) + isle(1450, 424, 300, 58) + p("M1330 424C1350 372 1400 348 1450 350S1552 380 1572 424Z", "#5c9f90") + tower(1470, 360, 0.78) + palm(1560, 414, 0.42) + flag(1368, 414, 0.9, C.coral, 4) +
    isle(1180, 462, 220, 44) + palm(1236, 462, 0.4) + flag(1140, 456, 0.95, C.teal, 3) + isle(930, 500, 210, 42) + plant(985, 500, 0.5, C.sand) + flag(890, 494, 1, C.sun, 2) + isle(660, 480, 170, 36) + flag(660, 474, 0.9, C.leaf2, 1) +
    l("M756 484Q790 474 818 488M1040 496Q1066 488 1072 474M1296 454Q1310 446 1308 432", "#fff", 7, 'stroke-dasharray="1 17"') + swell(536, "#35b3cb", 30)),
  // Phố nhỏ bên bến thuyền: mỗi gian hàng, mỗi mũi tên là một tình huống
  "chu-de": paint(day, sunAt(day, 800, 230, 40) + karst(540, 310, 110, day.far[0]) + karst(880, 360, 150, day.far[1]),
    glints([[560, 420, 140, 0.8], [720, 450, 120], [600, 490, 170, 0.5]]) + sandbar(860, 446, 840, 140) + palm(1560, 470, 0.86) +
    stall(1176, 486, 1, C.coral, "#fff6ea", r(-52, -100, 34, 30, C.deep, 5) + l("M-18 -92q14 5 0 15", C.deep, 5) + l("M-43 -108q6 -9 0 -17M-28 -108q6 -9 0 -17", C.sand, 3.5) + r(14, -96, 26, 30, C.sun, 4) + r(46, -88, 22, 22, C.leaf2, 4)) +
    stall(1412, 490, 1.06, C.teal, "#e4f6f9", c(-46, -78, 12, C.coral) + c(-24, -78, 12, C.sun) + c(-35, -96, 12, C.coral) + p("M10 -66L22 -108H52L64 -66Z", C.coral) + l("M26 -108Q37 -126 48 -108", C.wood2, 4)) +
    g(955, 496, 1, l("M0 6V-214", C.wood2, 13) + p("M-12 -204H74L96 -184L74 -164H-12Z", C.coral) + p("M12 -154H-74L-96 -134L-74 -114H12Z", C.sun) + p("M-12 -104H60L82 -84L60 -64H-12Z", C.teal) + l("M8 -184H62M-62 -134H-8M8 -84H48", "#fff", 5)) + swell(538, "#35b3cb", 30)),
  // Rùa biển quay lại bãi cũ, mang theo các thẻ từ: từ đã học rồi sẽ trở lại
  "on-tap": paint(day, sunAt(day, 820, 236, 42) + karst(560, 320, 110, day.far[0]) + karst(960, 380, 160, day.far[1]),
    glints([[600, 420, 140], [760, 440, 120, 0.8], [660, 480, 150, 0.5]]) + sandbar(820, 442, 860, 140) + palm(1540, 470, 0.92) + plant(1452, 480, 0.6, C.sand) + turtle(1150, 476, 1.05) + swell(538, "#35b3cb", 40)),
  "ngu-phap": paint(day, sunAt(day, 820, 230, 40) + karst(600, 400, 150, day.far[0]) + karst(940, 420, 200, day.far[1]),
    glints([[560, 410, 140], [760, 440, 120], [640, 490, 170, 0.5]]) + l("M860 470V560M990 470V570M1120 470V570M1250 470V570M1380 470V570M1510 470V570", C.wood2, 18) +
    [C.wood, "#c99a80", C.coral, C.wood, C.teal, "#c99a80", C.wood, C.sun, "#c99a80", C.wood, C.deep].map((col, i) => r(820 + i * 72, 442, 66, 30, col, 5)).join("") +
    l("M860 442V356M1010 442V356M1160 442V356", C.wood2, 10) + l("M860 366Q935 412 1010 366Q1085 412 1160 366", "#f7efe6", 6) + [935, 1085].map((x, i) => l(`M${x} 389V404`, C.ink, 3) + e(x, 422, 17, 20, i ? C.sun : C.coral)).join("") +
    g(1390, 442, 1, r(-160, -150, 330, 150, "#ffe7bd") + r(-130, -112, 84, 112, C.wood2, 4) + r(-16, -112, 150, 66, "#a9dce8", 4) + l("M59 -112V-46M-16 -79H134", C.paper, 5) + p("M-212 -140C-180 -214 -90 -250 0 -262C100 -250 190 -214 222 -140C130 -160 -120 -160 -212 -140Z", C.coral) + p("M-212 -140C-120 -160 130 -160 222 -140L216 -126C120 -146 -112 -146 -206 -126Z", "#b85f4a")) + plant(1200, 446, 0.55, C.sand) + swell(522, "#35b3cb", 50)),
  "luyen-noi": paint(day, sunAt(day, 1130, 226, 46) + karst(560, 340, 120, day.far[0]) + karst(1180, 460, 180, day.far[1]),
    glints([[540, 420, 140], [1060, 394, 130, 0.8]]) +
    [[930, "Linh", "wave", false, C.coral], [1370, "Tom", "point", true, C.teal]].map(([x, n, pose, flip, col]) => g(x, 436, 0.86, person(people[n], { pose, flip })) + p(`M${x - 170} 428H${x + 170}C${x + 150} 500 ${x + 110} 520 ${x} 520S${x - 150} 500 ${x - 170} 428Z`, C.wood2) + p(`M${x - 170} 428H${x + 170}L${x + 162} 454H${x - 162}Z`, col)).join("") + swell(498, "#35b3cb", 20) + swell(536, "#1ea6be", 90)),
  "giao-tiep-ai": paint(day, sunAt(day, 760, 240, 38) + karst(560, 320, 110, day.far[0]) + karst(860, 380, 150, day.far[1]),
    glints([[600, 420, 140], [820, 400, 110, 0.8]]) + whale(980, 420, 0.82, C.teal, "#e4f6f9", C.deep) + swell(478, "#35b3cb", 20) +
    g(1440, 440, 0.95, person(people.Linh, { pose: "wave", flip: true })) + l("M1262 470V580M1580 470V580", C.wood2, 20) + r(1246, 452, 400, 96, C.deep, 8) + l("M1300 466V540M1360 466V540M1420 466V540M1480 466V540M1540 466V540", "#0a5a6b", 4) + r(1226, 434, 420, 26, "#c99a80", 10) + swell(526, "#1ea6be", 90)),
};

const coral = (x, y, s, col) => g(x, y, s, l("M0 0V-90M0 -30C-30 -40 -40 -60 -40 -96M0 -50C28 -56 40 -76 38 -112M-40 -70C-56 -76 -62 -88 -62 -104M38 -84C54 -88 62 -98 62 -116M0 -90C-4 -108 6 -118 4 -132", col, 15));
const weed = (x, y, s, col) => g(x, y, s, [-26, 0, 26].map((d, i) => l(`M${d} 0C${d - 24} -50 ${d + 26} -90 ${d} -${150 + i * 22}`, col, 12)).join(""));
const fish = (x, y, s, col, fin) => g(x, y, s, p("M-46 0C-30 -30 20 -32 46 0C20 32 -30 30 -46 0Z", col) + p("M38 0L74 -24C68 -8 68 8 74 24Z", fin) + l("M-8 -20C2 -8 2 8 -8 20", fin, 5) + c(-26, -5, 4.5, C.ink));
const star = (x, y, s, col) => g(x, y, s, p("M0 -30C6 -30 8 -12 12 -9C18 -6 34 -8 34 -2C32 6 18 8 16 14C14 22 22 32 16 35C8 36 4 24 0 24S-8 36 -16 35C-22 32 -14 22 -16 14C-18 8 -32 6 -34 -2C-34 -8 -18 -6 -12 -9C-8 -12 -6 -30 0 -30Z", col));
/** Đáy biển ở cuối trang, nền trong suốt để thấy màu nước của trang. */
export const seabed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 340">${p("M0 262C220 196 460 262 720 240S1220 186 1600 236V341H0Z", "#f3e4da")}${weed(150, 268, 1, C.leaf2)}${weed(226, 270, 0.66, C.leaf)}${coral(330, 262, 0.9, C.coral)}${coral(1290, 240, 1.15, "#e79a86")}${weed(1420, 246, 1.1, C.leaf2)}${weed(1498, 250, 0.72, C.leaf)}${p("M1130 252C1140 206 1180 190 1214 200C1246 208 1258 234 1256 254Z", "#a9c9cf")}${p("M64 282C70 250 100 240 122 248C142 254 150 268 150 284Z", "#a9c9cf")}
${p("M0 292C260 240 520 300 820 272S1330 236 1600 272V341H0Z", "#ecdad0")}${star(860, 300, 0.7, C.coral)}${star(420, 306, 0.5, C.sun)}</svg>`;

// Lớp nổi: cùng khung với dải tranh, website cho nhấp nhô bằng CSS (.scene-float)
const float = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -120 ${W} ${H + 120}">${body}</svg>`;
export const floats = {
  "tu-vung": float([[1030, 300, -14, C.paper, "Aa"], [1130, 250, 6, "#fff6ea", "Hi"], [1236, 306, 15, C.paper, "&"]].map(card).join("")),
  "on-tap": float([[1050, 268, -13, C.paper, "Aa"], [1160, 226, 5, "#fff6ea", "Hi"], [1272, 262, 14, C.paper, "&"]].map(card).join("")),
  "lo-trinh": float(boat(778, 446, 0.62, C.sun)),
  "chu-de": float(boat(690, 452, 0.95, C.sun)),
  "luyen-tap": float(boat(850, 418, 0.7) + boat(1130, 446, 1.15, C.sun)),
  "luyen-noi": float(bubble(1040, 190, 216, false) + bubble(1262, 158, 166, true, "#fff6ea")),
  "giao-tiep-ai": float(bubble(1030, 206, 216, false) + bubble(1262, 166, 166, true, "#fff6ea")),
};
const one = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tile = (body) => one(800, 120, body).replace("<svg ", '<svg preserveAspectRatio="none" ');
const crest = (y, fill, extra = "") => p(`M0 ${y}C130 ${y - 34} 270 ${y - 34} 400 ${y}S670 ${y + 34} 800 ${y}V121H0Z`, fill, extra);
/** Hình rời cho website chuyển động: mây, hải âu, cá, mép sóng lặp, và hình đầu mỗi chặng từ vựng. */
export const sprites = {
  may: one(300, 110, e(150, 78, 146, 30, "#fff") + e(108, 54, 62, 40, "#fff") + e(188, 50, 72, 46, "#fff")),
  "hai-au": one(260, 110, gull(70, 70, 1.3) + gull(150, 36, 1) + gull(214, 78, 0.85)),
  "ca-vang": one(150, 80, fish(60, 40, 1, C.sun, "#d99a3c")),
  "ca-cam": one(150, 80, fish(60, 40, 1, C.coral, "#b85f4a")),
  "ca-xanh": one(150, 80, fish(60, 40, 1, "#4fc0d8", C.deep)),
  "song-trang": tile(crest(50, "#fff", 'opacity="0.55"')),
  "song-nen": tile(crest(50, PAGE)),
  "chang-sand": one(420, 300, sandbar(0, 236, 420, 70) + palm(320, 262, 0.72) + l("M150 262V96", C.wood2, 9) + p("M36 128C52 58 100 34 150 32S248 58 264 128C214 104 86 104 36 128Z", C.coral) + p("M108 110C112 66 128 40 150 32C172 40 188 66 192 110C164 104 136 104 108 110Z", "#fff6ea") + star(222, 262, 0.6, C.sun)),
  "chang-shallow": one(420, 300, sunAt(day, 300, 96, 34) + boat(180, 206, 1.35, "#fff6ea") + p("M0 236C70 212 140 262 210 236S350 212 420 236V270C350 296 280 246 210 270S70 296 0 270Z", "#35b3cb")),
  "chang-deep": one(420, 300, whale(176, 200, 0.62, "#4fc0d8", "#e4f6f9", C.teal) + [[52, 70, 9], [76, 38, 6], [380, 236, 8]].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="${k}" fill="none" stroke="#9fdcea" stroke-width="3"/>`).join("")),
};
