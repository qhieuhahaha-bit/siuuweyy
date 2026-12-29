import { authMessage } from "./auth";
import { supabase } from "./supabase/client";

/** Trả về câu báo lỗi, hoặc null khi đã đăng xuất. */
export async function signOut(): Promise<string | null> {
  const { error } = await supabase()!.auth.signOut({ scope: "local" });
  return error ? authMessage(error) : null;
}
