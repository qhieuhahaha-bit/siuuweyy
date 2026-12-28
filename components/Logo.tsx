/** Dấu tạm trong lúc chờ logo chính thức. Khi có logo, chỉ cần thay nội dung tệp này. */
export function Logo() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="22" fill="#0195af" />
      <circle cx="29" cy="15" r="5" fill="#f2c879" />
      <path d="M0 24C8 18 14 20 22 25S38 30 44 23A22 22 0 0 1 0 24Z" fill="#fefefe" />
      <path d="M2 31C10 26 16 28 23 32S36 36 41 32A22 22 0 0 1 2 31Z" fill="#d4b0a0" />
    </svg>
  );
}
