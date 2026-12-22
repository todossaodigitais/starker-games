import type { ReactNode } from 'react';

interface GameArtThumbProps {
  slug: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function GameArtThumb({ slug, className = '', size = 'md' }: GameArtThumbProps) {
  const sizeClasses = {
    sm: 'h-16 w-16 min-w-16 text-xs',
    md: 'h-24 w-24 min-w-24 text-sm',
    lg: 'h-32 w-32 min-w-32 text-base',
  }[size];

  const renderArtwork = (): ReactNode => {
    switch (slug) {
      case 'xadrez':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="goldKnight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5D37A" />
                <stop offset="100%" stopColor="#D4A94F" />
              </linearGradient>
              <radialGradient id="knightGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1E4287" />
                <stop offset="100%" stopColor="#0B1A40" />
              </radialGradient>
            </defs>
            <rect width="100" height="100" rx="18" fill="url(#knightGlow)" />
            {/* Checkerboard subtle background */}
            <rect x="15" y="15" width="35" height="35" fill="white" fillOpacity="0.04" />
            <rect x="50" y="50" width="35" height="35" fill="white" fillOpacity="0.04" />
            {/* Stylized Knight Piece */}
            <path
              d="M32 75H68V71C68 69 66 67 63 66C59 65 59 62 60 58C62 50 67 42 63 33C60 26 53 23 48 23C47 23 46 21 44 21C42 21 41 23 39 24C37 25 35 25 34 27C31 31 32 37 36 40C33 42 30 46 30 52C30 58 32 63 32 67V75Z"
              fill="url(#goldKnight)"
              stroke="#FBF0B9"
              strokeWidth="1.5"
            />
            {/* Knight Mane lines */}
            <path d="M57 32C59 36 58 41 55 45" stroke="#0A183D" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M52 26C54 30 53 35 50 38" stroke="#0A183D" strokeWidth="1.5" strokeLinecap="round" />
            {/* Eye */}
            <circle cx="43" cy="31" r="2" fill="#0A183D" />
            {/* Base platform */}
            <rect x="28" y="74" width="44" height="6" rx="3" fill="#D4A94F" stroke="#FBF0B9" strokeWidth="1" />
          </svg>
        );

      case 'domino':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="domTileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>
              <linearGradient id="domBack" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#193B7A" />
                <stop offset="100%" stopColor="#09173B" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" rx="18" fill="url(#domBack)" />
            {/* Tile 1 (Tilted 6:6) */}
            <g transform="rotate(-15 45 50)">
              <rect x="22" y="24" width="30" height="52" rx="4" fill="url(#domTileGrad)" stroke="#CBD5E1" strokeWidth="1.5" />
              <line x1="24" y1="50" x2="50" y2="50" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" />
              {/* 6 pips top */}
              <circle cx="28" cy="30" r="2" fill="#0F172A" />
              <circle cx="44" cy="30" r="2" fill="#0F172A" />
              <circle cx="28" cy="37" r="2" fill="#0F172A" />
              <circle cx="44" cy="37" r="2" fill="#0F172A" />
              <circle cx="28" cy="44" r="2" fill="#0F172A" />
              <circle cx="44" cy="44" r="2" fill="#0F172A" />
              {/* 6 pips bottom */}
              <circle cx="28" cy="56" r="2" fill="#D4A94F" />
              <circle cx="44" cy="56" r="2" fill="#D4A94F" />
              <circle cx="28" cy="63" r="2" fill="#D4A94F" />
              <circle cx="44" cy="63" r="2" fill="#D4A94F" />
              <circle cx="28" cy="70" r="2" fill="#D4A94F" />
              <circle cx="44" cy="70" r="2" fill="#D4A94F" />
            </g>
            {/* Tile 2 (Tilted 5:4 overlapping) */}
            <g transform="rotate(18 62 55)">
              <rect x="48" y="26" width="28" height="48" rx="4" fill="#F8FAFC" stroke="#D4A94F" strokeWidth="1.5" />
              <line x1="50" y1="50" x2="74" y2="50" stroke="#D4A94F" strokeWidth="1.2" />
              {/* 5 pips top */}
              <circle cx="54" cy="33" r="1.8" fill="#0F172A" />
              <circle cx="70" cy="33" r="1.8" fill="#0F172A" />
              <circle cx="62" cy="38" r="1.8" fill="#D4A94F" />
              <circle cx="54" cy="43" r="1.8" fill="#0F172A" />
              <circle cx="70" cy="43" r="1.8" fill="#0F172A" />
            </g>
          </svg>
        );

      case 'jogo-da-velha':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#09183E" />
            {/* Grid lines */}
            <line x1="38" y1="20" x2="38" y2="80" stroke="#334E7B" strokeWidth="3" strokeLinecap="round" />
            <line x1="62" y1="20" x2="62" y2="80" stroke="#334E7B" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="38" x2="80" y2="38" stroke="#334E7B" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="62" x2="80" y2="62" stroke="#334E7B" strokeWidth="3" strokeLinecap="round" />
            {/* X in gold */}
            <line x1="24" y1="24" x2="34" y2="34" stroke="#F5D37A" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="34" y1="24" x2="24" y2="34" stroke="#F5D37A" strokeWidth="3.5" strokeLinecap="round" />
            {/* O in cyan/blue */}
            <circle cx="50" cy="50" r="7" stroke="#38BDF8" strokeWidth="3" />
            {/* Another X in gold */}
            <line x1="66" y1="66" x2="76" y2="76" stroke="#D4A94F" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="76" y1="66" x2="66" y2="76" stroke="#D4A94F" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        );

      case 'pontos-e-quadrados':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0B1A40" />
            {/* Captured box */}
            <rect x="30" y="30" width="25" height="25" rx="3" fill="#D4A94F" fillOpacity="0.25" stroke="#F5D37A" strokeWidth="2" />
            <text x="42.5" y="47" textAnchor="middle" fill="#F5D37A" fontSize="12" fontWeight="bold">S</text>
            {/* Active connecting lines */}
            <line x1="55" y1="30" x2="80" y2="30" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="30" y1="55" x2="30" y2="80" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="55" y1="55" x2="80" y2="55" stroke="#D4A94F" strokeWidth="2" strokeLinecap="round" />
            {/* Grid Dots */}
            {[30, 55, 80].map((x) =>
              [30, 55, 80].map((y) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#FFFFFF" />
              ))
            )}
          </svg>
        );

      case 'damas':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0C1B42" />
            {/* Dark Piece */}
            <circle cx="42" cy="46" r="16" fill="#1E293B" stroke="#D4A94F" strokeWidth="2" />
            <circle cx="42" cy="46" r="10" stroke="#475569" strokeWidth="1.5" />
            {/* Ivory Piece with Crown (Dama) */}
            <circle cx="58" cy="56" r="16" fill="#F8FAFC" stroke="#D4A94F" strokeWidth="2" />
            <circle cx="58" cy="56" r="10" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Crown icon on Ivory king */}
            <path d="M52 59L54 53L58 56L62 53L64 59H52Z" fill="#D4A94F" stroke="#F5D37A" strokeWidth="0.8" />
          </svg>
        );

      case 'truco':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0F2450" />
            {/* Card 1 */}
            <rect x="25" y="25" width="28" height="42" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" transform="rotate(-12 39 46)" />
            {/* Card 2 (Top) */}
            <rect x="44" y="24" width="30" height="45" rx="4" fill="#FFFBEB" stroke="#D4A94F" strokeWidth="1.5" transform="rotate(10 59 46)" />
            {/* Gold Zap / Sword on top card */}
            <text x="52" y="42" fill="#B45309" fontSize="11" fontWeight="bold">4</text>
            <path d="M60 40L63 35L66 40L63 45Z" fill="#D4A94F" />
          </svg>
        );

      case 'ligar-4':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0B2252" />
            <rect x="16" y="20" width="68" height="60" rx="8" fill="#12367A" stroke="#D4A94F" strokeWidth="2" />
            {/* Quatro peças douradas em linha */}
            {[26, 40, 54, 68].map((cx) => (
              <circle key={cx} cx={cx} cy="50" r="5.2" fill="#F5D37A" stroke="#FBF0B9" strokeWidth="1.2" />
            ))}
            {/* Peças azuis */}
            <circle cx="26" cy="66" r="5.2" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.2" />
            <circle cx="40" cy="66" r="5.2" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.2" />
            <circle cx="54" cy="66" r="5.2" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.2" />
            <circle cx="26" cy="34" r="5.2" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.2" />
          </svg>
        );

      case 'reversi':
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0F4025" />
            <rect x="16" y="16" width="68" height="68" rx="8" fill="#14532D" stroke="#D4A94F" strokeWidth="2" />
            <circle cx="34" cy="34" r="9" fill="#F0E6D2" stroke="#FFFDF8" strokeWidth="1.5" />
            <circle cx="66" cy="34" r="9" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
            <circle cx="34" cy="66" r="9" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
            <circle cx="66" cy="66" r="9" fill="#F0E6D2" stroke="#FFFDF8" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="9" fill="#F5D37A" stroke="#FBF0B9" strokeWidth="1.5" />
          </svg>
        );

      default:
        // Generic elegant board emblem
        return (
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0C1B42" />
            <circle cx="50" cy="50" r="24" stroke="#D4A94F" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="14" fill="#132F67" stroke="#F5D37A" strokeWidth="1.5" />
            <path d="M50 40L53 47H60L54 51L56 58L50 54L44 58L46 51L40 47H47L50 40Z" fill="#F5D37A" />
          </svg>
        );
    }
  };

  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl shadow-md transition-transform duration-200 ${sizeClasses} ${className}`}>
      {renderArtwork()}
    </div>
  );
}
