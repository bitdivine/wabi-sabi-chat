import { Button } from '@/components/ui/button';
import { LogIn, LogOut, Loader2, UserCircle } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useGetCallerUserProfile } from '../hooks/useQueries';

interface AuthControlProps {
  onProfileClick?: () => void;
}

export function AuthControl({ onProfileClick }: AuthControlProps) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: userProfile } = useGetCallerUserProfile();

  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();

  const handleSignOut = async () => {
    await clear();
    // Clear all cached queries to ensure clean state on logout
    queryClient.clear();
  };

  if (isAuthenticated) {
    return (
      <div className="flex items-center gap-2">
        {userProfile && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onProfileClick}
            className="font-light tracking-wide text-jungle-foreground hover:bg-jungle-accent/20"
          >
            <UserCircle className="w-4 h-4 mr-2" />
            {userProfile.name}
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSignOut}
          className="font-light tracking-wide text-jungle-foreground hover:bg-jungle-accent/20"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign out
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={login}
      disabled={isLoggingIn}
      className="font-light tracking-wide glow-on-hover border-jungle-accent/40 text-jungle-foreground hover:bg-jungle-accent/20"
    >
      {isLoggingIn ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <LogIn className="w-4 h-4 mr-2" />
          Sign in
        </>
      )}
    </Button>
  );
}
