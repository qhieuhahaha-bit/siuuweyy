import Link from "next/link";
import { phases } from "@/lib/phases";

// Một cảnh tiêu biểu cho đích đến của từng giai đoạn
const pictures = ["gioi-thieu-ban-than", "goi-mon-o-quan", "ke-kinh-nghiem", "hoi-nha-tuyen-dung"];

/** Bốn giai đoạn từ nền tảng tới giao tiếp thực tế. */
export function Phases() {
  return (
    <section className="phases" id="bon-giai-doan" aria-labelledby="bon-giai-doan-ten">
      <h2 id="bon-giai-doan-ten">Bốn giai đoạn</h2>
      <p className="lead">Đi nhanh hay chậm là tùy bạn. Làm được phần đích đến thì chuyển sang giai đoạn sau.</p>
      <ol>
        {phases.map((p, i) => (
          <li key={p.id}>
            <div className="phase-pic" aria-hidden="true"><img src={`/tranh/${pictures[i]}.svg`} alt="" width={1200} height={675} loading="lazy" /><span className="phase-no">{p.id}</span></div>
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
