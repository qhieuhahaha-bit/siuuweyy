"use client";
import type { User } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";
import { supabase } from "./supabase/client";
import { authReady } from "./supabase/config";

/** undefined: đang kiểm tra. null: chưa đăng nhập. */
let user: User | null | undefined = authReady ? undefined : null;
let started = false;
const listeners = new Set<() => void>();

export function onUser(listener: () => void) {
  listeners.add(listener);
  if (!started) {
    started = true;
    supabase()?.auth.onAuthStateChange((_event, session) => {
      const next = session?.user ?? null;
      if (user !== undefined && user?.id === next?.id) return;
      user = next;
      listeners.forEach((l) => l());
    });
  }
  return () => void listeners.delete(listener);
}
export const currentUser = () => user;
export const useUser = () => useSyncExternalStore(onUser, currentUser, () => undefined);

const messages: Record<string, string> = {
  invalid_credentials: "Email hoặc mật khẩu chưa đúng. Hãy kiểm tra lại, hoặc đặt mật khẩu mới.",
  email_not_confirmed: "Email này chưa được xác nhận. Mở thư xác nhận trong hộp thư, kể cả mục thư rác.",
  user_already_exists: "Email này đã có tài khoản. Hãy đăng nhập.",
  email_exists: "Email này đã có tài khoản. Hãy đăng nhập.",
  weak_password: "Mật khẩu này quá dễ đoán. Hãy dùng mật khẩu dài hơn, có cả chữ và số.",
  same_password: "Mật khẩu mới phải khác mật khẩu cũ.",
  email_address_invalid: "Địa chỉ email này không dùng được. Hãy thử email khác.",
  email_address_not_authorized: "Website chưa gửi được email tới địa chỉ này. Hãy đăng nhập bằng Google.",
  over_email_send_rate_limit: "Đã gửi quá nhiều email. Hãy đợi một lúc rồi thử lại.",
  over_request_rate_limit: "Bạn thử quá nhiều lần. Hãy đợi vài phút rồi thử lại.",
  signup_disabled: "Website đang tạm ngừng nhận tài khoản mới.",
  session_not_found: "Phiên đăng nhập đã hết. Hãy đăng nhập lại.",
};
export function authMessage(error: { code?: string; name?: string }) {
  if (error.code && messages[error.code]) return messages[error.code];
  if (error.name === "AuthRetryableFetchError") return "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.";
  return "Chưa thực hiện được. Hãy thử lại sau ít phút.";
}
