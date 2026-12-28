import Link from "next/link";
import { phases } from "@/lib/phases";

/** Bốn giai đoạn từ nền tảng tới giao tiếp thực tế. */
export function Phases() {
  return (
    <section className="phases wrap" id="bon-giai-doan" aria-labelledby="bon-giai-doan-ten">
      <h2 id="bon-giai-doan-ten">Bốn giai đoạn</h2>
      <p className="lead">Đi nhanh hay chậm là tùy bạn. Làm được phần đích đến thì chuyển sang giai đoạn sau.</p>
      <ol>
        {phases.map((p) => (
          <li key={p.id}>
            <span className="phase-no" aria-hidden>{p.id}</span>
            <div><h3>{p.name}</h3><p>{p.goal}</p><p><b>Đích đến:</b> {p.output}</p></div>
            <div>
              <ul className="phase-learn">{p.learn.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="phase-links">{p.links.map((l) => <Link key={l.label} className="link" href={l.href}>{l.label}</Link>)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
