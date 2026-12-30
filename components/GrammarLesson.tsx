"use client";
import { ArrowRightIcon, CheckCircleIcon, SpeakerHighIcon, XCircleIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Grammar } from "@/lib/grammar";
import { finishTask } from "@/lib/plan-store";
import { speak, stopSpeaking } from "@/lib/speech";
import { shuffle } from "@/lib/words";
import { Quiz } from "./Lesson";

export function GrammarLesson({ g, next }: { g: Grammar; next?: { href: string; label: string } }) {
  useEffect(() => stopSpeaking, []);
  return (
    <div className="rules grammar">
      <section>
        <div><h2>Mẫu câu</h2></div>
        <dl className="forms">{g.forms.map(([k, v]) => <div key={k}><dt>{k}</dt><dd lang="en">{v}</dd></div>)}</dl>
      </section>
      <section>
        <div><h2>Ví dụ</h2></div>
        <ul>{g.examples.map((e) => (
          <li key={e.en}>
            <button className="mini-disc" aria-label={`Nghe: ${e.en}`} onClick={() => speak([{ id: "np", text: e.en }], 0.9)}><SpeakerHighIcon aria-hidden /></button>
            <p><span className="rule-en" lang="en">{e.en}</span><span className="vi">{e.vi}</span></p>
          </li>
        ))}</ul>
      </section>
      <section>
        <div><h2>Lỗi hay gặp</h2></div>
        <ul className="mistakes">{g.mistakes.map((m) => (
          <li key={m.bad}>
            <p><XCircleIcon weight="fill" aria-label="Sai" /> <s lang="en">{m.bad}</s></p>
            <p><CheckCircleIcon weight="fill" aria-label="Đúng" /> <b lang="en">{m.good}</b></p>
            <p className="vi">{m.why}</p>
          </li>
        ))}</ul>
      </section>
      <section>
        <div><h2>Chọn đáp án</h2></div>
        <Quiz onDone={() => finishTask(`g:${g.id}`)} questions={g.quiz} next={next} back={{ href: "/ngu-phap", label: "Chọn bài khác" }} perfect="Đúng hết. Giờ thử xếp câu ở phần dưới nhé." again="Xem lại phần lỗi hay gặp rồi làm lại một lượt." />
      </section>
      <section>
        <div><h2>Xếp thành câu</h2><p>Bấm từng từ theo đúng thứ tự.</p></div>
        <Build list={g.build} />
      </section>
    </div>
  );
}

const split = (en: string) => en.split(" ");
/** Xếp các từ rời thành câu. Từ đã chọn bấm lại để bỏ ra. */
function Build({ list }: { list: Grammar["build"] }) {
  const [i, setI] = useState(0);
  const [order, setOrder] = useState<number[] | null>(null);
  const [put, setPut] = useState<number[]>([]);
  const title = useRef<HTMLParagraphElement>(null);
  const item = list[i];
  const words = split(item.en);
  // Xáo sau khi trang hiện để máy chủ và trình duyệt vẽ giống nhau
  useEffect(() => {
    const n = split(list[i].en).map((_, k) => k);
    let o = shuffle(n);
    if (o.every((v, k) => v === k)) o = [...o].reverse();
    setOrder(o);
    setPut([]);
  }, [i, list]);
  const full = put.length === words.length;
  const right = full && put.map((k) => words[k]).join(" ") === item.en;
  // Không để lộ từ đầu câu bằng chữ hoa, trừ “I” và tên riêng
  const show = (k: number) => (k === 0 && !/^(I|I'[a-z]+|Hanoi)$/.test(words[0]) ? words[0][0].toLowerCase() + words[0].slice(1) : words[k]).replace(/[.?!]$/, "");
  return (
    <div className="build">
      <p ref={title} tabIndex={-1}><span className="count">Câu {i + 1} trên {list.length}</span><br />{item.vi}</p>
      <div className="build-line" data-right={full ? right : undefined} aria-label="Câu của bạn" role="group">
        {put.length ? put.map((k, n) => <button key={k} className="toggle" lang="en" aria-label={`Bỏ ra: ${show(k)}`} disabled={right} onClick={() => setPut(put.filter((x) => x !== k))}>{n ? show(k) : show(k)[0].toUpperCase() + show(k).slice(1)}</button>) : <span className="small">Câu của bạn hiện ở đây</span>}
      </div>
      <div className="controls">
        {(order ?? []).filter((k) => !put.includes(k)).map((k) => <button key={k} className="toggle" lang="en" onClick={() => setPut([...put, k])}>{show(k)}</button>)}
      </div>
      <div aria-live="polite">{full && <p className="verdict" data-right={right}>{right ? <><CheckCircleIcon weight="fill" aria-hidden /><b lang="en">{item.en}</b></> : <><XCircleIcon weight="fill" aria-hidden /><span>Chưa đúng thứ tự. Bấm vào từ để bỏ ra rồi xếp lại.</span></>}</p>}</div>
      <div className="controls">
        {right && <button className="toggle" onClick={() => speak([{ id: "xep", text: item.en }], 0.9)}><SpeakerHighIcon aria-hidden /> Nghe câu này</button>}
        {right && <button className="btn" onClick={() => { setI((i + 1) % list.length); title.current?.focus(); }}>{i + 1 < list.length ? "Câu tiếp" : "Làm lại từ đầu"} <ArrowRightIcon aria-hidden /></button>}
        {full && !right && <button className="toggle" onClick={() => setPut([])}>Xếp lại</button>}
      </div>
    </div>
  );
}
