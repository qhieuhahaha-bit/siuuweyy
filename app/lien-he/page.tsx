import type { Metadata } from "next";
import { ContactCard } from "@/components/ContactCard";

export const metadata: Metadata = { title: "Liên hệ", description: "Cách liên hệ với người phụ trách RonalHieu English." };
export default function Page() {
  return (
    <div className="wrap simple contact">
      <h1>Liên hệ</h1>
      <p className="lead">Bạn cần hỗ trợ, muốn báo lỗi hay góp ý bài học? Hãy viết cho người phụ trách website.</p>
      <ContactCard />
    </div>
  );
}
