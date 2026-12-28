"use client";
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, SpeakerHighIcon, TrashIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { deleteLesson, saveLesson } from "@/app/quan-tri/actions";
import { cleanContent, emptyLine, emptyQuestion, emptySpeak, emptyWord, findProblems, type Problem } from "@/lib/lesson-schema";
import type { LessonContent } from "@/lib/lessons";
import { speak } from "@/lib/speech";
import { Lesson } from "../Lesson";

type Status = "none" | "draft" | "published";
type ListKey = "dialogue" | "words" | "speak" | "quiz";
const blanks = { dialogue: emptyLine, words: emptyWord, speak: emptySpeak, quiz: emptyQuestion };
const statusText = { none: "Bài này chưa được lưu.", draft: "Bản nháp, học viên chưa thấy bài này.", published: "Đã đăng, học viên đang thấy bài này." };

type Props = { slug: string | null; unit: string; unitTitle: string; title: string; content: LessonContent; status: Status; canDelete?: boolean };

export function Editor(props: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(props.title);
  const [c, setC] = useState(props.content);
  const [status, setStatus] = useState<Status>(props.status);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [fault, setFault] = useState<{ message: string; problems: Problem[] } | null>(null);
  const [preview, setPreview] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const removeDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const touch = () => {
    setDirty(true);
    setNote("");
  };
  const patch = (p: Partial<LessonContent>) => {
    setC((old) => ({ ...old, ...p }));
    touch();
  };
  const setItem = (key: ListKey, i: number, p: object) => patch({ [key]: c[key].map((x, n) => (n === i ? { ...x, ...p } : x)) });
  const move = (key: ListKey, i: number, d: number) => {
    const next = [...c[key]];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    patch({ [key]: next } as Partial<LessonContent>);
  };
  const remove = (key: ListKey, i: number) => patch({ [key]: (c[key] as unknown[]).filter((_, n) => n !== i) });
  const add = (key: ListKey) => {
    patch({ [key]: [...c[key], blanks[key]] });
    const first = { dialogue: "who", words: "en", speak: "en", quiz: "q" }[key];
    setTimeout(() => document.getElementById(`${key}.${c[key].length}.${first}`)?.focus(), 0);
  };
  const fail = (message: string, problems: Problem[] = []) => {
    setFault({ message, problems });
    setTimeout(() => summary.current?.focus(), 0);
  };

  async function save(to: "draft" | "published") {
    if (busy) return;
    setFault(null);
    setNote("");
    if (to === "published") {
      const problems = findProblems(title, cleanContent(c));
      if (problems.length) return fail("Chưa đăng được.", problems);
    }
    setBusy(to);
    try {
      const result = await saveLesson({ slug: props.slug, unit: props.unit, title, content: c, status: to });
      if (!result.ok) return fail(result.message, result.problems);
      setDirty(false);
      setStatus(to);
      setNote(to === "published" ? "Đã đăng. Học viên thấy bản mới ngay." : "Đã lưu bản nháp.");
      if (!props.slug) router.replace(`/quan-tri/bai/${result.slug}`);
    } catch {
      fail("Không kết nối được máy chủ. Nội dung vẫn còn trên trang này, hãy thử lưu lại.");
    } finally {
      setBusy(null);
    }
  }
  async function destroy() {
    setBusy("delete");
    try {
      const result = await deleteLesson(props.slug!);
      if (result.ok) {
        setDirty(false);
        return router.replace("/quan-tri");
      }
      fail(result.message ?? "Chưa xóa được.");
    } catch {
      fail("Không kết nối được máy chủ. Hãy thử lại.");
    }
    removeDialog.current?.close();
    setBusy(null);
  }
  const openPreview = () => {
    const problems = findProblems(title, cleanContent(c));
    if (problems.length) return fail("Chưa xem thử được.", problems);
    setFault(null);
    setPreview(true);
    window.scrollTo(0, 0);
  };

  if (preview)
    return (
      <div className="preview">
        <button className="btn" onClick={() => setPreview(false)}>Quay lại soạn bài</button>
        <h1>{title}</h1>
        <p className="lead">{c.goal}</p>
        <Lesson slug="xem-thu" content={cleanContent(c)} preview />
      </div>
    );

  const errorOf = (path: string) => fault?.problems.find((p) => p.path === path)?.message;
  const field = (path: string, label: string, value: string, onChange: (v: string) => void, o: { long?: boolean; en?: boolean; hint?: string; max?: number } = {}) => {
    const error = errorOf(path);
    const shared = {
      id: path, value, lang: o.en ? "en" : undefined, maxLength: o.max ?? 600, "aria-invalid": Boolean(error),
      "aria-describedby": error ? `${path}-error` : o.hint ? `${path}-hint` : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    };
    return (
      <div className="field" key={path}>
        <label htmlFor={path}>{label}</label>
        {o.long ? <textarea rows={2} {...shared} /> : <input type="text" autoComplete="off" {...shared} />}
        {error ? <p className="field-error" id={`${path}-error`}>{error}</p> : o.hint && <p className="small" id={`${path}-hint`}>{o.hint}</p>}
      </div>
    );
  };
  const tools = (key: ListKey, i: number, name: string, sound?: string) => (
    <div className="row-tools">
      <span>{name}</span>
      {sound !== undefined && <button type="button" aria-label={`Nghe ${name}`} disabled={!sound.trim()} onClick={() => speak([{ id: "editor", text: sound, live: true }])}><SpeakerHighIcon aria-hidden /></button>}
      <button type="button" aria-label={`Đưa ${name} lên`} disabled={i === 0} onClick={() => move(key, i, -1)}><ArrowUpIcon aria-hidden /></button>
      <button type="button" aria-label={`Đưa ${name} xuống`} disabled={i === c[key].length - 1} onClick={() => move(key, i, 1)}><ArrowDownIcon aria-hidden /></button>
      <button type="button" aria-label={`Bỏ ${name}`} onClick={() => remove(key, i)}><TrashIcon aria-hidden /></button>
    </div>
  );
  const addButton = (key: ListKey, label: string) => (
    <button type="button" className="toggle" id={`add-${key}`} disabled={c[key].length >= 40} onClick={() => add(key)}><PlusIcon aria-hidden /> {label}</button>
  );

  return (
    <form className="editor" onSubmit={(e) => e.preventDefault()}>
      <Link className="link" href="/quan-tri" onClick={(e) => {
        if (dirty && !confirm("Bài có thay đổi chưa lưu. Rời trang và bỏ các thay đổi này?")) e.preventDefault();
      }}>Về danh sách bài</Link>
      <h1>{title || "Bài mới"}</h1>
      <p className="lead">Chủ đề {props.unitTitle}. {statusText[status]}</p>

      {fault && (
        <div className="notice notice-error" ref={summary} tabIndex={-1} role="alert">
          <p><b>{fault.message}</b>{fault.problems.length > 0 && ` Còn ${fault.problems.length} chỗ cần sửa:`}</p>
          {fault.problems.length > 0 && (
            <ul>{fault.problems.map((p, i) => (
              <li key={i}><a href={`#${p.path}`} onClick={(e) => { e.preventDefault(); const el = document.getElementById(p.path); el?.focus({ preventScroll: true }); el?.scrollIntoView({ block: "center" }); }}>{p.message}</a></li>
            ))}</ul>
          )}
        </div>
      )}

      <fieldset>
        <legend>Giới thiệu</legend>
        {field("title", "Tên bài", title, (v) => { setTitle(v); touch(); }, { max: 120 })}
        {field("goal", "Mục tiêu", c.goal, (v) => patch({ goal: v }), { long: true, hint: "Học xong bài này, học viên nói được gì?" })}
        {field("scene", "Bối cảnh", c.scene, (v) => patch({ scene: v }), { long: true, hint: "Ai đang nói chuyện, ở đâu?" })}
      </fieldset>

      <fieldset>
        <legend>Hội thoại</legend>
        {c.dialogue.map((l, i) => (
          <div className="row row-line" key={i}>
            {tools("dialogue", i, `câu ${i + 1}`, l.en)}
            {field(`dialogue.${i}.who`, "Người nói", l.who, (v) => setItem("dialogue", i, { who: v }))}
            {field(`dialogue.${i}.en`, "Tiếng Anh", l.en, (v) => setItem("dialogue", i, { en: v }), { en: true })}
            {field(`dialogue.${i}.vi`, "Tiếng Việt", l.vi, (v) => setItem("dialogue", i, { vi: v }))}
          </div>
        ))}
        {addButton("dialogue", "Thêm câu thoại")}
        {field("tip", "Ghi chú cách dùng", c.tip, (v) => patch({ tip: v }), { long: true, hint: "Một điều nên nhớ về cách dùng câu trong bài." })}
      </fieldset>

      <fieldset>
        <legend>Từ vựng</legend>
        {c.words.map((w, i) => (
          <div className="row row-word" key={i}>
            {tools("words", i, `từ ${i + 1}`, w.en)}
            {field(`words.${i}.en`, "Từ tiếng Anh", w.en, (v) => setItem("words", i, { en: v }), { en: true })}
            {field(`words.${i}.ipa`, "Phiên âm, có thể bỏ trống", w.ipa, (v) => setItem("words", i, { ipa: v }))}
            {field(`words.${i}.vi`, "Nghĩa", w.vi, (v) => setItem("words", i, { vi: v }))}
            {field(`words.${i}.ex`, "Câu ví dụ", w.ex, (v) => setItem("words", i, { ex: v }), { en: true })}
            {field(`words.${i}.exVi`, "Nghĩa câu ví dụ", w.exVi, (v) => setItem("words", i, { exVi: v }))}
          </div>
        ))}
        {addButton("words", "Thêm từ")}
      </fieldset>

      <fieldset>
        <legend>Luyện nói</legend>
        {c.speak.map((s, i) => (
          <div className="row row-speak" key={i}>
            {tools("speak", i, `câu nói ${i + 1}`, s.en)}
            {field(`speak.${i}.en`, "Tiếng Anh", s.en, (v) => setItem("speak", i, { en: v }), { en: true })}
            {field(`speak.${i}.vi`, "Tiếng Việt", s.vi, (v) => setItem("speak", i, { vi: v }))}
          </div>
        ))}
        {addButton("speak", "Thêm câu luyện nói")}
      </fieldset>

      <fieldset>
        <legend>Kiểm tra</legend>
        {c.quiz.map((q, i) => (
          <div className="row" key={i}>
            {tools("quiz", i, `câu hỏi ${i + 1}`)}
            {field(`quiz.${i}.q`, "Câu hỏi", q.q, (v) => setItem("quiz", i, { q: v }))}
            <div className="answers" role="radiogroup" aria-label={`Đáp án đúng của câu hỏi ${i + 1}`}>
              {q.options.map((o, n) => (
                <div className="answer" key={n}>
                  <label className="pick"><input type="radio" name={`quiz.${i}.answer`} checked={q.answer === n} onChange={() => setItem("quiz", i, { answer: n })} /> Đúng<span className="sr">: lựa chọn {n + 1}</span></label>
                  {field(`quiz.${i}.options.${n}`, `Lựa chọn ${n + 1}`, o, (v) => setItem("quiz", i, { options: q.options.map((x, k) => (k === n ? v : x)) }))}
                </div>
              ))}
            </div>
            {field(`quiz.${i}.why`, "Giải thích đáp án", q.why, (v) => setItem("quiz", i, { why: v }))}
          </div>
        ))}
        {addButton("quiz", "Thêm câu hỏi")}
      </fieldset>

      {props.canDelete && (
        <div>
          <button type="button" className="danger" onClick={() => removeDialog.current?.showModal()}>Xóa bài này</button>
          <dialog ref={removeDialog} aria-labelledby="xoa-tieu-de">
            <h2 id="xoa-tieu-de">Xóa bài này?</h2>
            <p>Toàn bộ nội dung bài sẽ mất và không lấy lại được. Nếu chỉ muốn ẩn khỏi học viên, hãy gỡ xuống thành bản nháp.</p>
            <div className="controls">
              <button type="button" className="toggle" autoFocus onClick={() => removeDialog.current?.close()}>Giữ lại</button>
              <button type="button" className="danger" disabled={busy !== null} onClick={destroy}>{busy === "delete" ? "Đang xóa" : "Xóa bài"}</button>
            </div>
          </dialog>
        </div>
      )}

      <div className="save-bar">
        <p role="status">{note || (dirty ? "Có thay đổi chưa lưu." : "")}</p>
        <button type="button" className="toggle" onClick={openPreview}>Xem thử</button>
        <button type="button" className="toggle" disabled={busy !== null} onClick={() => save("draft")}>
          {busy === "draft" ? "Đang lưu" : status === "published" ? "Gỡ xuống thành bản nháp" : "Lưu bản nháp"}
        </button>
        <button type="button" className="btn" disabled={busy !== null} onClick={() => save("published")}>{busy === "published" ? "Đang đăng" : status === "published" ? "Đăng bản mới" : "Đăng bài"}</button>
      </div>
    </form>
  );
}
