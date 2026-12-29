"use client";
import { CheckIcon, SpeakerHighIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Question } from "@/lib/lessons";
import { finishTask } from "@/lib/plan-store";
import { speak, stopSpeaking, useSpeechFailed } from "@/lib/speech";
import { wordText } from "@/lib/voices";
import { grade, isKnown, shuffle, useMemory, type Vocab } from "@/lib/words";
import { Flashcards } from "./Flashcards";
import { Quiz } from "./Lesson";

const steps = ["Danh sách", "Thẻ lật", "Kiểm tra"];

function makeQuiz(words: Vocab[]): (Question & { en: string })[] {
  return shuffle(words).slice(0, 10).map((w, n) => {
    const back = n % 2 === 1; // xen kẽ: Anh sang Việt, rồi Việt sang Anh
    const others = shuffle(words.filter((o) => o.en !== w.en && o.vi !== w.vi)).slice(0, 2);
    const options = shuffle([w, ...others]);
    return {
      en: w.en,
      q: back ? `“${w.vi}” là từ nào?` : `“${w.en}” nghĩa là gì?`,
      options: options.map((o) => (back ? o.en : o.vi)),
      answer: options.indexOf(w),
      why: `${w.en}: ${w.vi}. ${w.ex} (${w.exVi})`,
    };
  });
}

export function WordItem({ w, known, tag }: { w: Vocab; known?: boolean; tag?: string }) {
  return (
    <li>
      <button className="mini-disc" aria-label={`Nghe: ${w.en}`} onClick={() => speak([{ id: w.en, text: wordText(w) }], 0.85)}><SpeakerHighIcon aria-hidden /></button>
      <div>
        <p className="word-head">
          <span className="word-en" lang="en">{w.en}</span>
          <span className="ipa" lang="en">{w.ipa}</span>
          <span lang="vi">{w.vi}</span>
          {tag && <span className="level-tag">{tag}</span>}
          {known && <span className="known"><CheckIcon weight="bold" aria-hidden /> Đã nhớ</span>}
        </p>
        <p className="word-ex" lang="en">{w.ex}</p>
        <p className="vi">{w.exVi}</p>
      </div>
    </li>
  );
}

export function WordSetView({ slug, words, next }: { slug: string; words: Vocab[]; next?: { slug: string; title: string } }) {
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(0);
  const [quiz, setQuiz] = useState<ReturnType<typeof makeQuiz>>([]);
  const memory = useMemory();
  const failed = useSpeechFailed();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => stopSpeaking, []);
  useEffect(() => {
    if (location.hash !== "#kiem-tra") return;
    setQuiz(makeQuiz(words));
    setStep(2);
  }, [words]);
  const go = (i: number) => {
    stopSpeaking();
    if (i === 2) setQuiz(makeQuiz(words));
    setRound(round + 1);
    setStep(i);
    requestAnimationFrame(() => heading.current?.focus());
  };
  return (
    <>
      <nav className="steps" aria-label="Cách học bộ từ này">
        {steps.map((s, i) => <button key={s} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>{s}</button>)}
      </nav>
      <section className="panel">
        <h2 ref={heading} tabIndex={-1}>{steps[step]}</h2>
        {failed && <p className="notice" role="status">Trình duyệt này không phát được giọng đọc tiếng Anh. Hãy thử Chrome, Edge hoặc Safari.</p>}
        {step === 0 && (
          <>
            <ul className="words">{words.map((w) => <WordItem key={w.en} w={w} known={isKnown(memory, w.en)} />)}</ul>
            <button className="btn step-next" onClick={() => go(1)}>Học bằng thẻ lật</button>
          </>
        )}
        {step === 1 && (
          <Flashcards key={round} words={words} onDone={() => finishTask(`b:${slug}`)}>
            <button className="btn" onClick={() => go(2)}>Làm bài kiểm tra</button>
            <button className="toggle" onClick={() => go(1)}>Học lại từ đầu</button>
          </Flashcards>
        )}
        {step === 2 && (
          <Quiz
            key={round}
            questions={quiz}
            onDone={() => finishTask(`x:${slug}`)}
            onAnswer={(i, right) => right || grade(quiz[i].en, false)}
            next={next && { href: `/tu-vung/${next.slug}`, label: `Học bộ tiếp: ${next.title}` }}
            back={{ href: "/tu-vung", label: "Về kho từ vựng" }}
            perfect="Bạn đã nhớ những từ vừa hỏi."
            again="Những từ vừa sai đã được đưa vào mục Ôn tập."
          />
        )}
        {step === 2 && <Link className="link" href="/on-tap">Mở mục Ôn tập</Link>}
      </section>
    </>
  );
}
