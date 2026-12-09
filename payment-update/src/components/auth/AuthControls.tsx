import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { PRICE_GHS } from "@/lib/supabase";

interface AuthControlsProps {
  onNavigate?: () => void;
}

const AuthControls = ({ onNavigate }: AuthControlsProps) => {
  const { user, loading, isSubscribed, expiresAt, signOut } = useAuth();

  if (loading) return null;

  if (!user) {
    return (
      <Button asChild size="sm" onClick={onNavigate}>
        <Link to="/auth">Log in</Link>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {isSubscribed ? (
        <Link
          to="/pricing"
          onClick={onNavigate}
          title={expiresAt ? `Active until ${expiresAt.toLocaleDateString()}` : undefined}
          className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold"
        >
          Subscribed
        </Link>
      ) : (
        <Button asChild size="sm" onClick={onNavigate}>
          <Link to="/pricing">Subscribe - GHS {PRICE_GHS}</Link>
        </Button>
      )}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Log out"
        title={user.email ?? "Log out"}
        onClick={async () => {
          await signOut();
          onNavigate?.();
        }}
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default AuthControls;
