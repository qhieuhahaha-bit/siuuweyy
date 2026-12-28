"use client";
import { ArrowRightIcon, MicrophoneIcon, SpeakerHighIcon, StopIcon } from "@phosphor-icons/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { linking, melody, plain, ruleText, soundGroups, sounds, soundText, type Rule, type Sound } from "@/lib/ipa";
import { listen, useCanListen, type Recognition } from "@/lib/listen";
import { finishTask } from "@/lib/plan-store";
import { speak, stopSpeaking, toWords } from "@/lib/speech";
import { softRole } from "@/lib/voices";

const tabs = ["Bảng âm", "Nối âm", "Nhấn và ngữ điệu"];
const hear = (w: string) => speak([{ id: "am", text: soundText(w), as: softRole }], 0.85);
const mark = (t: string) => t.split("*").map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));

export function PhatAm() {
  const [tab, setTab] = useState(0);
  const wanted = useSearchParams().get("am");
  const [id, setId] = useState(sounds.find((s) => s.id === wanted)?.id ?? sounds[0].id);
  const panel = useRef<HTMLHeadingElement>(null);
  useEffect(() => stopSpeaking, []);
  const at = sounds.findIndex((s) => s.id === id);
  const open = (s: Sound) => {
    stopSpeaking();
    setId(s.id);
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true });
      if (matchMedia("(max-width: 899px)").matches) panel.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  };
  return (
    <>
      <div className="controls" role="group" aria-label="Nội dung phát âm">
        {tabs.map((t, i) => <button key={t} className="toggle" aria-pressed={i === tab} onClick={() => { stopSpeaking(); setTab(i); }}>{t}</button>)}
      </div>
      {tab === 0 && (
        <div className="sound-room">
          <div className="sound-chart">
            {soundGroups.map((g) => (
              <section key={g.id} aria-labelledby={g.id}>
                <h2 id={g.id}>{g.title}</h2>
                <ul>
                  {g.sounds.map((s) => (
                    <li key={s.id}>
                      <button aria-pressed={s.id === id} onClick={() => open(s)}><span className="ipa">{s.ipa}</span><small lang="en">{plain(s.words[0])}</small></button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <SoundPanel key={id} s={sounds[at]} title={panel} next={() => finishTask(`i:${id}`) ?? open(sounds[(at + 1) % sounds.length])} />
        </div>
      )}
      {tab === 1 && <Rules intro="Khi nói cả câu, người bản xứ nối các từ lại với nhau. Biết các chỗ nối này, bạn nghe dễ hơn và nói trôi hơn. Dấu ‿ là chỗ nối." rules={linking} />}
      {tab === 2 && <Rules intro="Tiếng Việt có thanh cho từng tiếng, còn tiếng Anh lên xuống theo cả câu. Phần in đậm là chỗ nhấn, mũi tên là hướng giọng ở cuối câu." rules={melody} />}
    </>
  );
}

function SoundPanel({ s, title, next }: { s: Sound; title: React.RefObject<HTMLHeadingElement | null>; next: () => void }) {
  return (
    <section className="sound-panel" aria-labelledby="am-dang-hoc">
      <h2 id="am-dang-hoc" className="ipa" ref={title} tabIndex={-1}>/{s.ipa}/</h2>
      <p>{s.how}</p>
      <p><b>Người Việt hay sai:</b> {s.trap}</p>
      <ul className="sound-words">
        {s.words.map((w) => <SayWord key={w} w={w} />)}
      </ul>
      {s.pair && <Pair pair={s.pair} />}
      <button className="btn" onClick={next}>Âm tiếp theo <ArrowRightIcon aria-hidden /></button>
    </section>
  );
}

function SayWord({ w }: { w: string }) {
  const can = useCanListen();
  const [on, setOn] = useState(false);
  const [note, setNote] = useState("");
  const rec = useRef<Recognition | null>(null);
  useEffect(() => () => rec.current?.abort(), []);
  const word = plain(w);
  const say = () => {
    if (on) return rec.current?.stop();
    setNote("");
    rec.current = listen({
      text: (t) => setNote(toWords(t).includes(word.toLowerCase()) ? "Máy nghe đúng từ này." : `Máy nghe thành “${t}”. Nghe mẫu rồi thử lại.`),
      error: setNote,
      end: () => setOn(false),
    });
    setOn(Boolean(rec.current));
  };
  return (
    <li>
      <button className="mini-disc" aria-label={`Nghe: ${word}`} onClick={() => hear(w)}><SpeakerHighIcon aria-hidden /></button>
      <span className="sound-word" lang="en">{mark(w)}</span>
      {can && <button className="toggle" aria-pressed={on} aria-label={on ? "Dừng nghe" : `Nói thử: ${word}`} onClick={say}>{on ? <StopIcon weight="fill" aria-hidden /> : <MicrophoneIcon aria-hidden />} {on ? "Đang nghe" : "Nói thử"}</button>}
      <p className="small" aria-live="polite">{note}</p>
    </li>
  );
}

/** Nghe một trong hai từ dễ nhầm rồi chọn. */
function Pair({ pair }: { pair: [string, string] }) {
  const [ask, setAsk] = useState<number | null>(null);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState([0, 0]);
  const play = () => {
    const n = pick === null && ask !== null ? ask : Math.random() < 0.5 ? 0 : 1; // chưa trả lời thì nghe lại đúng từ cũ
    setAsk(n);
    setPick(null);
    hear(pair[n]);
  };
  const answer = (i: number) => {
    if (ask === null || pick !== null) return;
    setPick(i);
    setScore(([r, t]) => [r + Number(i === ask), t + 1]);
  };
  return (
    <div className="pair">
      <h3>Nghe và chọn từ đúng</h3>
      <div className="controls">
        <button className="btn" onClick={play}><SpeakerHighIcon weight="fill" aria-hidden /> {ask === null ? "Nghe một từ" : pick === null ? "Nghe lại" : "Nghe từ khác"}</button>
        {pair.map((w, i) => (
          <button key={w} className="toggle" lang="en" disabled={ask === null} aria-pressed={pick === i} onClick={() => answer(i)}>{w}</button>
        ))}
      </div>
      <p aria-live="polite">{pick === null ? (ask === null ? "Hai từ chỉ khác nhau một âm." : "Bạn vừa nghe từ nào?") : pick === ask ? `Đúng, đó là “${pair[ask!]}”.` : `Chưa đúng, đó là “${pair[ask!]}”.`}{score[1] > 1 && ` Đúng ${score[0]} trên ${score[1]} lần.`}</p>
    </div>
  );
}

function Rules({ intro, rules }: { intro: string; rules: Rule[] }) {
  return (
    <div className="rules">
      <p className="lead">{intro}</p>
      {rules.map((r) => (
        <section key={r.id}>
          <div><h2>{r.title}</h2><p>{r.how}</p></div>
          <ul>
            {r.examples.map((e) => (
              <li key={e.show}>
                <button className="mini-disc" aria-label={`Nghe: ${ruleText(e.show)}`} onClick={() => speak([{ id: "quy-tac", text: ruleText(e.show) }], 0.9)}><SpeakerHighIcon aria-hidden /></button>
                <p><span className="rule-en" lang="en">{mark(e.show)}</span><span className="vi">{e.vi}</span></p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
