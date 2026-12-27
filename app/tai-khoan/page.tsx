import type { Metadata } from "next";
import { Account } from "@/components/Account";
import { AuthPage } from "@/components/AuthPage";
import { units } from "@/lib/curriculum";
import { lessons } from "@/lib/lessons";

export const metadata: Metadata = { title: "Tài khoản" };
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const ready = units.flatMap((u) => u.lessons).map((l) => l.slug).filter((s) => lessons[s]);
  return (
    <AuthPage title="Tài khoản">
      <Account ready={ready} saved={(await searchParams).xong === "mat-khau"} />
    </AuthPage>
  );
}
