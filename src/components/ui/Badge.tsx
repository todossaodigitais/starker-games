import type { ReactNode } from 'react';

export type BadgeVariant = 'gold' | 'navy' | 'success' | 'danger' | 'neutral';

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  gold: 'bg-[#D4A94F]/15 text-[#F5D37A] border border-[#D4A94F]/40',
  navy: 'bg-[#173A78]/80 text-white border border-[#A9B4C7]/25',
  success: 'bg-[#22C55E]/15 text-[#4ADE80] border border-[#22C55E]/35',
  danger: 'bg-[#EF4444]/15 text-[#FCA5A5] border border-[#EF4444]/35',
  neutral: 'bg-white/5 text-[#A9B4C7] border border-white/10',
};

export function Badge({
  variant = 'neutral',
  icon,
  className = '',
  children,
}: {
  variant?: BadgeVariant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap ${BADGE_CLASSES[variant]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
