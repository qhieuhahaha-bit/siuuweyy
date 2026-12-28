import { CheckIcon, StarIcon, WarningIcon } from "@phosphor-icons/react";
import { starsOf, stateOf } from "@/lib/scores";

export function Stars({ value }: { value: number | null }) {
  const n = starsOf(value);
  return <span className="stars" role="img" aria-label={`${n} trên 3 sao`}>{[0, 1, 2].map((i) => <StarIcon key={i} weight={i < n ? "fill" : "regular"} aria-hidden />)}</span>;
}

/** Thẻ thư mục hoặc thẻ bài: xanh khi đạt từ 70%, cam vàng khi dưới 70%, xám khi chưa làm. */
export function ScoreCard({ title, note, value, status, tag, open }: { title: string; note: string; value: number | null; status: string; tag?: string; open: () => void }) {
  const state = stateOf(value);
  return (
    <li>
      <button className="score-card" data-state={state} onClick={open}>
        <span className="score-top">
          <Stars value={value} />
          <span className="score-value">{value === null ? "0%" : `${value}%`}</span>
        </span>
        <b>{state === "good" && <CheckIcon weight="bold" aria-hidden />}{state === "low" && <WarningIcon weight="fill" aria-hidden />}<span>{title}</span></b>
        <span className="score-note">{tag && <span className="level-tag">{tag}</span>}{note}</span>
        <span className="score-status">{status}</span>
      </button>
    </li>
  );
}
