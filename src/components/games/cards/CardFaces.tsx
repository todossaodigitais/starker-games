import { isRedSuit, type PlayingCard } from '@/games/cards';
import {
  UNO_COLOR_LABELS,
  UNO_VALUE_LABELS,
  type UnoCard,
  type UnoCardColor,
} from '@/games/unoEngine';

type CardSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<CardSize, string> = {
  sm: 'h-14 w-10 text-[10px]',
  md: 'h-20 w-14 text-xs',
  lg: 'h-24 w-16 text-sm',
};

export function PlayingCardFace({
  card,
  hidden = false,
  size = 'md',
  highlight = false,
  onClick,
  disabled = false,
}: {
  card?: PlayingCard;
  hidden?: boolean;
  size?: CardSize;
  highlight?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}) {
  if (hidden || !card) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} flex items-center justify-center rounded-lg border-2 border-[#D4A94F]/60 bg-[linear-gradient(135deg,#0F2A5A,#081331)] shadow-md`}
      >
        <span className="font-display font-black text-[#D4A94F]">S</span>
      </div>
    );
  }

  const red = isRedSuit(card.suit);
  const content = (
    <>
      <span
        className={`absolute top-0.5 left-1 font-bold leading-none ${
          red ? 'text-[#DC2626]' : 'text-[#0A183D]'
        }`}
      >
        {card.rank}
      </span>
      <span className={`text-2xl ${red ? 'text-[#DC2626]' : 'text-[#0A183D]'}`}>
        {card.suit}
      </span>
      <span
        className={`absolute right-1 bottom-0.5 rotate-180 font-bold leading-none ${
          red ? 'text-[#DC2626]' : 'text-[#0A183D]'
        }`}
      >
        {card.rank}
      </span>
    </>
  );

  const base = `${SIZE_CLASSES[size]} relative flex items-center justify-center rounded-lg border bg-[#FFFDF8] shadow-md transition ${
    highlight ? 'border-[#D4A94F] ring-2 ring-[#D4A94F]/50' : 'border-[#A9B4C7]/40'
  } ${
    onClick
      ? 'cursor-pointer hover:border-[#D4A94F] hover:shadow-[0_6px_16px_rgba(212,169,79,0.45)] hover:brightness-105 active:brightness-95 disabled:cursor-default disabled:hover:border-[#A9B4C7]/40 disabled:hover:shadow-md disabled:hover:brightness-100'
      : ''
  }`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} disabled={disabled} className={base}>
        {content}
      </button>
    );
  }

  return <div className={base}>{content}</div>;
}

const UNO_CARD_STYLES: Record<UnoCardColor, string> = {
  red: 'from-[#EF4444] to-[#7F1D1D] border-[#FCA5A5]',
  yellow: 'from-[#F5D37A] to-[#A16207] border-[#FDE68A]',
  green: 'from-[#22C55E] to-[#14532D] border-[#86EFAC]',
  blue: 'from-[#38BDF8] to-[#0C4A6E] border-[#BAE6FD]',
  wild: 'from-[#0F2A5A] via-[#1E1B4B] to-[#0A183D] border-[#D4A94F]',
};

export function UnoCardFace({
  card,
  size = 'md',
  highlight = false,
  onClick,
  disabled = false,
}: {
  card: UnoCard;
  size?: CardSize;
  highlight?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}) {
  const label = UNO_VALUE_LABELS[card.value];
  const colorLabel = card.color === 'wild' ? 'Coringa' : UNO_COLOR_LABELS[card.color];

  const className = `${SIZE_CLASSES[size]} relative flex flex-col items-center justify-center rounded-lg border-2 bg-gradient-to-br font-display font-black text-white shadow-md transition ${
    UNO_CARD_STYLES[card.color]
  } ${highlight ? 'ring-2 ring-[#F5D37A]' : ''} ${
    onClick
      ? 'cursor-pointer hover:ring-2 hover:ring-[#F5D37A] hover:brightness-110 active:brightness-95 disabled:cursor-default disabled:hover:ring-0 disabled:hover:brightness-100'
      : ''
  }`;

  const content = (
    <>
      <span className="text-base leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
        {label}
      </span>
      <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-wide opacity-80">
        {colorLabel}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} disabled={disabled} className={className}>
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}
