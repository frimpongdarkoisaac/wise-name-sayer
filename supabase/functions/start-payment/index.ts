// start-payment: logged-in user clicks "Pay" -> we create a Paystack payment
// page for GHS 5 (mobile money) and return its link.
// The PRICE is decided here on the server. The browser can never change it.
import { createClient } from "npm:@supabase/supabase-js@2";

const PRICE_PESEWAS = 500; // GHS 5.00  (100 pesewas = 1 cedi). Change here later.
const CURRENCY = "GHS";

const siteUrl = (Deno.env.get("SITE_URL") ?? "").replace(/\/$/, "");

function corsHeaders(req: Request) {
  const origin = req.headers.get("origin") ?? "";
  const allowed = origin === siteUrl || /^http:\/\/localhost:\d+$/.test(origin);
  return {
    "Access-Control-Allow-Origin": allowed ? origin : siteUrl,
    "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}

function json(body: unknown, status: number, cors: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  const cors = corsHeaders(req);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);

  try {
    const paystackKey = Deno.env.get("PAYSTACK_SECRET_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!paystackKey || !siteUrl || !supabaseUrl || !serviceKey) {
      console.error("Missing server configuration");
      return json({ error: "Payments are not configured yet" }, 500, cors);
    }

    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

    // Who is asking? Verify the login token with Supabase.
    const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
    const { data: userData, error: userErr } = await admin.auth.getUser(token);
    const user = userData?.user;
    if (userErr || !user || !user.email) {
      return json({ error: "Please log in first" }, 401, cors);
    }

    // Simple spam guard: max 5 payment attempts per 10 minutes per user.
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await admin
      .from("payments")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("created_at", since);
    if ((count ?? 0) >= 5) {
      return json({ error: "Too many attempts. Please wait a few minutes." }, 429, cors);
    }

    const reference = `hc_${crypto.randomUUID().replaceAll("-", "")}`;

    const { error: insertErr } = await admin.from("payments").insert({
      user_id: user.id,
      reference,
      amount_pesewas: PRICE_PESEWAS,
      currency: CURRENCY,
    });
    if (insertErr) {
      console.error("insert payment failed", insertErr.message);
      return json({ error: "Could not start payment" }, 500, cors);
    }

    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${paystackKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: user.email,
        amount: PRICE_PESEWAS,
        currency: CURRENCY,
        reference,
        channels: ["mobile_money"],
        callback_url: `${siteUrl}/payment/callback`,
        metadata: { user_id: user.id },
      }),
    });
    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.status || !data?.data?.authorization_url) {
      console.error("Paystack initialize failed:", data?.message);
      await admin.from("payments").update({ status: "failed" }).eq("reference", reference).eq("status", "pending");
      return json({ error: "The payment provider could not start the payment" }, 502, cors);
    }

    return json({ authorization_url: data.data.authorization_url, reference }, 200, cors);
  } catch (err) {
    console.error("start-payment error", err);
    return json({ error: "Something went wrong" }, 500, cors);
  }
});
