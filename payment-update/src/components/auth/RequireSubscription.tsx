import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Lock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { useAuth } from "@/contexts/AuthContext";
import { PRICE_GHS, ACCESS_DAYS } from "@/lib/supabase";

const RequireSubscription = ({ children }: { children: ReactNode }) => {
  const { user, loading, isSubscribed } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <Layout>
        <div className="section-container py-32 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Loading" />
        </div>
      </Layout>
    );
  }

  if (user && isSubscribed) return <>{children}</>;

  const redirect = encodeURIComponent(location.pathname + location.search);

  return (
    <Layout>
      <SEO
        title="Premium content"
        description="CSS lessons and projects are available with a subscription."
      />
      <section className="py-24">
        <div className="section-container max-w-xl text-center">
          <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Lock className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-4">This content is for subscribers</h1>
          <p className="text-muted-foreground mb-8">
            All CSS lessons and hands-on projects are included with a subscription of
            GHS {PRICE_GHS} for {ACCESS_DAYS} days, paid with Mobile Money. The HTML lessons
            are always free.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {user ? (
              <Button asChild variant="hero" size="lg">
                <Link to="/pricing">Subscribe - GHS {PRICE_GHS}</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="hero" size="lg">
                  <Link to={`/auth?redirect=${redirect}`}>Log in or sign up</Link>
                </Button>
                <Button asChild variant="heroOutline" size="lg">
                  <Link to="/pricing">See pricing</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RequireSubscription;
