import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { authReady, supabaseKey, supabaseUrl } from "@/lib/supabase/config";

/** Làm mới phiên đăng nhập trước khi mở trang quản trị. Việc kiểm tra quyền nằm ở từng trang. */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (!authReady) return response;
  const client = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await client.auth.getUser();
  return response;
}

export const config = { matcher: "/quan-tri/:path*" };
