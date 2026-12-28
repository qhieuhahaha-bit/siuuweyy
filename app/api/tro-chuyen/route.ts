import { NextResponse } from "next/server";
import { levels, maxLength, scenes, type Turn } from "@/lib/chat";
import { authReady } from "@/lib/supabase/config";
import { serverClient } from "@/lib/supabase/server";

export const maxDuration = 30;
const say = (error: string, status: number) => NextResponse.json({ error }, { status });

const rules = `You are helping a Vietnamese beginner practise spoken English through role play.
- Stay in the role. Reply in 1 to 3 short, simple sentences, then ask one easy question.
- Use everyday American English. Do not use markdown, lists or emoji.
- If the learner's last message has a clear English mistake, add a new line starting with "Sửa câu:" that gives the corrected sentence and a very short reason in Vietnamese. If there is no mistake, do not add that line.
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

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || !authReady) return say("Phần trò chuyện chưa được bật.", 503);
  const body = await request.json().catch(() => null);
  const turns = readTurns(body?.turns);
  const scene = scenes.find((s) => s.id === body?.scene);
  const level = levels.find((l) => l.id === body?.level) ?? levels[1];
  if (!turns || !scene) return say("Tin nhắn chưa hợp lệ. Hãy viết lại ngắn hơn.", 400);

  const db = await serverClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return say("Hãy đăng nhập lại để tiếp tục trò chuyện.", 401);
  const { data: left, error } = await db.rpc("use_ai_turn");
  if (error) return say("Chưa kiểm tra được số lượt hôm nay. Hãy thử lại sau.", 503);
  if (left < 0) return say("Bạn đã dùng hết lượt trò chuyện hôm nay. Mai quay lại nhé.", 429);

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-flash-latest";
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `${rules}\n- ${level.en}\n\nRole: ${scene.en} You already said: "${scene.open}"` }] },
        contents: turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
        generationConfig: { maxOutputTokens: 2048 },
      }),
    });
    if (!r.ok) {
      console.error("Gemini", r.status, (await r.text()).slice(0, 300));
      return say(r.status === 429 ? "AI đang quá tải. Hãy đợi một phút rồi thử lại." : "AI chưa trả lời được. Hãy thử lại sau.", 502);
    }
    const data = await r.json();
    const parts: { text?: string; thought?: boolean }[] = data.candidates?.[0]?.content?.parts ?? [];
    const text = parts.filter((p) => !p.thought).map((p) => p.text ?? "").join("").trim();
    if (!text) return say("AI không trả lời câu này. Hãy thử nói cách khác.", 502);
    return NextResponse.json({ text: text.slice(0, 2000), left });
  } catch {
    return say("AI trả lời quá lâu. Hãy thử lại.", 504);
  }
}
