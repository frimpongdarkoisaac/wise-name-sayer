import { createClient } from "@supabase/supabase-js";

// Both of these values are PUBLIC by design (they are meant to be in the website).
// Real secrets (Paystack secret key etc.) live only inside Supabase, never here.
const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ?? "https://fntcqqmhbsaqkevveaim.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  "sb_publishable_mOwWSeCLGAsuo6GK9ShWug_eoVJkBe2";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

// For DISPLAY only. The real price is set on the server in
// supabase/functions/start-payment/index.ts (PRICE_PESEWAS). Change both together.
export const PRICE_GHS = 5;
export const ACCESS_DAYS = 30;
