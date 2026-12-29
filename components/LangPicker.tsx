"use client";
import { type Lang, langNames, setLang, useLang } from "@/lib/lang";

/** Ô chọn ngôn ngữ của giao diện. */
export function LangPicker({ id }: { id?: string }) {
  const lang = useLang();
  return (
    <select id={id} className="lang-pick" aria-label="Ngôn ngữ" data-goc value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
      {Object.entries(langNames).map(([k, name]) => <option key={k} value={k} lang={k}>{name}</option>)}
    </select>
  );
}
