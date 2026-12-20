import type { ReactNode } from 'react';
import type { TableThemeVariant } from '@/services/demoData';

interface FrameStyle {
  frame: string;
  edge: string;
  glow: string;
}

const FRAME_STYLES: Record<TableThemeVariant, FrameStyle> = {
  classic: {
    frame:
      'border-[#3A2412] bg-[linear-gradient(150deg,#7A4E27_0%,#4A2C14_45%,#2B1809_100%)] shadow-[0_30px_70px_rgba(0,0,0,0.65),inset_0_2px_0_rgba(245,211,122,0.35),inset_0_-6px_14px_rgba(0,0,0,0.55)]',
    edge: 'border-[#F5D37A]/25',
    glow: 'via-[#F5D37A]/50',
  },
  imperial: {
    frame:
      'border-[#15120E] bg-[linear-gradient(150deg,#3B332A_0%,#1E1A15_50%,#0C0A08_100%)] shadow-[0_30px_70px_rgba(0,0,0,0.75),inset_0_2px_0_rgba(212,169,79,0.5),inset_0_-6px_14px_rgba(0,0,0,0.6)]',
    edge: 'border-[#D4A94F]/45',
    glow: 'via-[#D4A94F]/70',
  },
  marble: {
    frame:
      'border-[#B7B2A8] bg-[linear-gradient(150deg,#F2EFE8_0%,#CFC8BB_45%,#8E8577_100%)] shadow-[0_30px_70px_rgba(0,0,0,0.55),inset_0_2px_0_rgba(255,255,255,0.8),inset_0_-6px_14px_rgba(0,0,0,0.35)]',
    edge: 'border-[#6B5A3E]/40',
    glow: 'via-white/80',
  },
  emerald: {
    frame:
      'border-[#0F3B2A] bg-[linear-gradient(150deg,#1E6B4E_0%,#0E3B29_50%,#062018_100%)] shadow-[0_30px_70px_rgba(0,0,0,0.65),inset_0_2px_0_rgba(245,211,122,0.45),inset_0_-6px_14px_rgba(0,0,0,0.55)]',
    edge: 'border-[#F5D37A]/35',
    glow: 'via-[#F5D37A]/60',
  },
  neon: {
    frame:
      'border-[#1A0F2E] bg-[linear-gradient(150deg,#271447_0%,#120A24_50%,#05030C_100%)] shadow-[0_30px_70px_rgba(0,0,0,0.8),0_0_28px_rgba(56,189,248,0.25),inset_0_2px_0_rgba(232,121,249,0.5),inset_0_-6px_14px_rgba(0,0,0,0.6)]',
    edge: 'border-[#E879F9]/40',
    glow: 'via-[#38BDF8]/70',
  },
};

/**
 * Moldura de mesa 3D padrão do clube (madeira, profundidade e perspectiva).
 * Temas alternativos comprados na loja trocam apenas o acabamento visual
 * da visão de quem equipou o item.
 */
export function Game3DTable({
  variant = 'classic',
  children,
}: {
  variant?: TableThemeVariant;
  children: ReactNode;
}) {
  const style = FRAME_STYLES[variant];

  return (
    <div className="flex h-full min-h-0 w-full items-center justify-center [perspective:1600px]">
      <div
        className={`relative flex h-full max-h-full w-full max-w-[min(96vw,1150px)] items-center justify-center rounded-[26px] border-4 p-1 [transform:rotateX(2deg)] [transform-style:preserve-3d] sm:border-[7px] sm:p-2.5 ${style.frame}`}
      >
        {/* Brilhos das bordas */}
        <div className={`pointer-events-none absolute inset-1 rounded-[20px] border ${style.edge}`} />
        <div
          className={`pointer-events-none absolute inset-x-8 top-1 h-px bg-gradient-to-r from-transparent to-transparent ${style.glow}`}
        />

        <div className="relative flex h-full min-h-0 w-full min-w-0 items-center justify-center overflow-hidden rounded-[18px]">
          {children}
        </div>
      </div>
    </div>
  );
}
