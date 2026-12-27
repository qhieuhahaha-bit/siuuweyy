export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
/** Khi chưa có khóa, website vẫn chạy bình thường và ẩn phần đăng nhập. */
export const authReady = Boolean(supabaseUrl && supabaseKey);
