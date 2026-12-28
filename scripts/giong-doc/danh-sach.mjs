// Liệt kê mọi câu tiếng Anh cần thu giọng, dùng đúng cách chọn giọng của trang web. In ra JSON, mỗi dòng một câu.
// Chạy: npm run -s giong-doc > cau.jsonl, rồi: python scripts/giong-doc/doc.py cau.jsonl
import { readdirSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
registerHooks({ resolve: (id, ctx, next) => next(id.startsWith(".") && !/\.\w+$/.test(id) ? `${id}.ts` : id, ctx) });
const { lessons } = await import("../../lib/lessons.ts");
const { moreLessons } = await import("../../lib/lessons-more.ts");
const { greeting } = await import("../../lib/greeting.ts");
const { scenes } = await import("../../lib/chat.ts");
const { personGender, pictureOf } = await import("../../lib/pictures.ts");
const { castDialogue, clipName, hash, roleFor, softRole, speakRole, studioVoice, wordText } = await import("../../lib/voices.ts");

const out = new Map();
const add = (text, role, speed) => {
  const voice = studioVoice(role);
  const file = clipName(text, voice);
  const old = out.get(file);
  if (old && (old.text !== text || old.voice !== voice)) throw new Error(`Trùng tên tệp: ${old.text} | ${text}`);
  if (!old) out.set(file, { file, voice, speed: +(speed * (role.gender === "m" ? 0.94 : 1)).toFixed(3), text }); // giọng nam vốn đọc nhanh hơn
};
for (const g of greeting) add(g, softRole, 0.95);
for (const s of scenes) add(s.open, roleFor(s.id), 0.92);
for (const [slug, c] of Object.entries({ ...lessons, ...moreLessons })) {
  for (const swap of [0, 1]) {
    const roles = castDialogue(c.dialogue.map((l) => l.who), (who) => personGender(who, who === c.dialogue[0].who), hash(slug) + swap);
    for (const l of c.dialogue) add(l.en, roles[l.who], 0.9);
  }
  c.speak.forEach((l, i) => add(l.en, speakRole(i), 0.92));
  for (const w of c.words) add(wordText(w), roleFor(wordText(w)), 0.88);
  const pic = pictureOf(slug);
  if (pic) add(pic.en, roleFor(pic.en), 0.88);
}
const dir = new URL("../../public/tu-vung/", import.meta.url);
for (const f of readdirSync(dir))
  for (const s of JSON.parse(readFileSync(new URL(f, dir), "utf8")))
    for (const [en, , , ex] of s.words) add(wordText({ en, ex }), roleFor(wordText({ en, ex })), 0.88);
for (const x of out.values()) console.log(JSON.stringify(x));
