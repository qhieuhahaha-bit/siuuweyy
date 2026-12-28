// Liệt kê các bản thu của hội thoại ngắn (Shadowing, Nghe chép) để chu.py tìm mốc từng chữ. Mỗi dòng: {id, en, src, at?}
import { registerHooks } from "node:module";
registerHooks({ resolve: (id, ctx, next) => next(id.startsWith(".") && !/\.\w+$/.test(id) ? `${id}.ts` : id, ctx) });
const { shadows } = await import("../../lib/shadowing.ts");
const { dictations } = await import("../../lib/dictation.ts");
const { personGender } = await import("../../lib/pictures.ts");
const { castDialogue, clipName, dictationRole, hash, studioVoice } = await import("../../lib/voices.ts");
const seen = new Set();
const add = (id, en, src, at) => {
  const key = `${id} ${src} ${at ?? ""}`;
  if (!seen.has(key)) seen.add(key), console.log(JSON.stringify({ id, en, src, at }));
};
const clip = (en, role) => `/giong/${clipName(en, studioVoice(role))}.mp3`;
for (const s of shadows)
  for (const swap of [0, 1]) {
    const roles = castDialogue(s.lines.map((l) => l.who), (who) => personGender(who, who === s.lines[0].who), hash(s.id) + swap);
    for (const l of s.lines) add(s.id, l.en, clip(l.en, roles[l.who]));
  }
for (const d of dictations) for (const s of d.segments) add(d.id, s.en, s.src ?? clip(s.en, dictationRole(d.voice, d.id)), s.at);
