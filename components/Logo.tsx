/** Logo chính thức, cắt từ ảnh gốc. Chữ tách làm hai để xuống dòng được trên màn hình hẹp. */
export function Logo() {
  return (
    <>
      <img className="brand-mark" src="/logo/dau.webp" alt="" width={197} height={192} />
      <span className="brand-words">
        <img src="/logo/ronalhieu.webp" alt="RonalHieu" width={392} height={96} />{" "}
        <img src="/logo/english.webp" alt="English" width={258} height={96} />
      </span>
    </>
  );
}
