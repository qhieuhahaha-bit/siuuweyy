import "server-only";
import { createClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";
import { weekdayOf } from "./plan";
import { activeDays, streak } from "./streak";
import { supabaseUrl } from "./supabase/config";

const env = (k: string) => (process.env[k] ?? "").trim();
/** Đủ khóa thì mới cho bật nhắc và mới gửi thư. */
export const mailReady = () => ["SUPABASE_SECRET_KEY", "GMAIL_USER", "GMAIL_APP_PASSWORD", "CRON_SECRET"].every(env) && !!supabaseUrl;

const site = "https://giaotiepcungronalhieu.vercel.app";
const VN = 7 * 3600000;
const toDay = (ms: number) => Math.floor((ms + VN) / 86400000);
const safe = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

type Row = { user_id: string; email: string; name: string; lang: string; days: unknown; words: unknown; plan: { finish?: unknown; weekdays?: unknown } | null };

export function letter(lang: string, name: string, run: number) {
  const who = name.replace(/\s+/g, " ").trim().slice(0, 40);
  const en = lang === "en";
  const t = en
    ? { subject: `Keep your ${run}-day streak`, hi: `Hi${who ? ` ${who}` : ""},`, body: `You have a ${run}-day study streak, and you haven't studied yet today. One minute of listening or a few words is enough to keep it.`, go: "Study now", why: "You get this email because you turned on study reminders at RonalHieu English.", off: "Turn reminders off" }
    : { subject: `Giữ chuỗi ${run} ngày học của bạn nhé`, hi: `Chào ${who || "bạn"},`, body: `Bạn đang có chuỗi ${run} ngày học, và hôm nay bạn chưa học. Chỉ cần nghe một phút hoặc ôn vài từ là giữ được chuỗi.`, go: "Học ngay", why: "Bạn nhận thư này vì đã bật nhắc học trên RonalHieu English.", off: "Tắt nhắc học" };
  const off = `${site}/tai-khoan#nhac-hoc`;
  return {
    subject: t.subject,
    text: `${t.hi}\n\n${t.body}\n\n${t.go}: ${site}/tai-khoan\n\n${t.why}\n${t.off}: ${off}`,
    html: `<div style="font:17px/1.6 Arial,sans-serif;color:#0b3640;max-width:480px;margin:auto;padding:24px"><p>${safe(t.hi)}</p><p>${t.body}</p><p style="margin:28px 0"><a href="${site}/tai-khoan" style="background:#00677c;color:#fff;padding:14px 28px;border-radius:99px;text-decoration:none;font-weight:bold">${t.go}</a></p><p style="font-size:14px;color:#48656c">${t.why} <a href="${off}" style="color:#00677c">${t.off}</a></p></div>`,
  };
}

/** Gửi thư cho người đã bật nhắc, đang có chuỗi, hôm nay chưa học và không phải ngày nghỉ. */
export async function sendReminders(at = Date.now()) {
  const db = createClient(supabaseUrl, env("SUPABASE_SECRET_KEY"), { auth: { persistSession: false, autoRefreshToken: false } });
  const port = Number(env("MAIL_PORT")) || 465;
  const mail = nodemailer.createTransport({ host: env("MAIL_HOST") || "smtp.gmail.com", port, secure: port === 465, pool: true, maxConnections: 3, auth: { user: env("GMAIL_USER"), pass: env("GMAIL_APP_PASSWORD").replace(/\s/g, "") }, connectionTimeout: 10000, socketTimeout: 15000 });
  const now = toDay(at);
  const stopAt = Date.now() + 45000; // chừa thời gian trước hạn 60 giây của Vercel
  const count = { checked: 0, sent: 0, failed: 0 };
  let after = "00000000-0000-0000-0000-000000000000";
  try {
    while (Date.now() < stopAt) {
      const { data, error } = await db.rpc("reminder_list", { p_day: now, p_after: after, p_limit: 50 });
      if (error) throw new Error(error.message);
      const rows = data as Row[];
      if (!rows.length) break;
      after = rows[rows.length - 1].user_id;
      await Promise.all(rows.map(async (r) => {
        count.checked++;
        const rest = Array.isArray(r.plan?.weekdays) && r.plan.weekdays.length ? (r.plan.weekdays as number[]) : null;
        const isRest = (d: number) => !!rest && !rest.includes(weekdayOf(d));
        const active = activeDays(r.days, r.words, r.plan?.finish, toDay, now);
        const run = streak(active, now, isRest);
        if (!run || active.has(now) || isRest(now)) return;
        // Ghi nhận trước rồi mới gửi: nếu hai lượt chạy trùng nhau thì chỉ một lượt gửi
        const got = await db.from("study_reminder").update({ sent_day: now }).eq("user_id", r.user_id).lt("sent_day", now).select("user_id");
        if (got.error || !got.data.length) return;
        try {
          await mail.sendMail({ from: { name: "RonalHieu English", address: env("GMAIL_USER") }, to: { name: "", address: r.email }, ...letter(r.lang, r.name, run) });
          count.sent++;
        } catch (e) {
          count.failed++;
          console.error("Thư nhắc học", e instanceof Error ? e.message.slice(0, 200) : "lỗi");
          await db.from("study_reminder").update({ sent_day: 0 }).eq("user_id", r.user_id);
        }
      }));
      if (rows.length < 50) break;
    }
  } finally {
    mail.close();
  }
  return count;
}
