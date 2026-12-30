import { levels, maxLength, scenes, type Turn } from "@/lib/chat";
import { aiReady, say, streamGemini, takeTurn } from "@/lib/gemini";

export const maxDuration = 30;

const rules = `You are helping a Vietnamese beginner practise spoken English through role play.
- Stay in the role. Reply in 1 to 3 short, simple sentences, then ask one easy question.
- Use everyday American English. Do not use markdown, lists or emoji.
- Always write your in-role reply first. Never start with "Sửa câu:" or "Gợi ý:".
- If the learner's last message has a clear grammar or word mistake, then add a new line starting with "Sửa câu:" that gives the corrected sentence and a very short reason in Vietnamese. A correct sentence that could just be more polite, and missing punctuation or capital letters, are not mistakes: do not add that line for them.
- Always end with a new line starting with "Gợi ý:" that gives one short English sentence the learner could say next to answer your question. Write only that sentence, with no quotes and no translation.
- If the learner writes Vietnamese, show how to say it in English, then continue.
- Keep the talk suitable for a classroom. Politely return to the topic if asked for anything else.
- Never ask for personal details such as full name, address, phone number, school or passwords.`;

function readTurns(v: unknown): Turn[] | null {
  if (!Array.isArray(v) || !v.length || v.length > 60) return null;
  const ok = v.every((t) => t && (t.role === "user" || t.role === "model") && typeof t.text === "string" && t.text.trim() && t.text.length <= (t.role === "user" ? maxLength : 2000));
  if (!ok || v.at(-1).role !== "user") return null;
  // Chỉ gửi đoạn gần nhất, và luôn bắt đầu bằng lời người học
  const recent = v.slice(-13) as Turn[];
  return recent.slice(recent.findIndex((t) => t.role === "user"));
}

/** Trang trò chuyện gọi trước một lần để máy chủ thức sẵn, tin nhắn đầu tiên khỏi phải đợi. */
export const GET = () => new Response(null, { status: 204, headers: { "cache-control": "no-store" } });

export async function POST(request: Request) {
  if (!aiReady()) return say("Phần trò chuyện chưa được bật.", 503);
  const body = await request.json().catch(() => null);
  const turns = readTurns(body?.turns);
  const scene = scenes.find((s) => s.id === body?.scene);
  const level = levels.find((l) => l.id === body?.level) ?? levels[1];
  if (!turns || !scene) return say("Tin nhắn chưa hợp lệ. Hãy viết lại ngắn hơn.", 400);

  const left = await takeTurn();
  if (typeof left !== "number") return left;
  const said = body?.lang === "en" ? rules.replace("a very short reason in Vietnamese", "a very short reason in simple English") : rules;
  return streamGemini(
    `${said}\n- ${level.en}\n\nRole: ${scene.en} You already said: "${scene.open}"`,
    turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
    left,
  );
}
