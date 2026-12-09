import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { supabase, PRICE_GHS, ACCESS_DAYS } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

const included = [
  "All 11 CSS lessons: selectors, box model, Flexbox, Grid, animations and more",
  "All hands-on projects with the live code editor",
  "Pay with MTN MoMo, Telecel Cash or AirtelTigo Money",
  `${ACCESS_DAYS} days of access per payment. Pay again any time to add more days`,
];

const Pricing = () => {
  const { user, loading, isSubscribed, expiresAt } = useAuth();
  const [busy, setBusy] = useState(false);

  const startPayment = async () => {
    setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("start-payment");
      if (error || !data?.authorization_url) {
        toast.error("Could not start the payment. Please try again.");
        return;
      }
      const url = new URL(data.authorization_url);
      if (url.protocol !== "https:" || !url.hostname.endsWith("paystack.com")) {
        toast.error("Unexpected payment link. Payment cancelled for your safety.");
        return;
      }
      window.location.href = url.toString();
    } catch {
      toast.error("Could not start the payment. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="Pricing"
        description={`Get all CSS lessons and projects for GHS ${PRICE_GHS} per ${ACCESS_DAYS} days. Pay with Mobile Money.`}
      />
      <section className="py-20">
        <div className="section-container max-w-xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-3">Simple pricing</h1>
            <p className="text-muted-foreground">HTML lessons are free forever. Unlock the rest below.</p>
          </div>

          <div className="rounded-xl border border-primary/40 bg-card p-8">
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-extrabold">GHS {PRICE_GHS}</span>
              <span className="text-muted-foreground">/ {ACCESS_DAYS} days</span>
            </div>

            <ul className="space-y-3 mb-8">
              {included.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {isSubscribed && expiresAt && (
              <p className="mb-4 text-sm rounded-lg bg-primary/10 text-primary px-4 py-3">
                Your access is active until {expiresAt.toLocaleDateString()}. Paying again adds{" "}
                {ACCESS_DAYS} more days on top.
              </p>
            )}

            {loading ? (
              <Button size="xl" className="w-full" disabled>
                <Loader2 className="h-5 w-5 animate-spin" />
              </Button>
            ) : user ? (
              <Button variant="hero" size="xl" className="w-full" onClick={startPayment} disabled={busy}>
                {busy && <Loader2 className="h-5 w-5 animate-spin" />}
                {isSubscribed ? `Add ${ACCESS_DAYS} days` : "Pay with Mobile Money"}
              </Button>
            ) : (
              <Button asChild variant="hero" size="xl" className="w-full">
                <Link to="/auth?redirect=/pricing">Log in to subscribe</Link>
              </Button>
            )}

            <p className="mt-6 flex items-start gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
              Payments are processed by Paystack. Your Mobile Money number and PIN are entered on
              Paystack&apos;s secure page and are never seen or stored by this website.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
