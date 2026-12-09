// paystack-webhook: Paystack calls this by itself when a payment succeeds.
// This is the safety net: access is granted even if the customer closes
// their browser before returning to the site.
// Every request is checked with Paystack's signature, so nobody can fake it.
import { createClient } from "npm:@supabase/supabase-js@2";

const encoder = new TextEncoder();

function hexToBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function signatureIsValid(rawBody: string, signature: string, secret: string) {
  if (!/^[0-9a-f]{128}$/i.test(signature)) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["verify"],
  );
  // crypto.subtle.verify compares in constant time
  return crypto.subtle.verify("HMAC", key, hexToBytes(signature), encoder.encode(rawBody));
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const paystackKey = Deno.env.get("PAYSTACK_SECRET_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!paystackKey || !supabaseUrl || !serviceKey) {
    console.error("Missing server configuration");
    return new Response("Server not configured", { status: 500 });
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-paystack-signature") ?? "";
  if (!(await signatureIsValid(rawBody, signature, paystackKey))) {
    return new Response("Invalid signature", { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    if (event?.event !== "charge.success") return new Response("ignored", { status: 200 });

    const reference: string = event?.data?.reference ?? "";
    if (!/^hc_[a-f0-9]{32}$/.test(reference)) return new Response("ignored", { status: 200 });

    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

    const { data: payment } = await admin
      .from("payments")
      .select("reference, status, amount_pesewas, currency")
      .eq("reference", reference)
      .maybeSingle();
    if (!payment) {
      console.error("Webhook for unknown reference", reference);
      return new Response("ignored", { status: 200 });
    }
    if (payment.status === "success") return new Response("already applied", { status: 200 });

    // Don't trust the webhook body alone: ask Paystack to confirm.
    const res = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${paystackKey}` } },
    );
    const data = await res.json().catch(() => null);
    const tx = data?.data;
    if (!res.ok || !data?.status || tx?.status !== "success") {
      return new Response("not confirmed", { status: 200 });
    }
    if (tx.amount !== payment.amount_pesewas || tx.currency !== payment.currency || tx.reference !== reference) {
      console.error("Payment mismatch for", reference);
      return new Response("mismatch", { status: 200 });
    }

    const { error } = await admin.rpc("apply_payment", {
      p_reference: reference,
      p_paystack_id: String(tx.id),
    });
    if (error) {
      console.error("apply_payment failed", error.message);
      return new Response("error", { status: 500 }); // Paystack will retry
    }
    return new Response("ok", { status: 200 });
  } catch (err) {
    console.error("webhook error", err);
    return new Response("error", { status: 500 });
  }
});
