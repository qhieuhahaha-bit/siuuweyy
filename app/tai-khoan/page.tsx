import type { Metadata } from "next";
import { Account } from "@/components/Account";
import { AuthPage } from "@/components/AuthPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Tài khoản" };
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { stages, lessons } = await getContent();
  const ready = stages.flatMap((s) => s.units).flatMap((u) => u.lessons).filter((l) => lessons[l.slug]);
  return (
    <AuthPage title="Tài khoản">
      <Account ready={ready} saved={(await searchParams).xong === "mat-khau"} />
    </AuthPage>
  );
}
