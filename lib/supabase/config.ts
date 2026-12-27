export const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
export const supabaseKey = (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "").trim();
/** Khi chưa có khóa, hoặc địa chỉ không bắt đầu bằng https://, website vẫn chạy bình thường và ẩn phần đăng nhập. */
export const authReady = /^https?:\/\/[^\s/]+/.test(supabaseUrl) && Boolean(supabaseKey);
