import { useEffect, useState, FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { supabase } from "@/lib/supabase";
import { safeRedirect } from "@/lib/redirect";
import { useAuth } from "@/contexts/AuthContext";

const credentialsSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(255),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password is too long"),
});

const Auth = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const redirectTo = safeRedirect(searchParams.get("redirect"));

  useEffect(() => {
    if (!loading && user) navigate(redirectTo, { replace: true });
  }, [loading, user, navigate, redirectTo]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = credentialsSchema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth?redirect=${encodeURIComponent(redirectTo)}`,
          },
        });
        if (error) {
          toast.error(error.message);
        } else if (!data.session) {
          setCheckEmail(true);
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) toast.error("Invalid email or password");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <SEO title="Log in or sign up" description="Log in to access CSS lessons and projects." />
      <section className="py-20">
        <div className="section-container max-w-md">
          <div className="rounded-xl border border-border bg-card p-8">
            {checkEmail ? (
              <div className="text-center">
                <h1 className="text-2xl font-bold mb-3">Check your email</h1>
                <p className="text-muted-foreground">
                  We sent a confirmation link to <strong>{email}</strong>. Click it, then come
                  back here and log in.
                </p>
              </div>
            ) : (
              <>
                <h1 className="text-2xl font-bold mb-6 text-center">
                  {mode === "login" ? "Welcome back" : "Create your account"}
                </h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" variant="hero" size="lg" className="w-full" disabled={busy}>
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                    {mode === "login" ? "Log in" : "Sign up"}
                  </Button>
                </form>
                <p className="text-sm text-muted-foreground text-center mt-6">
                  {mode === "login" ? "New here?" : "Already have an account?"}{" "}
                  <button
                    type="button"
                    className="text-primary font-medium hover:underline"
                    onClick={() => setMode(mode === "login" ? "signup" : "login")}
                  >
                    {mode === "login" ? "Create an account" : "Log in"}
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Auth;
