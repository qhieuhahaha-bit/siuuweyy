import type { Metadata } from "next";
import { Account } from "@/components/Account";
import { getContent } from "@/lib/content";
import { mailReady } from "@/lib/reminder";

export const metadata: Metadata = { title: "Việc học của bạn" };
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { stages, lessons } = await getContent();
  const ready = stages.map((s) => ({ ...s, units: s.units.map((u) => ({ ...u, lessons: u.lessons.filter((l) => lessons[l.slug]) })) }));
  return (
    <div className="wrap simple profile">
      <h1>Việc học của bạn</h1>
      <Account stages={ready} saved={(await searchParams).xong === "mat-khau"} mail={mailReady()} />
    </div>
  );
}
