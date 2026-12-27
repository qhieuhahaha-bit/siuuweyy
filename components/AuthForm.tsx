"use client";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { authMessage, useUser } from "@/lib/auth";
import { supabase } from "@/lib/supabase/client";
import { authReady } from "@/lib/supabase/config";

type Mode = "login" | "signup" | "forgot" | "reset";
const labels: Record<Mode, [string, string]> = {
  login: ["Đăng nhập", "Đang đăng nhập"],
  signup: ["Tạo tài khoản", "Đang tạo tài khoản"],
  forgot: ["Gửi liên kết", "Đang gửi"],
  reset: ["Lưu mật khẩu mới", "Đang lưu"],
};
const MIN = 8;

export function AuthForm({ mode, next = "/tai-khoan", notice }: { mode: Mode; next?: string; notice?: string }) {
  const router = useRouter();
  const user = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState<"form" | "google" | null>(null);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [sent, setSent] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const needsEmail = mode !== "reset";
  const needsPassword = mode !== "forgot";
  const suffix = next === "/tai-khoan" ? "" : `?tiep=${encodeURIComponent(next)}`;

  // Đã đăng nhập sẵn thì không cần biểu mẫu nữa
  useEffect(() => {
    if (user && (mode === "login" || mode === "signup")) router.replace(next);
  }, [user, mode, next, router]);

  if (!authReady) return <p className="notice">Website chưa bật đăng nhập. Bạn vẫn học được mọi bài, tiến độ được lưu trên trình duyệt này.</p>;
  if (mode === "reset" && user === undefined) return <p className="lead" role="status">Đang kiểm tra liên kết.</p>;
  if (mode === "reset" && user === null)
    return (
      <>
        <p className="notice">Liên kết đặt lại mật khẩu đã hết hạn hoặc đã được dùng.</p>
        <Link className="btn" href="/quen-mat-khau">Gửi liên kết mới</Link>
      </>
    );
  if (sent)
    return (
      <div role="status" className="auth-sent">
        <p>{mode === "signup"
          ? <>Nếu <b>{email}</b> chưa có tài khoản, bạn sẽ nhận được thư xác nhận. Mở thư trên chính trình duyệt này và bấm liên kết để hoàn tất.</>
          : <>Nếu <b>{email}</b> đã có tài khoản, bạn sẽ nhận được thư đặt lại mật khẩu. Mở thư trên chính trình duyệt này và bấm liên kết.</>}</p>
        <p>Không thấy thư? Kiểm tra mục thư rác.</p>
        <Link className="link" href="/dang-nhap">Về trang đăng nhập</Link>
      </div>
    );

  const callback = (path: string) => `${location.origin}/auth/callback?next=${encodeURIComponent(path)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const found: typeof errors = {};
    if (needsEmail && !/^\S+@\S+\.\S+$/.test(email.trim())) found.email = "Nhập email đầy đủ, ví dụ ten@gmail.com.";
    if (needsPassword && !password) found.password = "Nhập mật khẩu.";
    else if ((mode === "signup" || mode === "reset") && password.length < MIN) found.password = `Mật khẩu cần ít nhất ${MIN} ký tự.`;
    setErrors(found);
    if (found.email) return emailRef.current?.focus();
    if (found.password) return passwordRef.current?.focus();

    setBusy("form");
    const auth = supabase()!.auth;
    const address = email.trim();
    try {
      if (mode === "login") {
        const { error } = await auth.signInWithPassword({ email: address, password });
        if (error) throw error;
        return router.replace(next);
      }
      if (mode === "signup") {
        const { data, error } = await auth.signUp({ email: address, password, options: { emailRedirectTo: callback(next) } });
        if (error) throw error;
        if (data.session) return router.replace(next);
        setSent(true);
      }
      if (mode === "forgot") {
        const { error } = await auth.resetPasswordForEmail(address, { redirectTo: callback("/dat-lai-mat-khau") });
        if (error) throw error;
        setSent(true);
      }
      if (mode === "reset") {
        const { error } = await auth.updateUser({ password });
        if (error) throw error;
        return router.replace("/tai-khoan?xong=mat-khau");
      }
    } catch (error) {
      setErrors({ form: authMessage(error as { code?: string; name?: string }) });
    }
    setBusy(null);
  }

  async function google() {
    setBusy("google");
    setErrors({});
    const { error } = await supabase()!.auth.signInWithOAuth({ provider: "google", options: { redirectTo: callback(next) } });
    if (error) {
      setErrors({ form: authMessage(error) });
      setBusy(null);
    }
  }

  return (
    <>
      {notice && !errors.form && <p className="notice" role="status">{notice}</p>}
      <div role="alert">{errors.form && <p className="notice notice-error">{errors.form}</p>}</div>
      {(mode === "login" || mode === "signup") && (
        <>
          <button type="button" className="google" onClick={google} disabled={busy !== null}>
            <GoogleMark /> {busy === "google" ? "Đang mở Google" : "Tiếp tục với Google"}
          </button>
          <p className="or">hoặc dùng email</p>
        </>
      )}
      <form className="form" onSubmit={submit} noValidate>
        {needsEmail && (
          <div className="field">
            <label htmlFor="email">Email</label>
            <input ref={emailRef} id="email" name="email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
          </div>
        )}
        {needsPassword && (
          <div className="field">
            <label htmlFor="password">{mode === "reset" ? "Mật khẩu mới" : "Mật khẩu"}</label>
            <div className="password">
              <input ref={passwordRef} id="password" name="password" type={show ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "password-error" : mode === "login" ? undefined : "password-hint"} />
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}>
                {show ? <EyeSlashIcon aria-hidden /> : <EyeIcon aria-hidden />}
              </button>
            </div>
            {errors.password ? <p className="field-error" id="password-error">{errors.password}</p>
              : mode !== "login" && <p className="small" id="password-hint">Ít nhất {MIN} ký tự.</p>}
          </div>
        )}
        <button className="btn" disabled={busy !== null}>{labels[mode][busy === "form" ? 1 : 0]}</button>
      </form>
      {mode === "login" && (
        <div className="auth-links">
          <Link className="link" href={`/dang-ky${suffix}`}>Tạo tài khoản mới</Link>
          <Link className="link" href="/quen-mat-khau">Quên mật khẩu</Link>
        </div>
      )}
      {mode === "signup" && <Link className="link" href={`/dang-nhap${suffix}`}>Đã có tài khoản? Đăng nhập</Link>}
      {mode === "forgot" && <Link className="link" href="/dang-nhap">Về trang đăng nhập</Link>}
    </>
  );
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}
