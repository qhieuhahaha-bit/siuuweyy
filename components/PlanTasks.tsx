"use client";
import { ArrowsClockwiseIcon, CardsIcon, ChatsCircleIcon, CheckIcon, EarIcon, HeadphonesIcon, MicrophoneIcon, PencilLineIcon, SealQuestionIcon, SpeakerHighIcon, WaveformIcon, type Icon } from "@phosphor-icons/react";
import Link from "next/link";
import type { Stage } from "@/lib/curriculum";
import { dictations, grammar, long, shadows, sounds } from "@/lib/skill-index";
import { EASY, minutesOf, type Task } from "@/lib/plan";
import { setTick, type Plan } from "@/lib/plan-store";
import { wordSets } from "@/lib/vocabulary-index";
import { today, useMemory } from "@/lib/words";
import { WordPeek } from "./DayWords";
import { DoneStar } from "./DoneStar";

const talks = [...shadows, ...long];
const chepBai = [...dictations, ...long];
type View = { icon: Icon; name: string; hint: string; href: string };
const setTitle = (slug: string) => wordSets.find((s) => s.slug === slug)?.title;
const lessonTitle = (stages: Stage[], slug: string) => stages.flatMap((s) => s.units).flatMap((u) => u.lessons).find((l) => l.slug === slug)?.title;

/** Tên việc, cách làm và nơi mở. null: bài hoặc bộ từ này không còn trên web. */
export function viewTask(t: Task, stages: Stage[]): View | null {
  const [kind, slug] = t.split(":");
  if (kind === "o") return { icon: ArrowsClockwiseIcon, name: "Ôn từ đến hạn", hint: "Lật lại những từ sắp quên.", href: "/on-tap" };
  if (kind === "t") return { icon: SealQuestionIcon, name: "Bài kiểm tra 10 câu", hint: "Câu hỏi lấy từ các bài bạn đã học.", href: "/on-tap#kiem-tra" };
  if (kind === "m") return { icon: CardsIcon, name: `Học ${slug} từ mới`, hint: "Xem danh sách, lật thẻ, rồi làm ba phần kiểm tra.", href: "/lo-trinh/tu-hom-nay" };
  if (kind === "z") return { icon: SealQuestionIcon, name: "Kiểm tra lại từ của các buổi vừa rồi", hint: "Tối đa 20 từ, trộn ba kiểu câu hỏi.", href: "/lo-trinh/tu-hom-nay/on-lai" };
  if (kind === "v") return { icon: SealQuestionIcon, name: `Kiểm tra nhanh ${EASY} từ dễ`, hint: "Từ nào biết rồi thì bỏ qua, từ nào sai thì vào lịch học.", href: "/lo-trinh/tu-hom-nay/tu-de" };
  if (kind === "b" || kind === "x") {
    const title = setTitle(slug);
    if (!title) return null;
    return kind === "b"
      ? { icon: CardsIcon, name: `Học bộ từ “${title}”`, hint: "Đọc danh sách một lượt, rồi học bằng thẻ lật.", href: `/tu-vung/${slug}` }
      : { icon: SealQuestionIcon, name: `Kiểm tra lại bộ từ “${title}”`, hint: "Từ nào sai sẽ quay lại mục Ôn tập.", href: `/tu-vung/${slug}#kiem-tra` };
  }
  if (kind === "a") return { icon: ChatsCircleIcon, name: "Nói tiếng Anh 10 phút", hint: "Trò chuyện với AI. Chưa đăng nhập thì tự nói thành tiếng về một chuyện hôm nay, không dùng tiếng Việt.", href: "/giao-tiep-ai" };
  const skill = { i: sounds, g: grammar, h: talks, c: chepBai }[kind];
  if (skill) {
    const name = skill.find((x) => x[0] === slug)?.[2];
    if (!name) return null;
    const views: Record<string, View> = {
      i: { icon: SpeakerHighIcon, name: `Luyện âm /${name}/`, hint: "Xem cách đặt miệng, nghe ba từ mẫu rồi nói theo.", href: `/phat-am?am=${slug}` },
      g: { icon: PencilLineIcon, name: `Ngữ pháp: ${name}`, hint: "Đọc mẫu câu, làm sáu câu hỏi, xếp ba câu.", href: `/ngu-phap/${slug}` },
      h: { icon: WaveformIcon, name: `Shadowing “${name}”`, hint: "Nghe một câu, nói lại, xem mình khác bản mẫu ở đâu.", href: `/shadowing?bai=${slug}` },
      c: { icon: EarIcon, name: `Nghe chép “${name}”`, hint: "Nghe từng đoạn ngắn rồi gõ lại.", href: `/nghe-chep?bai=${slug}` },
    };
    return views[kind];
  }
  const title = lessonTitle(stages, slug);
  if (!title) return null;
  const at = `/bai-hoc/${slug}`;
  const views: Record<string, View> = {
    d: { icon: HeadphonesIcon, name: `Nghe hội thoại “${title}”`, hint: "Nghe cả đoạn một lần, rồi nghe từng câu và nói theo.", href: `${at}#hoi-thoai` },
    w: { icon: CardsIcon, name: `Học từ trong bài “${title}”`, hint: "Lật từng thẻ, đọc to câu ví dụ.", href: `${at}#tu-vung` },
    n: { icon: MicrophoneIcon, name: `Luyện nói bài “${title}”`, hint: "Nghe mẫu, nói vào micro, xem máy nghe ra từ nào.", href: `${at}#luyen-noi` },
    k: { icon: SealQuestionIcon, name: `Trả lời câu hỏi bài “${title}”`, hint: "Làm xong là hoàn thành bài này.", href: `${at}#kiem-tra` },
    r: { icon: HeadphonesIcon, name: `Nghe lại “${title}”`, hint: "Tắt tiếng Việt, xem bạn hiểu được bao nhiêu câu.", href: `${at}#hoi-thoai` },
    s: { icon: MicrophoneIcon, name: `Nói lại “${title}”`, hint: "Ghi âm rồi nghe lại giọng của mình.", href: `/luyen-noi?bai=${slug}` },
    p: { icon: MicrophoneIcon, name: `Đóng vai trong “${title}”`, hint: "Nghe một câu, tự đáp thành tiếng, rồi mới nghe câu đáp.", href: `${at}#hoi-thoai` },
  };
  return views[kind] ?? null;
}
export const dayMinutes = (day: Task[]) => day.reduce((n, t) => n + minutesOf(t), 0);

export function TaskList({ plan, day, stages }: { plan: Plan; day: number; stages: Stage[] }) {
  const memory = useMemory();
  const due = Object.values(memory).filter((m) => m[1] <= today()).length;
  return (
    <ul className="tasks">
      {plan.days[day].map((t, i) => {
        const v = viewTask(t, stages);
        const done = plan.ticks.includes(`${day}.${i}`);
        const name = v?.name ?? "Bài này không còn trên web";
        const hint = !v ? "Bạn đánh dấu xong để đi tiếp." : t !== "o" ? v.hint : due ? `Hôm nay có ${due} từ cần ôn.` : "Chưa có từ nào đến hạn, bạn đánh dấu xong được luôn.";
        const Mark = v?.icon ?? CheckIcon;
        return (
          <li key={t} data-done={done || undefined}>
            {done && <DoneStar />}
            <Mark className="task-icon" aria-hidden />
            <div>
              {v ? <Link href={v.href}>{name}</Link> : <span>{name}</span>}
              <p className="small">{hint}</p>
              {t[0] === "m" && <WordPeek day={day} />}
            </div>
            <span className="task-time">{minutesOf(t)} phút</span>
            <button className="tick-box" role="checkbox" aria-checked={done} aria-label={`Đã xong: ${name}`} onClick={() => setTick(day, i, !done)}><CheckIcon weight="bold" aria-hidden /></button>
          </li>
        );
      })}
    </ul>
  );
}
