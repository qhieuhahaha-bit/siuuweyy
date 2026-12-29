"use client";
import type { User } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";
import { currentUser, onUser } from "./auth";
import { supabase } from "./supabase/client";

export const texts = ["nickname", "phone", "bio", "tiktok", "facebook", "youtube"] as const;
export type Profile = Record<(typeof texts)[number] | "avatar" | "cover", string>;
/** head: mới có phần cho nút Hồ sơ. off: bảng chưa được tạo (migration 0009). */
type State = { data: Profile; at: "wait" | "head" | "full" | "off" | "error" };

const EMPTY: Profile = { nickname: "", phone: "", bio: "", tiktok: "", facebook: "", youtube: "", avatar: "", cover: "" };
const START: State = { data: EMPTY, at: "wait" };
const keyOf = (id: string) => `ronalhieu:ho-so:${id}`;
let owner: string | undefined;
let state = START;
let watching = false;
const listeners = new Set<() => void>();
const set = (next: State) => {
  state = next;
  listeners.forEach((l) => l());
};
const offline = (code?: string) => code === "PGRST205" || code === "42P01";
const clean = (row: unknown): Profile => {
  const r = (row ?? {}) as Record<string, unknown>;
  return Object.fromEntries(Object.keys(EMPTY).map((k) => [k, typeof r[k] === "string" ? r[k] : ""])) as Profile;
};
// Chỉ nhớ biệt danh và ảnh nhỏ để nút Hồ sơ hiện ngay, không giữ số điện thoại trên máy
function remember(id: string, { nickname, avatar }: Profile) {
  try {
    localStorage.setItem(keyOf(id), JSON.stringify({ nickname, avatar }));
  } catch {
    // Trình duyệt chặn lưu trữ: lần sau tải lại từ máy chủ.
  }
}
function recall(id: string) {
  try {
    return clean(JSON.parse(localStorage.getItem(keyOf(id)) ?? "null"));
  } catch {
    return EMPTY;
  }
}
async function load(full: boolean) {
  const id = owner;
  if (!id) return;
  const { data, error } = await supabase()!.from("profiles").select(full ? "nickname,phone,bio,tiktok,facebook,youtube,avatar,cover" : "nickname,avatar").maybeSingle();
  if (owner !== id || (!full && state.at === "full")) return;
  if (error) return set({ ...state, at: offline(error.code) ? "off" : "error" });
  const next = clean(data);
  remember(id, next);
  set({ data: next, at: full ? "full" : "head" });
}
function follow() {
  const id = currentUser()?.id;
  if (id === owner) return;
  if (owner) try { localStorage.removeItem(keyOf(owner)); } catch { /* như trên */ }
  owner = id;
  set(id ? { data: recall(id), at: "wait" } : START);
  if (id) setTimeout(() => void load(false), 0);
}
function subscribe(l: () => void) {
  listeners.add(l);
  if (!watching) {
    watching = true;
    onUser(follow);
    follow();
  }
  return () => void listeners.delete(l);
}
export const useProfile = () => useSyncExternalStore(subscribe, () => state, () => START);
export const loadProfile = () => load(true);

/** Trả về câu báo lỗi, hoặc null khi đã lưu. */
export async function saveProfile(part: Partial<Profile>): Promise<string | null> {
  const id = owner;
  if (!id) return "Phiên đăng nhập đã hết. Hãy đăng nhập lại.";
  const { error } = await supabase()!.from("profiles").upsert(part, { onConflict: "user_id" });
  if (error) return offline(error.code) ? "Website chưa bật phần lưu hồ sơ. Hãy quay lại sau." : "Chưa lưu được. Kiểm tra mạng rồi thử lại.";
  if (owner === id) {
    const data = { ...state.data, ...part };
    remember(id, data);
    set({ ...state, data });
  }
  return null;
}

/** Tên và ảnh để hiện: ưu tiên phần người học tự đặt, rồi tới tài khoản Google. */
export function faceOf(user: User, p: Profile) {
  const meta = user.user_metadata ?? {};
  const google = typeof meta.avatar_url === "string" && meta.avatar_url.startsWith("https://") ? meta.avatar_url : "";
  const full = typeof meta.full_name === "string" ? meta.full_name.trim() : "";
  return { name: p.nickname || full || (user.email ?? "").split("@")[0] || "Bạn học", photo: p.avatar || google };
}

const homes = {
  tiktok: { hosts: ["tiktok.com"], at: "https://www.tiktok.com/@" },
  facebook: { hosts: ["facebook.com", "fb.com"], at: "https://www.facebook.com/" },
  youtube: { hosts: ["youtube.com", "youtu.be"], at: "https://www.youtube.com/@" },
};
/** Nhận đường dẫn đầy đủ hoặc tên kênh. Trả về null nếu không phải trang đó. */
export function socialLink(kind: keyof typeof homes, raw: string): string | null {
  const v = raw.trim();
  if (!v) return "";
  const { hosts, at } = homes[kind];
  if (/^@?[\w.-]+$/.test(v) && !hosts.some((h) => v.toLowerCase().endsWith(h))) return at + v.replace(/^@/, "");
  try {
    const url = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    if (!hosts.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`)) || url.pathname === "/" || url.port || url.username) return null;
    url.protocol = "https:";
    return url.href.length <= 300 ? url.href : null;
  } catch {
    return null;
  }
}
export const phoneOk = (v: string) => /^(\+?[0-9][0-9 .-]{7,18})?$/.test(v);

/** Cắt giữa ảnh rồi thu nhỏ ngay trên máy, để ảnh gốc và vị trí chụp không rời khỏi máy người học. */
export async function shrink(file: File, width: number, height: number, limit: number): Promise<string> {
  const img = await createImageBitmap(file);
  const k = Math.max(width / img.width, height / img.height);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, width, height);
  pen.imageSmoothingQuality = "high";
  pen.drawImage(img, (width - img.width * k) / 2, (height - img.height * k) / 2, img.width * k, img.height * k);
  img.close();
  for (const q of [0.85, 0.7, 0.5, 0.3]) {
    let out = canvas.toDataURL("image/webp", q);
    if (!out.startsWith("data:image/webp")) out = canvas.toDataURL("image/jpeg", q); // Safari không ghi được WebP
    if (out.length <= limit) return out;
  }
  throw new Error("too big");
}
