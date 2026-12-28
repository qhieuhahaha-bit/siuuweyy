// Liệt kê mọi câu tiếng Anh cần thu giọng, dùng đúng cách chọn giọng của trang web. In ra JSON, mỗi dòng một câu.
// Chạy: npm run -s giong-doc > cau.jsonl, rồi: python scripts/giong-doc/doc.py cau.jsonl
import { readdirSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
registerHooks({ resolve: (id, ctx, next) => next(id.startsWith(".") && !/\.\w+$/.test(id) ? `${id}.ts` : id, ctx) });
const { lessons } = await import("../../lib/lessons.ts");
const { moreLessons } = await import("../../lib/lessons-more.ts");
const { greeting } = await import("../../lib/greeting.ts");
const { scenes } = await import("../../lib/chat.ts");
const { ruleText, soundText, sounds } = await import("../../lib/ipa.ts");
const { allLinking, allMelody, pairsOf, wordsOf } = await import("../../lib/ipa-drill.ts");
const { bands, shadows } = await import("../../lib/shadowing.ts");
const { shadowWords } = await import("../../lib/shadow-words.ts");
const { placement } = await import("../../lib/plan.ts");
const { grammar } = await import("../../lib/grammar.ts");
const { dictations } = await import("../../lib/dictation.ts");
const { dictationWords } = await import("../../lib/dictation-words.ts");
const { personGender, pictureOf } = await import("../../lib/pictures.ts");
const { castDialogue, clipName, dictationRole, hash, roleFor, softRole, speakRole, studioVoice, wordText } = await import("../../lib/voices.ts");

const out = new Map();
const add = (text, role, speed, up) => {
  const voice = studioVoice(role);
  const file = clipName(text, voice);
  const old = out.get(file);
  if (old && (old.text !== text || old.voice !== voice)) throw new Error(`Trùng tên tệp: ${old.text} | ${text}`);
  if (!old) out.set(file, { file, voice, speed: +(speed * (role.gender === "m" ? 0.94 : 1)).toFixed(3), text, ...(up && { up }) }); // giọng nam vốn đọc nhanh hơn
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
for (const w of sounds.flatMap((x) => [...wordsOf(x).map((v) => v.show), ...pairsOf(x).flat()])) add(soundText(w), softRole, 0.85);
for (const r of [...allLinking, ...allMelody]) for (const e of r.examples) add(ruleText(e.show), roleFor(ruleText(e.show)), 0.9, e.show.includes("↗"));
for (const x of shadows) {
  const speed = bands.find((b) => b.id === x.band).speed;
  for (const swap of [0, 1]) {
    const roles = castDialogue(x.lines.map((l) => l.who), (who) => personGender(who, who === x.lines[0].who), hash(x.id) + swap);
    for (const l of x.lines) add(l.en, roles[l.who], speed);
  }
  for (const w of shadowWords[x.id] ?? []) add(wordText(w), roleFor(wordText(w)), 0.88);
}
for (const g of grammar) for (const e of [...g.examples, ...g.build]) add(e.en, roleFor(e.en), 0.9);
for (const d of dictations) {
  const speed = bands.find((b) => b.id === d.band).speed;
  for (const s of d.segments) if (!s.src) add(s.en, dictationRole(d.voice, d.id), speed);
  for (const w of dictationWords[d.id] ?? []) add(wordText(w), roleFor(wordText(w)), 0.88);
}
for (const p of placement) if (p.hear) add(p.hear, softRole, 0.95);
const long = new URL("../../public/bai-nghe/", import.meta.url);
for (const f of readdirSync(long).filter((f) => f.endsWith(".json")))
  for (const [, , en, , marks] of JSON.parse(readFileSync(new URL(f, long), "utf8")).s ?? [])
    en.split(/\s+/).filter(Boolean).forEach((w, n) => {
      const t = w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
      if (t && marks?.[2 * n] < 0) add(`${t}.`, softRole, 0.85); // như loneWord trong lib/speech.ts
    });
const dir = new URL("../../public/tu-vung/", import.meta.url);
for (const f of readdirSync(dir))
  for (const s of [JSON.parse(readFileSync(new URL(f, dir), "utf8"))].flat().filter((s) => s.words)) // thư mục còn có tệp mốc thời gian
    for (const [en, , , ex] of s.words) add(wordText({ en, ex }), roleFor(wordText({ en, ex })), 0.88);
for (const x of out.values()) console.log(JSON.stringify(x));
