import type { Metadata } from "next";
import { ProfilePage } from "@/components/ProfilePage";

export const metadata: Metadata = { title: "Hồ sơ" };
export default function Page() {
  return <ProfilePage />;
}
