"use client";
import { CheckIcon, CopyIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { contact } from "@/lib/contact";

export function ContactCard() {
  const [copied, setCopied] = useState<boolean | null>(null);
  const copy = () => navigator.clipboard.writeText(contact.email).then(() => setCopied(true), () => setCopied(false));
  return (
    <div className="contact-card">
      <p className="contact-name">{contact.name}</p>
      <a className="contact-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
      <div className="controls">
        <a className="btn" href={`mailto:${contact.email}`}><EnvelopeSimpleIcon aria-hidden /> Viết email</a>
        <button className="toggle" onClick={copy}>{copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />} {copied ? "Đã chép" : "Chép địa chỉ"}</button>
      </div>
      <p className="small" role="status">{copied === false && "Trình duyệt không cho chép. Hãy bôi đen địa chỉ rồi chép."}</p>
    </div>
  );
}
