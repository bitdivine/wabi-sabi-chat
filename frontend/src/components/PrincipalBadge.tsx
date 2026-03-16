import { useInternetIdentity } from '../hooks/useInternetIdentity';

export function PrincipalBadge() {
  const { identity } = useInternetIdentity();

  if (!identity || identity.getPrincipal().isAnonymous()) {
    return null;
  }

  const principal = identity.getPrincipal().toString();
  const shortPrincipal = `${principal.slice(0, 5)}...${principal.slice(-3)}`;

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm glow-subtle">
      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
      <span className="text-xs font-light tracking-wide text-primary">
        {shortPrincipal}
      </span>
    </div>
  );
}
