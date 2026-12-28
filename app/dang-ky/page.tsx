import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { AuthPage } from "@/components/AuthPage";
import { safeNext } from "@/lib/safe-next";

export const metadata: Metadata = { title: "Tạo tài khoản" };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { tiep } = await searchParams;
  return (
    <AuthPage title="Tạo tài khoản" lead="Miễn phí. Những bài bạn đã học trên trình duyệt này sẽ được giữ lại." tab="signup" next={safeNext(tiep)}>
      <AuthForm mode="signup" next={safeNext(tiep)} />
    </AuthPage>
  );
}
