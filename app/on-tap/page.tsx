import type { Metadata } from "next";
import { Review } from "@/components/Review";

export const metadata: Metadata = { title: "Ôn tập" };
export default function Page() {
  return (
    <div className="wrap simple">
      <h1>Ôn tập</h1>
      <Review />
    </div>
  );
}
