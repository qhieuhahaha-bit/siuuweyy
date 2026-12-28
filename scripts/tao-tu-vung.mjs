// Đọc content/tu-vung/*.txt, kiểm tra, rồi tạo public/tu-vung/*.json và lib/vocabulary-index.ts.
// Chạy: npm run tu-vung
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const dir = new URL("content/tu-vung/", root);
const out = new URL("public/tu-vung/", root);
const stages = { "bo-cat": "sand", "nuoc-nong": "shallow", "nuoc-sau": "deep" };
const problems = [];
const seen = new Map();
const index = [];
const data = { sand: [], shallow: [], deep: [] };

const ipa = new Map(
  readFileSync(new URL("phien-am/phien-am.txt", dir), "utf8").trim().split("\n").map((l) => l.split("|")),
);
const slugify = (s) =>
  s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Câu ví dụ phải có chính từ đó hoặc một dạng chia của nó.
const irregular = JSON.parse(readFileSync(new URL("phien-am/dang-chia.json", dir), "utf8"));
const hasWord = (w, ex) => {
  const tokens = ex.toLowerCase().replace(/[’']s\b/g, "").split(/[^a-z']+/);
  const base = w.toLowerCase();
  const stem = base.replace(/(e|y)$/, "");
  return tokens.some((t) => t === base || (irregular[base] ?? []).includes(t) || (t.startsWith(stem) && /^(e|y)?(.?(s|es|ed|d|ing|er|est|ies|ied|ier|iest|'t))?$/.test(t.slice(stem.length))));
};

for (const file of readdirSync(dir).filter((f) => f.endsWith(".txt")).sort((a, b) => parseInt(a) - parseInt(b))) {
  const stage = stages[file.replace(/^\d+-/, "").replace(/(-[a-z])?\.txt$/, "")];
  if (!stage) { problems.push(`${file}: tên file không thuộc chặng nào`); continue; }
  for (const block of readFileSync(new URL(file, dir), "utf8").normalize("NFC").split(/^# /m).slice(1)) {
    const [title, ...rows] = block.trim().split("\n");
    const slug = slugify(title);
    if (index.some((s) => s.slug === slug)) problems.push(`Trùng tên bộ: ${title}`);
    const words = rows.map((row) => {
      const p = row.split("|");
      const [en, vi, ex, exVi] = p;
      if (p.length !== 4 || p.some((x) => !x.trim() || x !== x.trim())) problems.push(`${title}: dòng sai mẫu: ${row}`);
      if (seen.has(en)) problems.push(`${en}: có ở cả “${seen.get(en)}” và “${title}”`);
      seen.set(en, title);
      if (!ipa.get(en)) problems.push(`${en}: thiếu phiên âm`);
      if (ex && !hasWord(en, ex)) problems.push(`${en}: ví dụ không chứa từ: ${ex}`);
      if (ex && !/[.!?]$/.test(ex)) problems.push(`${en}: ví dụ thiếu dấu câu: ${ex}`);
      return [en, ipa.get(en) ?? "", vi, ex, exVi];
    });
    index.push({ slug, title, stage, count: words.length });
    data[stage].push({ slug, title, words });
  }
}
if (problems.length) {
  console.error(problems.join("\n") + `\n${problems.length} lỗi, chưa tạo file.`);
  process.exit(1);
}
mkdirSync(out, { recursive: true });
for (const [stage, sets] of Object.entries(data)) writeFileSync(new URL(`${stage}.json`, out), JSON.stringify(sets));
writeFileSync(
  new URL("lib/vocabulary-index.ts", root),
  `// Tạo tự động bằng "npm run tu-vung". Đừng sửa tay.\nimport type { Stage } from "./curriculum";\n\nexport type WordSet = { slug: string; title: string; stage: Stage["id"]; count: number };\nexport const wordSets: WordSet[] = [\n${index.map((s) => `  ${JSON.stringify(s)},`).join("\n")}\n];\nexport const wordTotal = ${seen.size};\n`,
);
console.log(`${index.length} bộ, ${seen.size} từ: ` + Object.entries(data).map(([k, v]) => `${k} ${v.reduce((n, s) => n + s.words.length, 0)}`).join(", "));
