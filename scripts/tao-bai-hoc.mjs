// Đọc content/bai-hoc/*.txt, kiểm tra, rồi tạo lib/lessons-more.ts, file SQL nạp bài và bản đọc.
// Chạy: npm run bai-hoc
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { stages } from "../lib/curriculum.ts";
import { findProblems } from "../lib/lesson-schema.ts";
import { lessons as builtIn } from "../lib/lessons.ts";

const root = new URL("..", import.meta.url);
const dir = new URL("content/bai-hoc/", root);
const problems = [];
const drafts = new Map();
const columns = { D: 3, T: 1, W: 5, S: 2, Q: 5 };

for (const file of readdirSync(dir).sort()) {
  const text = readFileSync(new URL(file, dir), "utf8").normalize("NFC");
  for (const block of text.split(/^# /m).slice(1)) {
    const [slug, goal, scene, ...rows] = block.trim().split("\n");
    const c = { goal, scene, dialogue: [], tip: "", words: [], speak: [], quiz: [] };
    for (const row of rows) {
      const kind = row[0];
      const p = row.slice(2).split("|");
      if (row[1] !== " " || p.length !== columns[kind]) problems.push(`${slug}: dòng sai mẫu: ${row}`);
      if (kind === "D") c.dialogue.push({ who: p[0], en: p[1], vi: p[2] });
      if (kind === "T") c.tip = p[0];
      if (kind === "W") c.words.push({ en: p[0], ipa: p[1], vi: p[2], ex: p[3], exVi: p[4] });
      if (kind === "S") c.speak.push({ en: p[0], vi: p[1] });
      if (kind === "Q") {
        const options = p.slice(1, 4);
        if (options.filter((o) => o.startsWith("*")).length !== 1) problems.push(`${slug}: cần đúng một đáp án: ${row}`);
        c.quiz.push({
          q: p[0],
          options: options.map((o) => (o.startsWith("*") ? o.slice(1) : o)),
          answer: options.findIndex((o) => o.startsWith("*")),
          why: p[4],
        });
      }
    }
    if (drafts.has(slug)) problems.push(`${slug}: bị trùng`);
    drafts.set(slug, c);
  }
}

const sql = [];
const code = {};
const used = new Set();
const names = ["1-bo-cat", "2-nuoc-nong", "3-nuoc-sau"];
mkdirSync(new URL("docs/duyet-bai/", root), { recursive: true });

stages.forEach((stage, n) => {
  const doc = [`# Bài học: ${stage.name}`, "", "Đáp án đúng được in đậm. Ghi lại tên bài và chỗ cần sửa.", ""];
  for (const unit of stage.units) {
    for (const { slug, title } of unit.lessons) {
      if (builtIn[slug]) continue;
      const c = drafts.get(slug);
      if (!c) {
        problems.push(`${slug}: chưa có bài`);
        continue;
      }
      used.add(slug);
      for (const p of findProblems(title, c)) problems.push(`${slug}: ${p.message}`);
      code[slug] = c;
      const json = JSON.stringify(c);
      if (json.includes("$bai$")) problems.push(`${slug}: có chuỗi không dùng được trong SQL`);
      sql.push(`  ('${slug}', '${unit.slug}', '${title}', 'published', $bai$${json}$bai$)`);

      doc.push(`## ${title}`, "", `Chủ đề: ${unit.title}`, "", `**Mục tiêu:** ${c.goal}`, "", `**Bối cảnh:** ${c.scene}`, "");
      doc.push("### Hội thoại", "", ...c.dialogue.map((l) => `- **${l.who}:** ${l.en}<br>${l.vi}`), "", `**Ghi chú:** ${c.tip}`, "");
      doc.push("### Từ vựng", "", "| Từ | Phiên âm | Nghĩa | Ví dụ |", "| --- | --- | --- | --- |");
      doc.push(...c.words.map((w) => `| ${w.en} | ${w.ipa} | ${w.vi} | ${w.ex}<br>${w.exVi} |`), "");
      doc.push("### Luyện nói", "", ...c.speak.map((s) => `- ${s.en}<br>${s.vi}`), "", "### Kiểm tra", "");
      c.quiz.forEach((q, i) => {
        doc.push(`${i + 1}. ${q.q.replaceAll("_", "\\_")}`);
        doc.push(...q.options.map((o, k) => `   - ${k === q.answer ? `**${o}**` : o}`));
        doc.push(`   - Giải thích: ${q.why}`);
      });
      doc.push("");
    }
  }
  writeFileSync(new URL(`docs/duyet-bai/${names[n]}.md`, root), doc.join("\n"));
});

for (const slug of drafts.keys()) if (!used.has(slug)) problems.push(`${slug}: không có trong lộ trình`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

writeFileSync(
  new URL("supabase/migrations/0003_bai_hoc.sql", root),
  `-- Tạo tự động từ content/bai-hoc bằng "npm run bai-hoc". Đừng sửa tay.
-- Nạp ${sql.length} bài đã duyệt. Bài nào đã có trong cơ sở dữ liệu thì giữ nguyên.
insert into public.lessons (slug, unit_slug, title, status, content) values
${sql.join(",\n")}
on conflict (slug) do nothing;
`,
);
writeFileSync(
  new URL("lib/lessons-more.ts", root),
  `// Tạo tự động từ content/bai-hoc bằng "npm run bai-hoc". Đừng sửa tay.
import type { LessonContent } from "./lessons";

export const moreLessons: Record<string, LessonContent> = ${JSON.stringify(code, null, 1)};
`,
);
console.log(`${sql.length} bài, không có lỗi.`);
