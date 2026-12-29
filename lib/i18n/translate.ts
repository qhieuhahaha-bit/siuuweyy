/** Dịch câu tiếng Việt của giao diện theo từ điển. Khóa là nguyên văn tiếng Việt, {} là chỗ có số hoặc tên thay đổi; bản dịch đổi được thứ tự bằng {1}, {2}. */
const days: Record<string, string> = { "chủ nhật": "Sunday", "thứ hai": "Monday", "thứ ba": "Tuesday", "thứ tư": "Wednesday", "thứ năm": "Thursday", "thứ sáu": "Friday", "thứ bảy": "Saturday" };
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const short = { CN: "Sun", T2: "Mon", T3: "Tue", T4: "Wed", T5: "Thu", T6: "Fri", T7: "Sat" } as Record<string, string>;
const single = /(^|[^\d.,/])1 (words|lessons|days|minutes|sessions|questions|cards|sentences|sets|tasks|turns|letters|parts|weeks|texts|folders)\b/g;

export function translator(dict: Record<string, string>) {
  const patterns = Object.entries(dict).filter(([k]) => k.includes("{}")).map(([k, to]) => {
    const parts = k.split("{}");
    const words = parts.join("").replace(/[^\p{L}]/gu, "").length;
    // Khóa quá ngắn, như "{} từ", chỉ nhận số để không đụng vào nội dung bài học
    const hole = words < 5 && !/[:,]|\{\} ?\{\}|đến|Mở/.test(k) ? "([\\d.,%\\s]*)" : "(.*?)";
    return { re: new RegExp(`^${parts.map((p) => p.replace(/[.*+?^$()[\]{}|\\/]/g, "\\$&")).join(hole)}$`, "su"), to, words, strict: words < 8 && !k.startsWith("Xin chào"), raw: /là từ nào|nghĩa là gì/.test(k) };
  }).sort((a, b) => b.words - a.words);
  const seen = new Map<string, string | null>();

  const number = (s: string) => s.replace(/(?<![\d.,])\d{1,3}(\.\d{3})+(?![\d.,]*\d)/g, (n) => n.replaceAll(".", ","));
  function date(s: string) {
    let m = s.match(/^(chủ nhật|thứ \p{L}+)(?:, (\d+)\/(\d+))?$/iu);
    if (m && days[m[1].toLowerCase()]) return days[m[1].toLowerCase()] + (m[2] ? `, ${months[+m[3] - 1]} ${m[2]}` : "");
    m = s.match(/^tuần từ (\d+)\/(\d+)$/iu);
    if (m) return `Week of ${months[+m[2] - 1]} ${m[1]}`;
    m = s.match(/^tháng (\d+) năm (\d+)$/iu);
    if (m) return `${months[+m[1] - 1]} ${m[2]}`;
    return short[s];
  }
  function find(s: string, depth: number): string | null {
    const exact = dict[s] ?? date(s);
    if (exact !== undefined) return exact;
    if (/^[\d.,\s%]+$/.test(s)) return number(s);
    for (const p of patterns) {
      const m = s.match(p.re);
      if (!m) continue;
      const args = m.slice(1).map((a) => (p.raw || depth > 2 ? a : inner(a, depth + 1)));
      if (p.strict && args.some((a) => /[à-ãè-êìíò-õùúýăđơưạ-ỹ]/u.test(a.toLowerCase()))) continue; // còn chữ Việt chưa dịch được: đây là nội dung, không phải nút
      let i = 0;
      return p.to.replace(/\{(\d?)\}/g, (_, n) => args[n ? +n - 1 : i++] ?? "").replace(single, (_, a, w) => `${a}1 ${w.slice(0, -1)}`);
    }
    return null;
  }
  /** Phần thay đổi trong câu có thể gồm nhiều câu nhỏ ghép lại. */
  function inner(a: string, depth: number) {
    const [, l, core, r] = a.match(/^(\s*)(.*?)(\s*)$/su)!;
    if (!core) return a;
    // “Sang phần từ vựng”: tên mục được viết thường khi nằm giữa câu
    const up = core[0].toUpperCase() + core.slice(1);
    const low = up !== core ? find(up, depth) : null;
    const hit = find(core, depth) ?? find(a, depth) ?? (low && low[0].toLowerCase() + low.slice(1));
    if (hit !== null) return l + hit + r;
    if (!/[.?!] /.test(core)) return a;
    return l + core.split(/(?<=[.?!]) /).map((x) => find(x, depth) ?? x).join(" ") + r;
  }
  return (text: string): string | null => {
    const s = text.replace(/\s+/g, " ").trim();
    if (!s) return null;
    let hit = seen.get(s);
    if (hit === undefined) {
      if (seen.size > 5000) seen.clear();
      hit = s.length > 700 ? null : find(s, 0);
      if (hit === s) hit = null;
      seen.set(s, hit);
    }
    // Giữ khoảng trắng hai đầu để không dính vào chữ bên cạnh
    return hit === null ? null : (/^\s/.test(text) ? " " : "") + hit + (/\s$/.test(text) ? " " : "");
  };
}
