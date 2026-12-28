// Ghi lib/skill-index.ts: chỉ mã và tên bài luyện kỹ năng, để trang lộ trình không phải tải cả nội dung.
// Chạy lại sau khi thêm bài: npm run muc-luc
import { existsSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";

registerHooks({
  resolve(s, c, next) {
    if (/^\./.test(s) && !/\.\w+$/.test(s) && existsSync(new URL(`${s}.ts`, c.parentURL))) return next(`${s}.ts`, c);
    return next(s, c);
  },
});
const { sounds } = await import("../lib/ipa.ts");
const { grammar } = await import("../lib/grammar.ts");
const { shadows } = await import("../lib/shadowing.ts");
const { dictations } = await import("../lib/dictation.ts");
const { folders } = await import("../lib/library-index.ts");
const { easy } = await import("../lib/library-easy.ts");
const row = (x) => [x.id, x.band, x.title];
// Bài nói dài dùng cho cả shadowing lẫn nghe chép. Lấy lần lượt mỗi thư mục một bài để chủ đề thay đổi luôn.
const lists = folders.map((f) => f[2]);
const long = [...easy, ...Array.from({ length: Math.max(...lists.map((l) => l.length)) }, (_, i) => lists.flatMap((l) => l.slice(i, i + 1))).flat()].map((e) => [e[0], e[1], e[2]]);
const out = { sounds: sounds.map((s) => [s.id, "A1", s.ipa]), grammar: grammar.map(row), shadows: shadows.map(row), dictations: dictations.map(row), long };
writeFileSync(
  new URL("../lib/skill-index.ts", import.meta.url),
  `// Tự sinh bằng "npm run muc-luc", đừng sửa tay.\ntype Row = [id: string, band: string, title: string];\n${Object.entries(out).map(([k, v]) => `export const ${k}: Row[] = [\n${v.map((r) => `  ${JSON.stringify(r)},`).join("\n")}\n];`).join("\n")}\n`,
);
