"use client";
import { PlayIcon, SpeakerHighIcon, StopIcon, UserSwitchIcon } from "@phosphor-icons/react";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import type { Line } from "@/lib/lessons";
import { personGender, pictureOf, portraitOf } from "@/lib/pictures";
import { clipUrl, speak, stopSpeaking, useSpeakingId, useSpeechFailed, useCanSwap, useDeviceVoice, useVoiceKinds } from "@/lib/speech";
import type { Mark } from "@/lib/library";
import { castDialogue, hash } from "@/lib/voices";
import { Words } from "./Words";

/** scene: mã bài, để lấy tranh minh họa của bài đó. mark: mốc từng chữ, có thì bấm được vào từng chữ để nghe. */
export function Dialogue({ lines, id, scene, mark }: { lines: Line[]; id: string; scene?: string; mark?: (en: string, src: string) => Mark | undefined }) {
  const [slow, setSlow] = useState(false);
  const [vi, setVi] = useState(true);
  const [ipa, setIpa] = useState(false);
  const now = useSpeakingId();
  const failed = useSpeechFailed();
  const playing = now?.startsWith(`${id}:`) ?? false;
  const [swap, setSwap] = useState(0);
  const kinds = useVoiceKinds();
  const device = useDeviceVoice(); // chỉ khi phải dùng giọng của máy mới cần các ghi chú bên dưới
  const canSwap = useCanSwap() || !device;
  const roles = useMemo(() => castDialogue(lines.map((l) => l.who), (who) => personGender(who, who === lines[0].who), hash(scene ?? id) + swap), [lines, id, scene, swap]);
  const items = lines.map((l, i) => ({ id: `${id}:${i}`, text: l.en, as: roles[l.who] }));
  const rate = slow ? 0.65 : 0.95;
  const list = useRef<HTMLOListElement>(null);
  const pic = pictureOf(scene ?? "");
  const half = lines.length >= 10 ? Math.ceil(lines.length / 2) : -1;
  useEffect(() => stopSpeaking, []);
  // Hội thoại dài: cuộn theo câu đang đọc nếu câu đó nằm ngoài màn hình.
  useEffect(() => {
    if (!now?.startsWith(`${id}:`)) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current?.querySelector('[data-on="true"]')?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, [now, id]);

  return (
    <div className="dialogue">
      {pic && <img className="scene" src={pic.src} alt={pic.alt} width={1200} height={675} />}
      <div className="controls">
        <button className="btn" onClick={() => (playing ? stopSpeaking() : speak(items, rate))}>
          {playing ? <StopIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />}
          {playing ? "Dừng" : "Nghe cả đoạn"}
        </button>
        <button className="toggle" aria-pressed={slow} onClick={() => setSlow(!slow)}>Đọc chậm</button>
        <button className="toggle" aria-pressed={vi} onClick={() => setVi(!vi)}>Hiện tiếng Việt</button>
        {mark && <button className="toggle" aria-pressed={ipa} onClick={() => setIpa(!ipa)}>Hiện cách đọc</button>}
        {canSwap && <button className="toggle" onClick={() => { stopSpeaking(); setSwap(1 - swap); }}><UserSwitchIcon aria-hidden /> Đổi giọng</button>}
      </div>
      {device && kinds === "unknown" && <p className="small">Máy này không cho biết giọng nào là nam hay nữ, nên hai người được phân biệt bằng giọng trầm và giọng cao. Mở bằng Microsoft Edge trên máy tính để có giọng nam và nữ tự nhiên hơn.</p>}
      {device && (kinds === "f" || kinds === "m") && <p className="small">Máy này chỉ có giọng {kinds === "f" ? "nữ" : "nam"} tiếng Anh, nên giọng {kinds === "f" ? "nam" : "nữ"} được chỉnh từ giọng đó. Mở bằng Microsoft Edge trên máy tính để có giọng nam và nữ tự nhiên hơn.</p>}
      {failed && <p className="notice" role="status">Trình duyệt này không phát được giọng đọc tiếng Anh. Hãy thử Chrome, Edge hoặc Safari.</p>}
      <ol className="lines" ref={list}>
        {lines.map((l, i) => {
          const first = l.who === lines[0].who;
          return (
            <Fragment key={i}>
              {pic && i === half && (
                <li>
                  <figure className="object">
                    <img src={pic.item} alt="" width={640} height={360} loading="lazy" />
                    <figcaption>
                      <span className="object-en" lang="en">{pic.en}</span>
                      <span lang="vi">{pic.vi}</span>
                      <button className="toggle" onClick={() => speak([{ id: "object", text: pic.en }], rate)}><SpeakerHighIcon aria-hidden /> Nghe từ này</button>
                    </figcaption>
                  </figure>
                </li>
              )}
              <li className={first ? "line" : "line line-b"} data-on={now === items[i].id}>
                <img className="face-pic" src={portraitOf(l.who, first)} alt="" width={64} height={64} loading="lazy" />
                <div className="said">
                  <p className="who">{l.who}</p>
                  <p className="en" lang="en">{mark ? <Words en={l.en} src={clipUrl(l.en, roles[l.who])} mark={mark(l.en, clipUrl(l.en, roles[l.who]))} ipa={ipa} /> : l.en}</p>
                  {vi && <p className="vi">{l.vi}</p>}
                </div>
                <button className="mini-disc" aria-label={`Nghe: ${l.en}`} onClick={() => speak([items[i]], rate)}>
                  <SpeakerHighIcon aria-hidden />
                </button>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </div>
  );
}
