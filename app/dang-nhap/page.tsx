import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthPage } from "@/components/AuthPage";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Đăng nhập" };
const notices: Record<string, string> = {
  huy: "Bạn đã hủy đăng nhập bằng Google.",
  "lien-ket": "Liên kết đã hết hạn hoặc được mở trên trình duyệt khác. Nếu bạn vừa xác nhận email, hãy thử đăng nhập bằng mật khẩu.",
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { tiep, loi } = await searchParams;
  return (
    <AuthPage title="Đăng nhập" lead="Lưu tiến độ và học tiếp trên mọi thiết bị." tab="login" next={safeNext(tiep)}>
      <AuthForm mode="login" next={safeNext(tiep)} notice={typeof loi === "string" ? notices[loi] : undefined} />
    </AuthPage>
  );
}
