/** Chỉ cho chuyển hướng trong website, tránh bị lợi dụng để dẫn sang trang khác. */
export function safeNext(value: unknown, fallback = "/tai-khoan") {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const base = "http://internal.invalid";
    const url = new URL(value, base);
    // "/.//trang-khac" được rút gọn thành "//trang-khac", tức là một tên miền khác
    return url.origin === base && !url.pathname.startsWith("//") ? url.pathname + url.search : fallback;
  } catch {
    return fallback;
  }
}
