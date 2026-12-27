import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthPage } from "@/components/AuthPage";

export const metadata: Metadata = { title: "Quên mật khẩu" };
export default function Page() {
  return (
    <AuthPage title="Quên mật khẩu" lead="Nhập email của bạn để nhận liên kết đặt mật khẩu mới.">
      <AuthForm mode="forgot" />
    </AuthPage>
  );
}
