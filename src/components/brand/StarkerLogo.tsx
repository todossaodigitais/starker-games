import officialLogo from '@/assets/brand/starker-logo-oficial.png';

export type StarkerLogoVariant =
  | 'horizontal'
  | 'vertical'
  | 'icon'
  | 'mono-light'
  | 'mono-dark'
  | 'emblem';

export interface StarkerLogoProps {
  variant?: StarkerLogoVariant;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSlogan?: boolean;
  className?: string;
}

const ICON_SIZES: Record<NonNullable<StarkerLogoProps['size']>, number> = {
  sm: 32,
  md: 42,
  lg: 56,
  xl: 88,
};

function CrownedShieldSvg({
  size,
  mono,
}: {
  size: number;
  mono?: 'light' | 'dark';
}) {
  const strokeColor =
    mono === 'light' ? '#FFFFFF' : mono === 'dark' ? '#0A183D' : 'url(#starkerGoldGrad)';
  const shieldFill =
    mono === 'light'
      ? 'rgba(255,255,255,0.08)'
      : mono === 'dark'
        ? 'rgba(10,24,61,0.08)'
        : 'url(#starkerNavyGrad)';
  const gemColor = mono === 'light' ? '#0A183D' : mono === 'dark' ? '#FFFFFF' : '#0F2A5A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {!mono ? (
        <defs>
          <linearGradient id="starkerGoldGrad" x1="20" y1="10" x2="108" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D37A" />
            <stop offset="50%" stopColor="#D4A94F" />
            <stop offset="100%" stopColor="#A67C2E" />
          </linearGradient>
          <linearGradient id="starkerNavyGrad" x1="64" y1="30" x2="64" y2="116" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#133166" />
            <stop offset="100%" stopColor="#0A183D" />
          </linearGradient>
        </defs>
      ) : null}

      {/* Crown */}
      <path
        d="M42 32L37 17L51 25L64 10L77 25L91 17L86 32H42Z"
        fill={mono ? strokeColor : 'url(#starkerGoldGrad)'}
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon points="64,18 68,24 64,29 60,24" fill={gemColor} />

      {/* Shield */}
      <path
        d="M27 40L64 31L101 40V71C101 94 84 110 64 118C44 110 27 94 27 71V40Z"
        fill={shieldFill}
        stroke={strokeColor}
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* Crowned S */}
      <path
        d="M80 51H56C50.5 51 47 54.5 47 59.5C47 64.5 50.5 67.5 56 68.5L72 71C77.5 72 81 75 81 80.5C81 86 76.5 90 70 90H46"
        stroke={strokeColor}
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarkerLogo({
  variant = 'horizontal',
  size = 'md',
  showSlogan = false,
  className = '',
}: StarkerLogoProps) {
  const iconSize = ICON_SIZES[size];

  if (variant === 'emblem') {
    const emblemHeights = {
      sm: 'h-12',
      md: 'h-20',
      lg: 'h-32',
      xl: 'h-44',
    };
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <img
          src={officialLogo}
          alt="Emblema oficial STARKER GAMES"
          className={`${emblemHeights[size]} w-auto object-contain drop-shadow-[0_10px_28px_rgba(212,169,79,0.28)]`}
        />
        {showSlogan ? (
          <span className="mt-2 font-display text-[11px] font-bold tracking-[0.22em] text-[#F5D37A]">
            JOGUE. CONECTE-SE. COMPITA.
          </span>
        ) : null}
      </div>
    );
  }

  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`} aria-label="STARKER GAMES">
        <CrownedShieldSvg size={iconSize} />
      </span>
    );
  }

  const isMonoLight = variant === 'mono-light';
  const isMonoDark = variant === 'mono-dark';
  const monoMode = isMonoLight ? 'light' : isMonoDark ? 'dark' : undefined;

  const titleClass =
    size === 'sm'
      ? 'text-base'
      : size === 'md'
        ? 'text-lg'
        : size === 'lg'
          ? 'text-2xl'
          : 'text-3xl';

  const subClass = size === 'sm' ? 'text-[9px]' : 'text-[10px]';

  if (variant === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <CrownedShieldSvg size={iconSize} mono={monoMode} />
        <div className="mt-2 flex flex-col items-center leading-none">
          <span
            className={`font-display font-extrabold tracking-[0.16em] ${titleClass} ${
              isMonoLight ? 'text-white' : isMonoDark ? 'text-[#0A183D]' : 'starker-gold-text'
            }`}
          >
            STARKER
          </span>
          <span
            className={`mt-1 font-display font-semibold tracking-[0.38em] ${subClass} ${
              isMonoLight ? 'text-white/80' : isMonoDark ? 'text-[#0A183D]/80' : 'text-[#A9B4C7]'
            }`}
          >
            GAMES
          </span>
          {showSlogan ? (
            <span className="mt-2 font-display text-[10px] font-semibold tracking-[0.2em] text-[#F5D37A]">
              JOGUE. CONECTE-SE. COMPITA.
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <CrownedShieldSvg size={iconSize} mono={monoMode} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.14em] ${titleClass} ${
            isMonoLight ? 'text-white' : isMonoDark ? 'text-[#0A183D]' : 'starker-gold-text'
          }`}
        >
          STARKER
        </span>
        <span
          className={`mt-0.5 font-display font-semibold tracking-[0.34em] ${subClass} ${
            isMonoLight ? 'text-white/80' : isMonoDark ? 'text-[#0A183D]/80' : 'text-[#A9B4C7]'
          }`}
        >
          GAMES
        </span>
        {showSlogan ? (
          <span className="mt-1 font-display text-[9px] font-semibold tracking-[0.18em] text-[#F5D37A]">
            JOGUE. CONECTE-SE. COMPITA.
          </span>
        ) : null}
      </div>
    </div>
  );
}
