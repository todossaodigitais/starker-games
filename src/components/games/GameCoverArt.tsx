import { Crown, Gamepad2, Grid3X3, Shield, Sparkles } from 'lucide-react';

export function GameCoverArt({ gameId }: { gameId: string }) {
  if (gameId === 'domino') {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="dominoBg" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#14533C" />
            <stop offset="100%" stopColor="#09241B" />
          </radialGradient>
        </defs>
        <rect width="220" height="110" rx="12" fill="url(#dominoBg)" />
        {/* Left tilted tile */}
        <g transform="translate(52 24) rotate(-14)">
          <rect width="30" height="58" rx="5" fill="#F8F4EA" stroke="#D4A94F" strokeWidth="1.5" />
          <line x1="4" y1="29" x2="26" y2="29" stroke="#C5B99E" strokeWidth="1.5" />
          <circle cx="9" cy="10" r="2.3" fill="#1D4ED8" />
          <circle cx="21" cy="10" r="2.3" fill="#1D4ED8" />
          <circle cx="9" cy="17" r="2.3" fill="#1D4ED8" />
          <circle cx="21" cy="17" r="2.3" fill="#1D4ED8" />
          <circle cx="9" cy="24" r="2.3" fill="#1D4ED8" />
          <circle cx="21" cy="24" r="2.3" fill="#1D4ED8" />
          <circle cx="9" cy="39" r="2.3" fill="#16A34A" />
          <circle cx="15" cy="44" r="2.3" fill="#16A34A" />
          <circle cx="21" cy="49" r="2.3" fill="#16A34A" />
        </g>
        {/* Center tile */}
        <g transform="translate(95 18)">
          <rect width="30" height="58" rx="5" fill="#FFFDF8" stroke="#F5D37A" strokeWidth="1.8" />
          <line x1="4" y1="29" x2="26" y2="29" stroke="#C5B99E" strokeWidth="1.5" />
          <circle cx="9" cy="10" r="2.3" fill="#EA580C" />
          <circle cx="21" cy="10" r="2.3" fill="#EA580C" />
          <circle cx="15" cy="16" r="2.3" fill="#EA580C" />
          <circle cx="9" cy="22" r="2.3" fill="#EA580C" />
          <circle cx="21" cy="22" r="2.3" fill="#EA580C" />
          <circle cx="9" cy="39" r="2.3" fill="#EA580C" />
          <circle cx="21" cy="39" r="2.3" fill="#EA580C" />
          <circle cx="9" cy="49" r="2.3" fill="#EA580C" />
          <circle cx="21" cy="49" r="2.3" fill="#EA580C" />
        </g>
        {/* Right tilted tile */}
        <g transform="translate(138 20) rotate(13)">
          <rect width="30" height="58" rx="5" fill="#F8F4EA" stroke="#D4A94F" strokeWidth="1.5" />
          <line x1="4" y1="29" x2="26" y2="29" stroke="#C5B99E" strokeWidth="1.5" />
          <circle cx="15" cy="15" r="2.6" fill="#DC2626" />
          <circle cx="9" cy="39" r="2.3" fill="#7C3AED" />
          <circle cx="21" cy="39" r="2.3" fill="#7C3AED" />
          <circle cx="9" cy="49" r="2.3" fill="#7C3AED" />
          <circle cx="21" cy="49" r="2.3" fill="#7C3AED" />
        </g>
      </svg>
    );
  }

  if (gameId === 'damas') {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="damasBg" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#6B4A23" />
            <stop offset="100%" stopColor="#1B1209" />
          </radialGradient>
        </defs>
        <rect width="220" height="110" rx="12" fill="url(#damasBg)" />
        <g transform="translate(68 13)">
          <rect width="84" height="84" rx="6" fill="#4A3219" stroke="#D4A94F" strokeWidth="1.8" />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 6 }).map((__, c) => {
              const dark = (r + c) % 2 === 1;
              const x = 6 + c * 12;
              const y = 6 + r * 12;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width="12"
                    height="12"
                    fill={dark ? '#6B4828' : '#E7D8BE'}
                  />
                  {dark && r < 2 ? (
                    <circle cx={x + 6} cy={y + 6} r="4.3" fill="#1F242E" stroke="#94A3B8" strokeWidth="0.9" />
                  ) : null}
                  {dark && r >= 4 ? (
                    <circle cx={x + 6} cy={y + 6} r="4.3" fill="#F4EFE4" stroke="#D4A94F" strokeWidth="1" />
                  ) : null}
                </g>
              );
            })
          )}
        </g>
      </svg>
    );
  }

  if (gameId === 'xadrez') {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="chessBg" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#1E3F7D" />
            <stop offset="100%" stopColor="#091536" />
          </radialGradient>
        </defs>
        <rect width="220" height="110" rx="12" fill="url(#chessBg)" />
        <g transform="translate(68 13)">
          <rect width="84" height="84" rx="6" fill="#0A183D" stroke="#D4A94F" strokeWidth="1.6" />
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={6 + c * 18}
                y={6 + r * 18}
                width="18"
                height="18"
                fill={(r + c) % 2 === 0 ? '#1F478E' : '#0E2450'}
              />
            ))
          )}
          <text x="15" y="29" textAnchor="middle" fontSize="16" fill="#F5D37A">
            ♛
          </text>
          <text x="69" y="29" textAnchor="middle" fontSize="16" fill="#F5D37A">
            ♞
          </text>
          <text x="33" y="66" textAnchor="middle" fontSize="16" fill="#FFFFFF">
            ♔
          </text>
          <text x="51" y="66" textAnchor="middle" fontSize="16" fill="#FFFFFF">
            ♖
          </text>
        </g>
      </svg>
    );
  }

  if (gameId === 'jogo-da-velha') {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="tttBg" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#163264" />
            <stop offset="100%" stopColor="#091533" />
          </radialGradient>
        </defs>
        <rect width="220" height="110" rx="12" fill="url(#tttBg)" />
        <g transform="translate(72 17)">
          <rect width="76" height="76" rx="10" fill="#0B1B40" stroke="#334E86" strokeWidth="1.4" />
          <line x1="25" y1="6" x2="25" y2="70" stroke="#334E86" strokeWidth="1.6" />
          <line x1="51" y1="6" x2="51" y2="70" stroke="#334E86" strokeWidth="1.6" />
          <line x1="6" y1="25" x2="70" y2="25" stroke="#334E86" strokeWidth="1.6" />
          <line x1="6" y1="51" x2="70" y2="51" stroke="#334E86" strokeWidth="1.6" />
          {/* Blue X */}
          <path d="M10 10L20 20M20 10L10 20" stroke="#60A5FA" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M33 33L43 43M43 33L33 43" stroke="#60A5FA" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M56 56L66 66M66 56L56 66" stroke="#60A5FA" strokeWidth="3.2" strokeLinecap="round" />
          {/* Gold O */}
          <circle cx="61" cy="15" r="5.5" fill="none" stroke="#F5D37A" strokeWidth="3.2" />
          <circle cx="15" cy="61" r="5.5" fill="none" stroke="#F5D37A" strokeWidth="3.2" />
        </g>
      </svg>
    );
  }

  if (gameId === 'pontos-e-quadrados') {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="dotsBg" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#142C58" />
            <stop offset="100%" stopColor="#08132D" />
          </radialGradient>
        </defs>
        <rect width="220" height="110" rx="12" fill="url(#dotsBg)" />
        <g transform="translate(72 20)">
          {/* Highlighted Boxes */}
          <rect x="4" y="4" width="22" height="22" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="2.2" />
          <rect x="26" y="4" width="22" height="22" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="2.2" />
          <rect x="26" y="26" width="22" height="22" fill="#F5D37A" fillOpacity="0.22" stroke="#F5D37A" strokeWidth="2.2" />
          <rect x="48" y="26" width="22" height="22" fill="#F5D37A" fillOpacity="0.22" stroke="#F5D37A" strokeWidth="2.2" />
          {/* Dots */}
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => (
              <circle key={`${r}-${c}`} cx={4 + c * 22} cy={4 + r * 22} r="2.6" fill="#FFFFFF" />
            ))
          )}
        </g>
      </svg>
    );
  }

  if (gameId === 'ligar-4') {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="c4Bg" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#16418F" />
            <stop offset="100%" stopColor="#081331" />
          </radialGradient>
        </defs>
        <rect width="220" height="110" rx="12" fill="url(#c4Bg)" />
        <g transform="translate(68 13)">
          <rect width="84" height="84" rx="10" fill="#0C255C" stroke="#D4A94F" strokeWidth="2" />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 7 }).map((__, c) => {
              const isGoldRow = r === 3 && c >= 1 && c <= 4;
              const isGoldExtra = r === 4 && c === 2;
              const isBlue = (r === 1 && c === 2) || (r === 2 && c === 2) || (r === 4 && (c === 1 || c === 3)) || (r === 5 && c === 3);
              return (
                <g key={`${r}-${c}`}>
                  <circle cx={9 + c * 11} cy={9 + r * 11} r="4.6" fill="#081331" />
                  {isGoldRow || isGoldExtra ? (
                    <circle cx={9 + c * 11} cy={9 + r * 11} r="4.1" fill="#F5D37A" />
                  ) : null}
                  {isBlue ? <circle cx={9 + c * 11} cy={9 + r * 11} r="4.1" fill="#38BDF8" /> : null}
                </g>
              );
            })
          )}
        </g>
      </svg>
    );
  }

  if (gameId === 'reversi') {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="revBg" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#1B6B3C" />
            <stop offset="100%" stopColor="#06281A" />
          </radialGradient>
        </defs>
        <rect width="220" height="110" rx="12" fill="url(#revBg)" />
        <g transform="translate(68 13)">
          <rect width="84" height="84" rx="8" fill="#0F4025" stroke="#D4A94F" strokeWidth="2" />
          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={8 + c * 8.5}
                y={8 + r * 8.5}
                width="8.5"
                height="8.5"
                fill={(r + c) % 2 === 0 ? '#14532D' : '#0F4025'}
              />
            ))
          )}
          {[
            { r: 2, c: 2, dark: false },
            { r: 2, c: 5, dark: true },
            { r: 5, c: 2, dark: true },
            { r: 5, c: 5, dark: false },
            { r: 3, c: 3, dark: true },
            { r: 3, c: 4, dark: false },
            { r: 4, c: 3, dark: false },
            { r: 4, c: 4, dark: true },
            { r: 1, c: 4, dark: false },
            { r: 6, c: 3, dark: true },
          ].map(({ r, c, dark }) => (
            <circle
              key={`${r}-${c}`}
              cx={12.25 + c * 8.5}
              cy={12.25 + r * 8.5}
              r="3.6"
              fill={dark ? '#1E293B' : '#F0E6D2'}
              stroke={dark ? '#475569' : '#FFFDF8'}
              strokeWidth="0.8"
            />
          ))}
        </g>
      </svg>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#173A78] to-[#0A183D]">
      {gameId === 'ludo' ? (
        <Grid3X3 className="h-9 w-9 text-[#F5D37A]" />
      ) : gameId === 'batalha-naval' ? (
        <Shield className="h-9 w-9 text-[#F5D37A]" />
      ) : gameId === 'gamao' ? (
        <Crown className="h-9 w-9 text-[#F5D37A]" />
      ) : gameId === 'memoria' ? (
        <Sparkles className="h-9 w-9 text-[#F5D37A]" />
      ) : (
        <Gamepad2 className="h-9 w-9 text-[#F5D37A]" />
      )}
    </div>
  );
}
