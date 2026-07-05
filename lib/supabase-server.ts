import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
  throw new Error("Missing Supabase env vars.");
}

if (!supabaseSecretKey.startsWith("sb_secret_")) {
  throw new Error("SUPABASE_SECRET_KEY is not a Supabase secret key.");
}

export const supabaseServer = createClient(supabaseUrl, supabaseSecretKey);