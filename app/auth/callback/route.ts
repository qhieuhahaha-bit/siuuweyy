import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { safeNext } from "@/lib/safe-next";
import { authReady, supabaseKey, supabaseUrl } from "@/lib/supabase/config";

/** Google và liên kết trong email quay về đây để đổi mã lấy phiên đăng nhập. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const go = (path: string) => NextResponse.redirect(new URL(path, request.nextUrl.origin));
  const code = params.get("code");
  if (!authReady) return go("/dang-nhap");
  if (code) {
    const store = await cookies();
    const client = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll: () => store.getAll(),
        setAll: (list) => list.forEach(({ name, value, options }) => store.set(name, value, options)),
      },
    });
    const { error } = await client.auth.exchangeCodeForSession(code);
    if (!error) return go(safeNext(params.get("next")));
  }
  return go(`/dang-nhap?loi=${params.get("error") === "access_denied" && !params.get("error_code") ? "huy" : "lien-ket"}`);
}
