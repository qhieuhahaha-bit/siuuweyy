import { bands, type Band } from "@/lib/shadowing";

type Item = { id: string; band: Band; title: string; note: string };
/** Chọn trình độ rồi chọn bài, dùng cho Shadowing và Nghe chép. */
export function BandPicker({ list, at, open }: { list: Item[]; at: Item; open: (id: string) => void }) {
  const band = bands.find((b) => b.id === at.band)!;
  return (
    <div className="shadow-pick">
      <div className="controls" role="group" aria-label="Trình độ">
        {bands.map((b) => <button key={b.id} className="toggle" aria-pressed={b.id === at.band} onClick={() => open(list.find((s) => s.band === b.id)!.id)}>{b.id}</button>)}
        <span className="small">{band.name}. {band.note}</span>
      </div>
      <ul>
        {list.filter((s) => s.band === at.band).map((s) => <li key={s.id}><button aria-pressed={s.id === at.id} onClick={() => open(s.id)}><b>{s.title}</b><small>{s.note}</small></button></li>)}
      </ul>
    </div>
  );
}
