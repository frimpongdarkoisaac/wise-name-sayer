import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";

type Status = "checking" | "success" | "failed" | "waiting" | "invalid";

const REFERENCE_PATTERN = /^hc_[a-f0-9]{32}$/;
const POLL_EVERY_MS = 4000;
const MAX_ATTEMPTS = 25; // about 100 seconds

const PaymentCallback = () => {
  const [searchParams] = useSearchParams();
  const { user, loading, refreshSubscription } = useAuth();
  const reference = searchParams.get("reference") ?? searchParams.get("trxref") ?? "";
  const [status, setStatus] = useState<Status>(
    REFERENCE_PATTERN.test(reference) ? "checking" : "invalid",
  );
  const running = useRef(false);

  const check = useCallback(async (): Promise<"success" | "failed" | "pending"> => {
    const { data, error } = await supabase.functions.invoke("verify-payment", {
      body: { reference },
    });
    if (error) return "pending";
    if (data?.status === "success") return "success";
    if (data?.status === "failed") return "failed";
    return "pending";
  }, [reference]);

  const run = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    setStatus("checking");
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const result = await check();
      if (result === "success") {
        await refreshSubscription();
        setStatus("success");
        running.current = false;
        return;
      }
      if (result === "failed") {
        setStatus("failed");
        running.current = false;
        return;
      }
      await new Promise((r) => setTimeout(r, POLL_EVERY_MS));
    }
    setStatus("waiting");
    running.current = false;
  }, [check, refreshSubscription]);

  useEffect(() => {
    if (!loading && user && REFERENCE_PATTERN.test(reference)) run();
  }, [loading, user, reference, run]);

  const body = () => {
    if (!loading && !user) {
      return (
        <>
          <h1 className="text-2xl font-bold mb-3">Please log in</h1>
          <p className="text-muted-foreground mb-6">
            Log in to the account you paid with and we will confirm your payment.
          </p>
          <Button asChild variant="hero" size="lg">
            <Link to={`/auth?redirect=${encodeURIComponent(`/payment/callback?reference=${reference}`)}`}>
              Log in
            </Link>
          </Button>
        </>
      );
    }
    switch (status) {
      case "success":
        return (
          <>
            <CheckCircle2 className="h-14 w-14 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-3">Payment confirmed</h1>
            <p className="text-muted-foreground mb-6">Thank you! Your access is now active.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild variant="hero" size="lg">
                <Link to="/css-guide">Start the CSS lessons</Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/projects">Open projects</Link>
              </Button>
            </div>
          </>
        );
      case "failed":
        return (
          <>
            <XCircle className="h-14 w-14 text-destructive mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-3">Payment did not go through</h1>
            <p className="text-muted-foreground mb-6">
              No money was taken. You can try again whenever you are ready.
            </p>
            <Button asChild variant="hero" size="lg">
              <Link to="/pricing">Try again</Link>
            </Button>
          </>
        );
      case "waiting":
        return (
          <>
            <Clock className="h-14 w-14 text-primary mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-3">Still waiting for confirmation</h1>
            <p className="text-muted-foreground mb-6">
              We have not received confirmation yet. If you approved the payment on your phone,
              please do not pay again. Your access will switch on automatically once it
              arrives. You can also check again now.
            </p>
            <Button variant="hero" size="lg" onClick={run}>
              Check again
            </Button>
          </>
        );
      case "invalid":
        return (
          <>
            <h1 className="text-2xl font-bold mb-3">Nothing to check</h1>
            <p className="text-muted-foreground mb-6">This payment link is not valid.</p>
            <Button asChild variant="hero" size="lg">
              <Link to="/pricing">Go to pricing</Link>
            </Button>
          </>
        );
      default:
        return (
          <>
            <Loader2 className="h-14 w-14 animate-spin text-primary mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-3">Confirming your payment...</h1>
            <p className="text-muted-foreground">
              If you were asked to approve the payment on your phone, please do that now. This
              page updates by itself.
            </p>
          </>
        );
    }
  };

  return (
    <Layout>
      <SEO title="Payment status" description="Checking your payment." />
      <section className="py-24">
        <div className="section-container max-w-lg text-center">{body()}</div>
      </section>
    </Layout>
  );
};

export default PaymentCallback;
