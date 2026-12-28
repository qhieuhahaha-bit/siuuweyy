import "server-only";
import { NextResponse } from "next/server";
import { authReady } from "./supabase/config";
import { serverClient } from "./supabase/server";

export const say = (error: string, status: number) => NextResponse.json({ error }, { status });
export const aiReady = () => authReady && Boolean(process.env.GEMINI_API_KEY?.trim());

/** Kiểm tra đăng nhập và trừ một lượt trong ngày. Trả về số lượt còn lại, hoặc câu trả lời báo lỗi. */
export async function takeTurn(): Promise<number | NextResponse> {
  const db = await serverClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return say("Hãy đăng nhập lại để dùng AI.", 401);
  const { data: left, error } = await db.rpc("use_ai_turn");
  if (error) return say("Chưa kiểm tra được số lượt hôm nay. Hãy thử lại sau.", 503);
  if (left < 0) return say("Bạn đã dùng hết lượt AI hôm nay. Mai quay lại nhé.", 429);
  return left;
}

type Part = { text: string } | { inlineData: { mimeType: string; data: string } };
export async function askGemini(system: string, contents: { role: "user" | "model"; parts: Part[] }[], left: number) {
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-flash-latest";
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY!.trim() },
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { maxOutputTokens: 2048 } }),
    });
    if (!r.ok) {
      console.error("Gemini", r.status, (await r.text()).slice(0, 300));
      return say(r.status === 429 ? "AI đang quá tải. Hãy đợi một phút rồi thử lại." : "AI chưa trả lời được. Hãy thử lại sau.", 502);
    }
    const data = await r.json();
    const parts: { text?: string; thought?: boolean }[] = data.candidates?.[0]?.content?.parts ?? [];
    const text = parts.filter((p) => !p.thought).map((p) => p.text ?? "").join("").trim();
    if (!text) return say("AI không trả lời được lần này. Hãy thử lại.", 502);
    return NextResponse.json({ text: text.slice(0, 2000), left });
  } catch {
    return say("AI trả lời quá lâu. Hãy thử lại.", 504);
  }
}
