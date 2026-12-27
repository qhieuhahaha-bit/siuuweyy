import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthPage } from "@/components/AuthPage";

export const metadata: Metadata = { title: "Đặt mật khẩu mới" };
export default function Page() {
  return (
    <AuthPage title="Đặt mật khẩu mới">
      <AuthForm mode="reset" />
    </AuthPage>
  );
}
