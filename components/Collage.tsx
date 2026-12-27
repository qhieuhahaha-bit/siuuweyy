"use client";
import { SpeakerHighIcon, StopIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { speak, stopSpeaking, useSpeakingId, useSpeechFailed } from "@/lib/speech";
import { Leaves } from "./Leaves";
import { Water } from "./Water";

const phrases = [
  { en: "Nice to meet you!", vi: "Rất vui được gặp bạn!", color: "var(--teal)" },
  { en: "Can I get an iced coffee?", vi: "Cho mình một cà phê đá nhé?", color: "var(--sand)" },
  { en: "Could you say that again?", vi: "Bạn nói lại được không?", color: "var(--shell)" },
  { en: "See you tomorrow!", vi: "Hẹn gặp bạn ngày mai!", color: "var(--sky)" },
];

export function Collage() {
  const [index, setIndex] = useState(0);
  const speaking = useSpeakingId() === "hero";
  const failed = useSpeechFailed();
  const phrase = phrases[index];
  const play = (i: number) => speak([{ id: "hero", text: phrases[i].en }]);

  return (
    <div className="collage">
      <div className="tile tile-shore"><Water mode="shore" /></div>
      <div className="tile tile-leaves"><Leaves /></div>
      <div className="tile tile-pool"><Water mode="pool" /></div>
      <div className="tile tile-sand" aria-live="polite">
        <p className="phrase" lang="en">{phrase.en}</p>
        <p>{phrase.vi}</p>
      </div>
      <button className="disc" data-on={speaking} onClick={() => (speaking ? stopSpeaking() : play(index))}>
        {speaking ? <StopIcon weight="light" aria-hidden /> : <SpeakerHighIcon weight="light" aria-hidden />}
        <span>{speaking ? "Dừng" : "Nghe câu này"}</span>
      </button>
      <div className="swatches" role="group" aria-label="Chọn câu để nghe">
        {phrases.map((p, i) => (
          <button
            key={p.en}
            style={{ background: p.color }}
            aria-pressed={i === index}
            aria-label={p.en}
            onClick={() => {
              setIndex(i);
              play(i);
            }}
          />
        ))}
      </div>
      <p className="upright" lang="en" aria-hidden="true">Say it out loud</p>
      <p className="script" lang="en" aria-hidden="true">hello</p>
      {failed && <p className="notice collage-notice" role="status">Trình duyệt này không phát được giọng đọc tiếng Anh. Hãy thử Chrome, Edge hoặc Safari.</p>}
    </div>
  );
}
