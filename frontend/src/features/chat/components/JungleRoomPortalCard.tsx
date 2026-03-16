import type { RoomId } from '../../../backend';

interface JungleRoomPortalCardProps {
  roomId: RoomId;
  roomName: string;
  isSelected: boolean;
  onClick: () => void;
}

export function JungleRoomPortalCard({ roomId, roomName, isSelected, onClick }: JungleRoomPortalCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        group relative w-full overflow-hidden rounded-2xl
        transition-all duration-500 ease-out
        ${isSelected 
          ? 'jungle-portal-selected scale-[1.02]' 
          : 'jungle-portal hover:scale-[1.01]'
        }
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jungle-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background
      `}
      aria-label={`Enter ${roomName} portal`}
      aria-pressed={isSelected}
    >
      {/* Portal background with layered depth */}
      <div className="absolute inset-0 jungle-portal-bg opacity-90" />
      
      {/* Animated mist overlay */}
      <div className={`
        absolute inset-0 jungle-mist opacity-0 
        transition-opacity duration-700
        ${isSelected ? 'opacity-40' : 'group-hover:opacity-30'}
      `} />
      
      {/* Glow effect */}
      <div className={`
        absolute inset-0 jungle-glow-effect opacity-0
        transition-opacity duration-500
        ${isSelected ? 'opacity-60' : 'group-hover:opacity-40'}
      `} />
      
      {/* Foliage frame overlay */}
      <div className="absolute inset-0 jungle-foliage-frame pointer-events-none" />
      
      {/* Content */}
      <div className="relative px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Portal icon indicator */}
          <div className={`
            w-3 h-3 rounded-full 
            transition-all duration-500
            ${isSelected 
              ? 'bg-jungle-glow shadow-jungle-glow-strong animate-pulse-slow' 
              : 'bg-jungle-accent/60 group-hover:bg-jungle-glow/80 group-hover:shadow-jungle-glow'
            }
          `} />
          
          <span className={`
            font-light tracking-wide text-left
            transition-colors duration-300
            ${isSelected 
              ? 'text-jungle-glow font-normal' 
              : 'text-jungle-foreground group-hover:text-jungle-glow/90'
            }
          `}>
            {roomName}
          </span>
        </div>
        
        {/* Entry indicator */}
        <div className={`
          text-xs font-light tracking-wider uppercase
          transition-all duration-300
          ${isSelected 
            ? 'text-jungle-glow opacity-100' 
            : 'text-jungle-muted opacity-0 group-hover:opacity-70'
          }
        `}>
          {isSelected ? 'Active' : 'Enter'}
        </div>
      </div>
      
      {/* Bottom highlight */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-[2px]
        transition-all duration-500
        ${isSelected 
          ? 'bg-gradient-to-r from-transparent via-jungle-glow to-transparent opacity-100' 
          : 'bg-gradient-to-r from-transparent via-jungle-accent/40 to-transparent opacity-0 group-hover:opacity-60'
        }
      `} />
    </button>
  );
}
