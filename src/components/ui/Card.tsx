import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'gold' | 'subtle';
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_MAP = {
  none: '',
  sm: 'p-3.5',
  md: 'p-5',
  lg: 'p-6',
};

export function Card({
  variant = 'default',
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  const variantClass =
    variant === 'gold'
      ? 'starker-surface-gold'
      : variant === 'subtle'
        ? 'bg-[#0F2A5A]/55 border border-[#A9B4C7]/15'
        : 'starker-surface';

  const interactiveClass = interactive
    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4A94F]/55 hover:shadow-[0_14px_34px_rgba(4,10,28,0.55)]'
    : '';

  return (
    <div
      className={`rounded-2xl ${variantClass} ${PADDING_MAP[padding]} ${interactiveClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  className = '',
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-4 flex flex-wrap items-center justify-between gap-3 ${className}`}>
      <div>
        <h2 className="font-display text-lg font-bold tracking-tight text-white">{title}</h2>
        {subtitle ? <p className="mt-0.5 text-xs text-[#A9B4C7]">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
