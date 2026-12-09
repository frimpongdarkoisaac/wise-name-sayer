// verify-payment: after paying, the browser asks "did my payment go through?".
// We never take the browser's word for it: we ask Paystack directly,
// check the amount, and only then grant access.
import { createClient } from "npm:@supabase/supabase-js@2";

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
    if (!paystackKey || !supabaseUrl || !serviceKey) {
      console.error("Missing server configuration");
      return json({ error: "Payments are not configured yet" }, 500, cors);
    }
    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

    const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
    const { data: userData, error: userErr } = await admin.auth.getUser(token);
    const user = userData?.user;
    if (userErr || !user) return json({ error: "Please log in first" }, 401, cors);

    const body = await req.json().catch(() => ({}));
    const reference = typeof body?.reference === "string" ? body.reference : "";
    if (!/^hc_[a-f0-9]{32}$/.test(reference)) {
      return json({ error: "Invalid reference" }, 400, cors);
    }

    // The payment must exist AND belong to this user.
    const { data: payment } = await admin
      .from("payments")
      .select("reference, user_id, status, amount_pesewas, currency")
      .eq("reference", reference)
      .eq("user_id", user.id)
      .maybeSingle();
    if (!payment) return json({ error: "Payment not found" }, 404, cors);
    if (payment.status === "success") return json({ status: "success" }, 200, cors);

    const res = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${paystackKey}` } },
    );
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.status) {
      // Paystack doesn't know it yet (customer may not have approved on their phone).
      return json({ status: "pending" }, 200, cors);
    }

    const tx = data.data;
    if (tx.status === "success") {
      const amountOk = tx.amount === payment.amount_pesewas && tx.currency === payment.currency;
      if (!amountOk || tx.reference !== reference) {
        console.error("Payment mismatch for", reference);
        return json({ status: "failed" }, 200, cors);
      }
      const { error: rpcErr } = await admin.rpc("apply_payment", {
        p_reference: reference,
        p_paystack_id: String(tx.id),
      });
      if (rpcErr) {
        console.error("apply_payment failed", rpcErr.message);
        return json({ status: "pending" }, 200, cors);
      }
      return json({ status: "success" }, 200, cors);
    }

    if (tx.status === "failed" || tx.status === "reversed") {
      await admin.from("payments").update({ status: "failed" }).eq("reference", reference).eq("status", "pending");
      return json({ status: "failed" }, 200, cors);
    }

    return json({ status: "pending" }, 200, cors);
  } catch (err) {
    console.error("verify-payment error", err);
    return json({ error: "Something went wrong" }, 500, cors);
  }
});
