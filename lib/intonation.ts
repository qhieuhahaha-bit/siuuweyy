/** Đo đường lên xuống của giọng và so với câu mẫu. Chạy hoàn toàn trong trình duyệt. */
export const RATE = 12000;
const HOP = 120; // 10 ms
const WIN = 480; // 40 ms
export type Tune = { points: (number | null)[]; range: number; end: number; seconds: number };

/** Cao độ từng 10 ms, tính bằng nửa cung so với mức giữa của chính người nói, để giọng nam nữ so được với nhau. */
export function tune(x: Float32Array): Tune | null {
  const lo = Math.floor(RATE / 420), hi = Math.ceil(RATE / 65);
  const frames = Math.floor((x.length - WIN - hi) / HOP);
  if (frames < 20) return null;
  const loud = Array.from({ length: frames }, (_, f) => {
    let e = 0;
    for (let i = f * HOP; i < f * HOP + WIN; i++) e += x[i] * x[i];
    return Math.sqrt(e / WIN);
  });
  const top = [...loud].sort((a, b) => a - b)[Math.floor(frames * 0.95)];
  if (top < 0.004) return null;
  const on = loud.map((v) => v > top * 0.12);
  const from = on.indexOf(true), to = on.lastIndexOf(true) + 1;
  const hz: (number | null)[] = [];
  for (let f = from; f < to; f++) {
    if (loud[f] < top * 0.15) { hz.push(null); continue; }
    const s = f * HOP;
    const c = new Float32Array(hi + 1);
    let a = 0;
    for (let i = 0; i < WIN; i++) a += x[s + i] ** 2;
    let b = 0;
    for (let i = 0; i < WIN; i++) b += x[s + lo + i] ** 2;
    let best = lo;
    for (let k = lo; k <= hi; k++) {
      let sum = 0;
      for (let i = 0; i < WIN; i++) sum += x[s + i] * x[s + k + i];
      c[k] = sum / Math.sqrt(a * b + 1e-9);
      if (c[k] > c[best]) best = k;
      b += x[s + k + WIN] ** 2 - x[s + k] ** 2;
    }
    if (c[best] < 0.6) { hz.push(null); continue; }
    // Tránh nhầm sang quãng tám thấp hơn
    for (const q of [3, 2]) {
      const k = Math.round(best / q);
      if (k > lo && Math.max(c[k - 1], c[k], c[k + 1]) > 0.88 * c[best]) { best = k; break; }
    }
    hz.push(RATE / best);
  }
  const voiced = hz.filter((v) => v !== null).sort((p, q) => p - q);
  if (voiced.length < 15) return null;
  const mid = voiced[voiced.length >> 1];
  const semis = hz.map((v) => (v === null ? null : 12 * Math.log2(v / mid)));
  // Bỏ điểm nhảy vọt, rồi lấy trung vị năm điểm cho mượt
  const points = semis.map((v, i) => {
    if (v === null) return null;
    const near = semis.slice(Math.max(0, i - 2), i + 3).filter((n) => n !== null).sort((p, q) => p - q);
    const m = near[near.length >> 1];
    return near.length < 3 || Math.abs(m) > 13 ? null : m;
  });
  const good = points.filter((v) => v !== null);
  if (good.length < 12) return null;
  const sorted = [...good].sort((p, q) => p - q);
  const at = (p: number) => sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))];
  const mean = (l: number[]) => l.reduce((n, v) => n + v, 0) / l.length;
  // Cuối câu: 120 ms cuối cao hay thấp hơn mức giữa của cả câu
  const end = mean(good.slice(-12));
  return { points, range: at(0.95) - at(0.05), end, seconds: ((to - from) * HOP) / RATE };
}

/** Kéo hai câu về cùng độ dài, nối các khoảng không có tiếng. */
export function shape(points: (number | null)[], n = 60) {
  const known = points.flatMap((v, i) => (v === null ? [] : [[i, v] as const]));
  return Array.from({ length: n }, (_, k) => {
    const x = (k / (n - 1)) * (points.length - 1);
    const j = known.findIndex(([i]) => i >= x);
    if (j < 0) return known.at(-1)![1];
    if (j === 0) return known[0][1];
    const [a, va] = known[j - 1], [b, vb] = known[j];
    return va + ((x - a) / (b - a)) * (vb - va);
  });
}
/** Mức giống nhau của hai đường giọng, từ -1 đến 1. Cho phép lệch nhịp một chút. */
export function likeness(a: Tune, b: Tune) {
  const p = shape(a.points), q = shape(b.points), n = p.length, band = 3;
  const z = (l: number[]) => {
    const m = l.reduce((s, v) => s + v, 0) / n;
    const d = Math.sqrt(l.reduce((s, v) => s + (v - m) ** 2, 0) / n) || 1;
    return l.map((v) => (v - m) / d);
  };
  const u = z(p), v = z(q);
  const cost = Array.from({ length: n }, () => new Array<number>(n).fill(Infinity));
  const back: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; i++)
    for (let j = Math.max(0, i - band); j <= Math.min(n - 1, i + band); j++) {
      const prev = i || j ? [i && j ? cost[i - 1][j - 1] : Infinity, i ? cost[i - 1][j] + 0.3 : Infinity, j ? cost[i][j - 1] + 0.3 : Infinity] : [0];
      const k = prev.indexOf(Math.min(...prev));
      cost[i][j] = prev[k] + (u[i] - v[j]) ** 2;
      back[i][j] = k;
    }
  const pairs: [number, number][] = [];
  for (let i = n - 1, j = n - 1; i >= 0 && j >= 0; ) {
    pairs.push([u[i], v[j]]);
    if (!i && !j) break;
    const k = back[i][j];
    if (k !== 2) i--;
    if (k !== 1) j--;
  }
  const m = (k: 0 | 1) => pairs.reduce((s, x) => s + x[k], 0) / pairs.length;
  const mu = m(0), mv = m(1);
  let sab = 0, sa = 0, sb = 0;
  for (const [x, y] of pairs) { sab += (x - mu) * (y - mv); sa += (x - mu) ** 2; sb += (y - mv) ** 2; }
  return sab / Math.sqrt(sa * sb || 1);
}

export type Remark = { good: boolean; text: string };
const turn = (t: Tune) => (t.end > 1.5 ? "up" : t.end < -1.5 ? "down" : "flat");
const yesNo = /(^|[.!?,] )(?:(?:so|and|but) )?(do|does|did|am|are|is|was|were|can|could|will|would|should|have|has) [^.!?]*\?$/i;
/** Nhận xét bằng lời, chỉ nói những gì đo được. */
export function remarks(text: string, model: Tune, mine: Tune): { like: number; list: Remark[] } {
  const like = likeness(model, mine);
  const list: Remark[] = [];
  const a = turn(model), b = turn(mine);
  // Câu hỏi có hoặc không: lên giọng là đúng, dù bản mẫu có thể hạ giọng
  if (yesNo.test(text) && b === "up") list.push({ good: true, text: "Bạn lên giọng ở cuối, đúng kiểu câu hỏi có hoặc không." });
  else if (a === "up") list.push(b === "up" ? { good: true, text: "Cuối câu bạn lên giọng giống bản mẫu." } : { good: false, text: "Bản mẫu lên giọng ở cuối câu, còn giọng bạn chưa lên. Thử nâng cao từ cuối cùng." });
  else if (a === "down") list.push(b === "up" ? { good: false, text: "Bản mẫu hạ giọng ở cuối câu, còn giọng bạn đang đi lên. Thử hạ thấp từ cuối cùng." } : b === "down" ? { good: true, text: "Cuối câu bạn hạ giọng giống bản mẫu." } : { good: false, text: "Cuối câu hơi ngang. Thử hạ giọng thấp hơn ở từ cuối cùng." });
  const range = mine.range / Math.max(model.range, 1);
  if (range < 0.55) list.push({ good: false, text: "Giọng bạn còn đều. Hãy đọc cao và rõ hơn ở những từ quan trọng, lướt nhẹ các từ nhỏ như “a”, “the”, “to”." });
  else list.push({ good: true, text: "Giọng có lên có xuống, không bị đều đều." });
  const pace = mine.seconds / model.seconds;
  if (pace > 1.4) list.push({ good: false, text: `Bạn nói chậm hơn bản mẫu khoảng ${pace.toFixed(1).replace(".", ",")} lần. Thử nối các từ lại với nhau.` });
  else if (pace < 0.7) list.push({ good: false, text: "Bạn nói nhanh hơn bản mẫu khá nhiều. Chậm lại để rõ từng âm cuối." });
  else list.push({ good: true, text: "Nhịp nói gần bằng bản mẫu." });
  return { like, list };
}
