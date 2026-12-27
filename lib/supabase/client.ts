"use client";
import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { authReady, supabaseKey, supabaseUrl } from "./config";

let client: SupabaseClient | null = null;
export function supabase() {
  if (!authReady) return null;
  return (client ??= createBrowserClient(supabaseUrl, supabaseKey));
}
