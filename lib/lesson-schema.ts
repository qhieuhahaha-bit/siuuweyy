import type { LessonContent } from "./lessons";

export const OPTIONS = 3;
export const emptyLine = { who: "", en: "", vi: "" };
export const emptyWord = { en: "", ipa: "", vi: "", ex: "", exVi: "" };
export const emptySpeak = { en: "", vi: "" };
export const emptyQuestion = { q: "", options: ["", "", ""], answer: 0, why: "" };
export const emptyContent: LessonContent = {
  goal: "", scene: "", dialogue: [emptyLine, emptyLine], tip: "", words: [emptyWord], speak: [emptySpeak], quiz: [emptyQuestion],
};

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj => (v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});
const text = (v: unknown) => (typeof v === "string" ? v.normalize("NFC").trim().slice(0, 600) : "");
const list = <T,>(v: unknown, map: (o: Obj) => T) => (Array.isArray(v) ? v.slice(0, 40).map((x) => map(obj(x))) : []);

/** Đưa dữ liệu bất kỳ về đúng hình dạng của một bài học. */
export function cleanContent(input: unknown): LessonContent {
  const c = obj(input);
  return {
    goal: text(c.goal),
    scene: text(c.scene),
    tip: text(c.tip),
    dialogue: list(c.dialogue, (o) => ({ who: text(o.who), en: text(o.en), vi: text(o.vi) })),
    words: list(c.words, (o) => ({ en: text(o.en), ipa: text(o.ipa), vi: text(o.vi), ex: text(o.ex), exVi: text(o.exVi) })),
    speak: list(c.speak, (o) => ({ en: text(o.en), vi: text(o.vi) })),
    quiz: list(c.quiz, (o) => {
      const options = Array.isArray(o.options) ? o.options : [];
      return {
        q: text(o.q),
        options: Array.from({ length: OPTIONS }, (_, i) => text(options[i])),
        answer: Number.isInteger(o.answer) && (o.answer as number) >= 0 && (o.answer as number) < OPTIONS ? (o.answer as number) : 0,
        why: text(o.why),
      };
    }),
  };
}

export type Problem = { path: string; message: string };

/** Những gì còn thiếu để đăng được bài. path trùng với id của ô nhập. */
export function findProblems(title: string, c: LessonContent): Problem[] {
  const out: Problem[] = [];
  const need = (value: string, path: string, message: string) => void (value.trim() || out.push({ path, message }));
  need(title, "title", "Nhập tên bài.");
  need(c.goal, "goal", "Nhập mục tiêu.");
  need(c.scene, "scene", "Nhập bối cảnh.");
  if (c.dialogue.length < 2) out.push({ path: "add-dialogue", message: "Hội thoại cần ít nhất 2 câu." });
  c.dialogue.forEach((l, i) => {
    need(l.who, `dialogue.${i}.who`, `Hội thoại, câu ${i + 1}: nhập người nói.`);
    need(l.en, `dialogue.${i}.en`, `Hội thoại, câu ${i + 1}: nhập tiếng Anh.`);
    need(l.vi, `dialogue.${i}.vi`, `Hội thoại, câu ${i + 1}: nhập tiếng Việt.`);
  });
  need(c.tip, "tip", "Nhập ghi chú cách dùng.");
  if (!c.words.length) out.push({ path: "add-words", message: "Cần ít nhất 1 từ vựng." });
  c.words.forEach((w, i) => {
    need(w.en, `words.${i}.en`, `Từ vựng ${i + 1}: nhập từ tiếng Anh.`);
    need(w.vi, `words.${i}.vi`, `Từ vựng ${i + 1}: nhập nghĩa.`);
    need(w.ex, `words.${i}.ex`, `Từ vựng ${i + 1}: nhập câu ví dụ.`);
    need(w.exVi, `words.${i}.exVi`, `Từ vựng ${i + 1}: nhập nghĩa câu ví dụ.`);
  });
  if (!c.speak.length) out.push({ path: "add-speak", message: "Cần ít nhất 1 câu luyện nói." });
  c.speak.forEach((s, i) => {
    need(s.en, `speak.${i}.en`, `Luyện nói, câu ${i + 1}: nhập tiếng Anh.`);
    need(s.vi, `speak.${i}.vi`, `Luyện nói, câu ${i + 1}: nhập tiếng Việt.`);
  });
  if (!c.quiz.length) out.push({ path: "add-quiz", message: "Cần ít nhất 1 câu kiểm tra." });
  c.quiz.forEach((q, i) => {
    need(q.q, `quiz.${i}.q`, `Kiểm tra, câu ${i + 1}: nhập câu hỏi.`);
    q.options.forEach((o, n) => {
      need(o, `quiz.${i}.options.${n}`, `Kiểm tra, câu ${i + 1}: nhập lựa chọn ${n + 1}.`);
      if (o.trim() && q.options.findIndex((x) => x.trim() === o.trim()) < n)
        out.push({ path: `quiz.${i}.options.${n}`, message: `Kiểm tra, câu ${i + 1}: lựa chọn ${n + 1} bị trùng.` });
    });
    need(q.why, `quiz.${i}.why`, `Kiểm tra, câu ${i + 1}: nhập lời giải thích.`);
  });
  return out;
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");
