"use client";
import { ArrowRightIcon, MicrophoneIcon, SpeakerHighIcon, StopIcon, YoutubeLogoIcon } from "@phosphor-icons/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { plain, ruleText, soundGroups, sounds, soundText, type Rule, type Sound } from "@/lib/ipa";
import { allLinking, allMelody, linkDrill, mixedSounds, soundDrill, tuneDrill, videoOf, wordsOf, type Ask, type SoundWord } from "@/lib/ipa-drill";
import { listen, useCanListen, type Recognition } from "@/lib/listen";
import { finishTask } from "@/lib/plan-store";
import { percent, stateOf, useScores } from "@/lib/scores";
import { speak, stopSpeaking, toWords } from "@/lib/speech";
import { softRole } from "@/lib/voices";
import { Drill, mark } from "./Drill";

const tabs = ["Bảng âm", "Nối âm", "Nhấn và ngữ điệu"];
const hear = (w: string) => speak([{ id: "am", text: soundText(w), as: softRole }], 0.85);

function Video({ id, children }: { id: string; children: React.ReactNode }) {
  const href = videoOf(id);
  return href ? <a className="toggle video" href={href} target="_blank" rel="noreferrer"><YoutubeLogoIcon weight="fill" aria-hidden /> {children}</a> : null;
}

export function PhatAm() {
  const [tab, setTab] = useState(0);
  const wanted = useSearchParams().get("am");
  const [id, setId] = useState(sounds.find((s) => s.id === wanted)?.id ?? sounds[0].id);
  const scores = useScores();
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
                      <button aria-pressed={s.id === id} data-state={stateOf(percent(scores[`am:${s.id}`]))} onClick={() => open(s)}><span className="ipa">{s.ipa}</span><small lang="en">{plain(s.words[0])}</small></button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="legend"><span data-state="good">Bài luyện đạt từ 70%</span><span data-state="low">Dưới 70%</span><span data-state="none">Chưa làm</span></p>
            <Drill id="am:tron" title="Bài luyện trộn nhiều âm" make={mixedSounds} />
          </div>
          <SoundPanel key={id} s={sounds[at]} title={panel} next={() => finishTask(`i:${id}`) ?? open(sounds[(at + 1) % sounds.length])} />
        </div>
      )}
      {tab === 1 && <Rules intro="Khi nói cả câu, người bản xứ nối các từ lại với nhau. Biết các chỗ nối này, bạn nghe dễ hơn và nói trôi hơn. Dấu ‿ là chỗ nối." rules={allLinking} drill={linkDrill} name="noi" />}
      {tab === 2 && <Rules intro="Tiếng Việt có thanh cho từng tiếng, còn tiếng Anh lên xuống theo cả câu. Phần in đậm là chỗ nhấn, mũi tên là hướng giọng ở cuối câu." rules={allMelody} drill={tuneDrill} name="dieu" />}
    </>
  );
}

function SoundPanel({ s, title, next }: { s: Sound; title: React.RefObject<HTMLHeadingElement | null>; next: () => void }) {
  const words = wordsOf(s);
  const [n, setN] = useState(6);
  return (
    <section className="sound-panel" aria-labelledby="am-dang-hoc">
      <h2 id="am-dang-hoc" className="ipa" ref={title} tabIndex={-1}>/{s.ipa}/</h2>
      <p>{s.how}</p>
      <p><b>Người Việt hay sai:</b> {s.trap}</p>
      <Video id={s.id}>Xem video khẩu hình âm này</Video>
      <Drill id={`am:${s.id}`} title="Bài luyện âm này" make={(mic) => soundDrill(s, mic)} />
      <ul className="sound-words">
        {words.slice(0, n).map((w) => <SayWord key={w.show} w={w} />)}
      </ul>
      {n < words.length && <button className="toggle" onClick={() => setN(n + 12)}>Xem thêm từ ({words.length - n} từ nữa)</button>}
      <button className="btn" onClick={next}>Âm tiếp theo <ArrowRightIcon aria-hidden /></button>
    </section>
  );
}

function SayWord({ w: { show: w, vi } }: { w: SoundWord }) {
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
      <span className="sound-word"><span lang="en">{mark(w)}</span>{vi && <small>{vi}</small>}</span>
      {can && <button className="toggle" aria-pressed={on} aria-label={on ? "Dừng nghe" : `Nói thử: ${word}`} onClick={say}>{on ? <StopIcon weight="fill" aria-hidden /> : <MicrophoneIcon aria-hidden />} {on ? "Đang nghe" : "Nói thử"}</button>}
      <p className="small" aria-live="polite">{note}</p>
    </li>
  );
}

function Rules({ intro, rules, drill, name }: { intro: string; rules: Rule[]; drill: (rules: Rule[], mic: boolean) => Ask[]; name: string }) {
  return (
    <div className="rules">
      <p className="lead">{intro}</p>
      <Drill id={`${name}:tron`} title="Bài luyện tổng hợp" note="10 câu trộn các quy tắc bên dưới, máy tự chấm." make={(mic) => drill(rules, mic)} />
      {rules.map((r) => <RuleBlock key={r.id} r={r} drill={drill} name={name} />)}
    </div>
  );
}
function RuleBlock({ r, drill, name }: { r: Rule; drill: (rules: Rule[], mic: boolean) => Ask[]; name: string }) {
  const [n, setN] = useState(6);
  return (
    <section>
      <div><h2>{r.title}</h2><p>{r.how}</p><Video id={r.id}>{r.id === "bien-am" ? "Xem video về nối âm nói chung" : "Xem video giải thích"}</Video><Drill id={`${name}:${r.id}`} title="Luyện quy tắc này" make={(mic) => drill([r], mic)} /></div>
      <div>
        <ul>
          {r.examples.slice(0, n).map((e) => (
            <li key={e.show}>
              <button className="mini-disc" aria-label={`Nghe: ${ruleText(e.show)}`} onClick={() => speak([{ id: "quy-tac", text: ruleText(e.show) }], 0.9)}><SpeakerHighIcon aria-hidden /></button>
              <p><span className="rule-en" lang="en">{mark(e.show)}</span><span className="vi">{e.vi}</span></p>
            </li>
          ))}
        </ul>
        {n < r.examples.length && <button className="toggle" onClick={() => setN(n + 12)}>Xem thêm câu ({r.examples.length - n} câu nữa)</button>}
      </div>
    </section>
  );
}
