import "server-only";
import { NextResponse } from "next/server";
import { authReady } from "./supabase/config";
import { serverClient } from "./supabase/server";

export const say = (error: string, status: number) => NextResponse.json({ error }, { status });
export const aiReady = () => authReady && Boolean(process.env.GEMINI_API_KEY?.trim());

/** Kiểm tra đăng nhập và trừ một lượt trong ngày. Trả về số lượt còn lại, hoặc câu trả lời báo lỗi. */
export async function takeTurn(): Promise<number | NextResponse> {
  const db = await serverClient();
  // Hàm này tự từ chối người chưa đăng nhập, nên không cần hỏi máy chủ thêm một lượt để biết ai đang gọi
  const { data: left, error, status } = await db.rpc("use_ai_turn");
  if (error && (status === 401 || status === 403 || error.code === "42501" || error.code === "P0001")) return say("Hãy đăng nhập lại để dùng AI.", 401);
  if (error) return say("Chưa kiểm tra được số lượt hôm nay. Hãy thử lại sau.", 503);
  if (left < 0) return say("Bạn đã dùng hết lượt AI hôm nay. Mai quay lại nhé.", 429);
  return left;
}

const url = (model: string, action: string) => `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:${action}`;
const headers = () => ({ "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY!.trim() });
const busy = (status: number) => say(status === 429 ? "AI đang quá tải. Hãy đợi một phút rồi thử lại." : "AI chưa trả lời được. Hãy thử lại sau.", 502);

type Part = { text: string } | { inlineData: { mimeType: string; data: string } };
export async function askGemini(system: string, contents: { role: "user" | "model"; parts: Part[] }[], left: number) {
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-flash-latest";
  try {
    const r = await fetch(url(model, "generateContent"), {
      method: "POST",
      headers: headers(),
      signal: AbortSignal.timeout(25000),
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { maxOutputTokens: 2048 } }),
    });
    if (!r.ok) {
      console.error("Gemini", r.status, (await r.text()).slice(0, 300));
      return busy(r.status);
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

/**
 * Mỗi mẫu Gemini tắt phần suy nghĩ một kiểu, và tên "latest" có thể trỏ sang mẫu mới bất cứ lúc nào.
 * Mẫu nào từ chối (400) thì thử kiểu kế tiếp, rồi nhớ kiểu đã được nhận.
 */
const quick = [{ thinkingBudget: 0 }, { thinkingLevel: "minimal" }, { thinkingLevel: "low" }, null];
const accepted = new Map<string, number>();
async function openStream(model: string, system: string, contents: unknown, signal: AbortSignal) {
  for (let i = accepted.get(model) ?? 0; ; i++) {
    const thinkingConfig = quick[i];
    const r = await fetch(url(model, "streamGenerateContent?alt=sse"), {
      method: "POST",
      headers: headers(),
      signal,
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { maxOutputTokens: 2048, ...(thinkingConfig && { thinkingConfig }) } }),
    });
    if (r.ok) accepted.set(model, i);
    if (r.status !== 400 || i >= quick.length - 1) return r;
    await r.body?.cancel();
  }
}

/** Lần lượt trả về từng mẩu chữ trong luồng SSE của Gemini. */
async function* pieces(body: ReadableStream<Uint8Array>) {
  const decoder = new TextDecoder();
  const reader = body.getReader();
  let rest = "";
  for (;;) {
    const { done, value } = await reader.read();
    rest += done ? "\n" : decoder.decode(value, { stream: true });
    const lines = rest.split("\n");
    rest = lines.pop()!;
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const parts: { text?: string; thought?: boolean }[] = JSON.parse(line.slice(5)).candidates?.[0]?.content?.parts ?? [];
      const text = parts.filter((p) => !p.thought).map((p) => p.text ?? "").join("");
      if (text) yield text;
    }
    if (done) return;
  }
}

/** Trả lời dần từng chữ. Lỗi trước chữ đầu tiên vẫn trả về JSON như thường. */
export async function streamGemini(system: string, contents: { role: "user" | "model"; parts: Part[] }[], left: number) {
  // Bản Lite trả lời nhanh nhất. Bản này bận hoặc không còn thì chuyển sang bản thường.
  const models = [...new Set([process.env.GEMINI_MODEL?.trim() || "gemini-flash-lite-latest", "gemini-flash-latest"])];
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 25000);
  try {
    let status = 0;
    for (const model of models) {
      const r = await openStream(model, system, contents, stop.signal);
      status = r.status;
      if (!r.ok || !r.body) {
        console.error("Gemini", model, status, (await r.text()).slice(0, 300));
        continue;
      }
      const text = pieces(r.body);
      const first = await text.next();
      if (first.done) continue;
      const encoder = new TextEncoder();
      const stream = new ReadableStream<Uint8Array>({
        start: (c) => c.enqueue(encoder.encode(first.value)),
        async pull(c) {
          try {
            const { done, value } = await text.next();
            if (!done) return c.enqueue(encoder.encode(value));
            clearTimeout(timer);
            c.close();
          } catch (e) {
            clearTimeout(timer);
            c.error(e);
          }
        },
        cancel() {
          clearTimeout(timer);
          stop.abort();
        },
      });
      return new Response(stream, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store, no-transform", "x-left": String(left) } });
    }
    clearTimeout(timer);
    return status === 200 ? say("AI không trả lời được lần này. Hãy thử lại.", 502) : busy(status);
  } catch {
    clearTimeout(timer);
    return say("AI trả lời quá lâu. Hãy thử lại.", 504);
  }
}
