import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { mailReady, sendReminders } from "@/lib/reminder";

export const dynamic = "force-dynamic";
export const maxDuration = 60;
const hash = (s: string) => createHash("sha256").update(s).digest();

/** Vercel Cron gọi mỗi ngày một lần, lúc 20 giờ Việt Nam (vercel.json). */
export async function GET(request: Request) {
  if (!mailReady()) return NextResponse.json({ error: "Chưa cài khóa gửi thư." }, { status: 503 });
  if (!timingSafeEqual(hash(request.headers.get("authorization") ?? ""), hash(`Bearer ${process.env.CRON_SECRET!.trim()}`))) return NextResponse.json({ error: "Không có quyền." }, { status: 401 });
  try {
    const count = await sendReminders();
    console.log("Nhắc học", count);
    return NextResponse.json(count, { status: count.failed && !count.sent ? 502 : 200 });
  } catch (e) {
    console.error("Nhắc học", e instanceof Error ? e.message.slice(0, 300) : "lỗi");
    return NextResponse.json({ error: "Chưa gửi được thư nhắc." }, { status: 500 });
  }
}
