"use client";
import { CameraIcon, FacebookLogoIcon, ImageIcon, SignOutIcon, TiktokLogoIcon, YoutubeLogoIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useUser } from "@/lib/auth";
import { faceOf, loadProfile, phoneOk, type Profile, saveProfile, shrink, socialLink, texts, useProfile } from "@/lib/profile";
import { signOut } from "@/lib/sign-out";
import { supabase } from "@/lib/supabase/client";
import { authReady } from "@/lib/supabase/config";
import { ContactCard } from "./ContactCard";
import { LangPicker } from "./LangPicker";
import { Face } from "./Face";

type Texts = Pick<Profile, (typeof texts)[number]>;
const socials = [
  { id: "tiktok", name: "TikTok", hint: "tiktok.com/@ten-cua-ban", icon: TiktokLogoIcon },
  { id: "facebook", name: "Facebook", hint: "facebook.com/ten-cua-ban", icon: FacebookLogoIcon },
  { id: "youtube", name: "YouTube", hint: "youtube.com/@ten-kenh", icon: YoutubeLogoIcon },
] as const;
const sizes = { avatar: [320, 320, 120000], cover: [1600, 520, 500000] } as const;
const pick = (p: Profile) => Object.fromEntries(texts.map((k) => [k, p[k]])) as Texts;

export function ProfilePage() {
  const user = useUser();
  const { data, at } = useProfile();
  const router = useRouter();
  const [draft, setDraft] = useState<Texts | null>(null);
  const [errors, setErrors] = useState<Partial<Texts>>({});
  const [busy, setBusy] = useState("");
  const [said, setSaid] = useState<{ ok: boolean; text: string; by: "photo" | "form" | "leave" } | null>(null);
  const [admin, setAdmin] = useState(false);
  const files = { avatar: useRef<HTMLInputElement>(null), cover: useRef<HTMLInputElement>(null) };
  const form = useRef<HTMLFormElement>(null);
  const id = user?.id;
  useEffect(() => {
    setDraft(null);
    setAdmin(false);
    if (!id) return;
    void loadProfile();
    void supabase()!.rpc("is_admin").then(({ data }) => setAdmin(data === true));
  }, [id]);
  // Mở từ "Cài đặt" trong bảng nhanh: phần này chỉ có sau khi đã biết người dùng
  useEffect(() => {
    if (id && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [id]);

  if (user === undefined) return <div className="wrap simple"><h1>Hồ sơ</h1><p className="lead" role="status">Đang mở hồ sơ.</p></div>;
  if (user === null) return (
    <div className="wrap simple">
      <h1>Hồ sơ</h1>
      <p className="lead">{authReady ? "Đăng nhập để đặt ảnh, biệt danh và giới thiệu về bạn." : "Website chưa bật đăng nhập."}</p>
      {authReady && <div className="controls"><Link className="btn" href="/dang-nhap?tiep=/ho-so">Đăng nhập</Link><Link className="toggle" href="/dang-ky?tiep=/ho-so">Tạo tài khoản</Link></div>}
      <Link className="link" href="/lien-he">Liên hệ</Link>
    </div>
  );

  const { name, photo } = faceOf(user, data);
  const ready = at === "full";
  const values = draft ?? pick(data);
  const shown = (kind: "photo" | "form" | "leave") => said?.by === kind && <p className={said.ok ? "notice" : "notice notice-error"}>{said.text}</p>;

  async function photoTo(kind: "avatar" | "cover", file: File | undefined) {
    if (!file) return;
    setBusy(kind);
    setSaid(null);
    let text = "";
    try {
      if (file.size > 25_000_000) throw new Error("too big");
      const [w, h, limit] = sizes[kind];
      const problem = await saveProfile({ [kind]: await shrink(file, w, h, limit) });
      text = problem ?? "";
    } catch {
      text = "Không mở được ảnh này. Hãy chọn ảnh JPG, PNG hoặc WebP dưới 25 MB.";
    }
    setSaid({ ok: !text, text: text || (kind === "avatar" ? "Đã đổi ảnh đại diện." : "Đã đổi ảnh nền."), by: "photo" });
    setBusy("");
  }
  async function clear(kind: "avatar" | "cover") {
    setBusy(kind);
    const problem = await saveProfile({ [kind]: "" });
    setSaid({ ok: !problem, text: problem ?? (kind === "avatar" ? "Đã bỏ ảnh đại diện." : "Đã trở về nền có sẵn."), by: "photo" });
    setBusy("");
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const next = Object.fromEntries(texts.map((k) => [k, values[k].trim()])) as Texts;
    const found: Partial<Texts> = {};
    if (!phoneOk(next.phone)) found.phone = "Nhập số điện thoại từ 8 đến 15 số, ví dụ 0912 345 678.";
    for (const { id, name, hint } of socials) {
      const link = socialLink(id, next[id]);
      if (link === null) found[id] = `Dán đường dẫn ${name}, ví dụ ${hint}.`;
      else next[id] = link;
    }
    setErrors(found);
    setSaid(null);
    const first = texts.find((k) => found[k]);
    if (first) return form.current?.querySelector<HTMLInputElement>(`#${first}`)?.focus();
    setBusy("form");
    const problem = await saveProfile(next);
    if (!problem) setDraft(null);
    setSaid({ ok: !problem, text: problem ?? "Đã lưu hồ sơ.", by: "form" });
    setBusy("");
  }
  async function leave() {
    setBusy("leave");
    const problem = await signOut();
    if (problem) {
      setSaid({ ok: false, text: problem, by: "leave" });
      setBusy("");
    } else router.replace("/");
  }
  const input = (k: keyof Texts, more: React.InputHTMLAttributes<HTMLInputElement>) => (
    <>
      <input id={k} name={k} value={values[k]} disabled={!ready} aria-invalid={Boolean(errors[k])} aria-describedby={errors[k] ? `${k}-error` : undefined} onChange={(e) => setDraft({ ...values, [k]: e.target.value })} {...more} />
      {errors[k] && <p className="field-error" id={`${k}-error`}>{errors[k]}</p>}
    </>
  );

  return (
    <div className="wrap me">
      <div className="me-cover">
        <img src={data.cover || "/tranh/bien.svg"} alt="" width={1600} height={520} />
        <div className="me-cover-tools">
          {data.cover && <button className="toggle" onClick={() => clear("cover")} disabled={Boolean(busy)}>Bỏ ảnh nền</button>}
          <button className="toggle" onClick={() => files.cover.current?.click()} disabled={!ready || Boolean(busy)}><ImageIcon aria-hidden /> {busy === "cover" ? "Đang lưu" : "Đổi nền"}</button>
        </div>
      </div>
      <div className="me-top">
        <button className="me-face" onClick={() => files.avatar.current?.click()} disabled={!ready || Boolean(busy)} aria-label="Đổi ảnh đại diện">
          <Face name={name} photo={photo} /><span className="me-camera"><CameraIcon aria-hidden /></span>
        </button>
        <div className="me-who">
          <h1>{name}</h1>
          <p>{user.email}</p>
        </div>
        <div className="me-links">
          {socials.filter((s) => data[s.id]).map(({ id, name, icon: Icon }) => <a key={id} className="round" href={data[id]} target="_blank" rel="noopener noreferrer" aria-label={`${name} của bạn`}><Icon aria-hidden /></a>)}
        </div>
      </div>
      {data.bio && <p className="me-bio">{data.bio}</p>}
      <div role="status">{shown("photo")}</div>
      {data.avatar && <button className="link me-plain" onClick={() => clear("avatar")} disabled={Boolean(busy)}>Bỏ ảnh đại diện này</button>}
      <input ref={files.avatar} type="file" accept="image/*" hidden onChange={(e) => { void photoTo("avatar", e.target.files?.[0]); e.target.value = ""; }} />
      <input ref={files.cover} type="file" accept="image/*" hidden onChange={(e) => { void photoTo("cover", e.target.files?.[0]); e.target.value = ""; }} />

      <div className="me-grid">
        <section aria-labelledby="thong-tin">
          <h2 id="thong-tin">Thông tin của bạn</h2>
          {at === "off" && <p className="notice">Website chưa bật phần lưu hồ sơ. Hãy quay lại sau.</p>}
          {at === "error" && <div className="notice notice-error" role="alert"><p>Chưa tải được hồ sơ.</p><button className="link me-plain" onClick={() => void loadProfile()}>Tải lại</button></div>}
          <form className="form me-form" onSubmit={save} ref={form} noValidate>
            <div className="field"><label htmlFor="nickname">Biệt danh</label>{input("nickname", { maxLength: 40, autoComplete: "nickname" })}</div>
            <div className="field"><label htmlFor="phone">Số điện thoại</label>{input("phone", { type: "tel", autoComplete: "tel", maxLength: 20 })}</div>
            <div className="field me-wide">
              <label htmlFor="email">Gmail</label>
              <input id="email" value={user.email ?? ""} readOnly aria-describedby="email-note" />
              <p className="small" id="email-note">Đây là email đăng nhập nên không sửa được ở đây.</p>
            </div>
            <div className="field me-wide">
              <label htmlFor="bio">Tiểu sử</label>
              <textarea id="bio" rows={4} maxLength={300} value={values.bio} disabled={!ready} onChange={(e) => setDraft({ ...values, bio: e.target.value })} aria-describedby="bio-note" />
              <p className="small" id="bio-note">{[...values.bio].length} trên 300 ký tự</p>
            </div>
            {socials.map(({ id, name, hint, icon: Icon }) => (
              <div className="field me-wide" key={id}><label htmlFor={id}><Icon aria-hidden /> {name}</label>{input(id, { placeholder: hint, inputMode: "url", autoCapitalize: "none", maxLength: 300 })}</div>
            ))}
            <div className="controls me-wide">
              <button className="btn" disabled={!ready || Boolean(busy)}>{busy === "form" ? "Đang lưu" : "Lưu hồ sơ"}</button>
              {draft && <button type="button" className="toggle" onClick={() => { setDraft(null); setErrors({}); }}>Bỏ thay đổi</button>}
            </div>
            <div className="me-wide" role="status">{shown("form")}</div>
          </form>
          <p className="small">Chỉ bạn thấy hồ sơ này trên website. <Link href="/quyen-rieng-tu">Quyền riêng tư</Link></p>
        </section>

        <div className="me-side">
          <section aria-labelledby="cai-dat">
            <h2 id="cai-dat">Cài đặt</h2>
            <ul className="me-list">
              <li><label htmlFor="chon-ngon-ngu">Ngôn ngữ</label><LangPicker id="chon-ngon-ngu" /></li>
              <li className="lang-note">Đổi chữ trên giao diện. Nghĩa của từ, nghĩa của câu, lời giảng ngữ pháp và tên bài nghe vẫn là tiếng Việt.</li>
              <li><span>Mật khẩu</span><Link className="link" href="/dat-lai-mat-khau">Đặt mật khẩu mới</Link></li>
              <li><span>Tiến độ</span><Link className="link" href="/tai-khoan">Xem việc học</Link></li>
              {admin && <li><span>Quản trị</span><Link className="link" href="/quan-tri">Mở trang quản trị</Link></li>}
            </ul>
            <button className="toggle leave" onClick={leave} disabled={Boolean(busy)}><SignOutIcon aria-hidden /> {busy === "leave" ? "Đang đăng xuất" : "Đăng xuất"}</button>
            <div role="alert">{shown("leave")}</div>
          </section>
          <section aria-labelledby="lien-he">
            <h2 id="lien-he">Liên hệ</h2>
            <ContactCard />
          </section>
        </div>
      </div>
    </div>
  );
}
