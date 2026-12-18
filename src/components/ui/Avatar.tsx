export interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
  premiumFrame?: boolean;
  colorSeed?: string;
}

const SIZE_CLASSES = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Avatar({
  name,
  size = 'md',
  online,
  premiumFrame = false,
  colorSeed,
}: AvatarProps) {
  const initials = getInitials(name);
  const bg = colorSeed || 'from-[#1B4287] to-[#0A183D]';

  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={`flex items-center justify-center rounded-full bg-gradient-to-br ${bg} font-display font-bold text-white ${SIZE_CLASSES[size]} ${
          premiumFrame
            ? 'ring-2 ring-[#D4A94F] ring-offset-2 ring-offset-[#0A183D] shadow-[0_0_16px_rgba(212,169,79,0.35)]'
            : 'border border-[#A9B4C7]/30'
        }`}
        aria-label={name}
      >
        {initials}
      </div>
      {typeof online === 'boolean' ? (
        <span
          className={`absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-[#0A183D] ${
            online ? 'bg-[#22C55E]' : 'bg-[#A9B4C7]/50'
          }`}
          title={online ? 'Online' : 'Offline'}
        />
      ) : null}
    </div>
  );
}
