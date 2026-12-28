import { ArrowRightIcon, ChatsCircleIcon, EarIcon, MicrophoneIcon, PencilLineIcon, SpeakerHighIcon, WaveformIcon } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { practices } from "@/lib/practice";
import { Scene } from "@/components/Scene";

export const metadata: Metadata = { title: "Luyện tập", description: "Phát âm IPA, shadowing, nghe chép chính tả, ngữ pháp và nói chuyện với AI." };
const icons = [SpeakerHighIcon, WaveformIcon, EarIcon, PencilLineIcon, MicrophoneIcon, ChatsCircleIcon];
const all = [...practices, { href: "/giao-tiep-ai", name: "Giao tiếp với AI", text: "Trò chuyện theo tình huống, AI trả lời và sửa câu." }];
export default function Page() {
  return (
    <div className="wrap simple sea">
      <Scene art="luyen-tap">
        <h1>Luyện tập</h1>
      </Scene>
      <p className="lead">Chọn kỹ năng bạn thấy yếu nhất hôm nay. Mỗi phần có bài từ A1 đến C1 hoặc theo chủ đề.</p>
      <ul className="practice-list">
        {all.map((p, i) => {
          const Icon = icons[i];
          return <li key={p.href}><Link href={p.href}><Icon aria-hidden /><span><b>{p.name}</b><small>{p.text}</small></span><ArrowRightIcon aria-hidden /></Link></li>;
        })}
      </ul>
    </div>
  );
}
