import "server-only";
import { redirect } from "next/navigation";
import { authReady } from "./supabase/config";
import { serverClient } from "./supabase/server";

/** Trả về kết nối của quản trị viên, hoặc null. Cơ sở dữ liệu cũng tự kiểm tra quyền lần nữa (RLS). */
export async function adminClient() {
  if (!authReady) return null;
  const db = await serverClient();
  const { data } = await db.auth.getUser();
  if (!data.user) return null;
  const { data: ok } = await db.rpc("is_admin");
  return ok === true ? db : null;
}

/** Dùng cho trang: chưa đăng nhập thì chuyển tới trang đăng nhập. */
export async function adminPage(path: string) {
  if (!authReady) return null;
  const db = await serverClient();
  const { data } = await db.auth.getUser();
  if (!data.user) redirect(`/dang-nhap?tiep=${encodeURIComponent(path)}`);
  const { data: ok } = await db.rpc("is_admin");
  return ok === true ? db : null;
}
