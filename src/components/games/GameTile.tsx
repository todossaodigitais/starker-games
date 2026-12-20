import type { MouseEvent } from 'react';
import { Wifi } from 'lucide-react';
import { GameArtThumb } from '@/components/games/GameArtThumb';
import type { GameAvailability, GameCollectionItem } from '@/services/demoData';

export const STATUS_STYLES: Record<GameAvailability, string> = {
  Disponível: 'bg-[#22C55E]/15 text-[#4ADE80] border-[#22C55E]/30',
  'Em breve': 'bg-[#F5D37A]/15 text-[#F5D37A] border-[#D4A94F]/30',
  'Em desenvolvimento': 'bg-[#38BDF8]/15 text-[#7DD3FC] border-[#38BDF8]/30',
};

export const STATUS_LABELS: Record<GameAvailability, string> = {
  Disponível: 'Jogável',
  'Em breve': 'Em breve',
  'Em desenvolvimento': 'Em dev',
};

interface GameTileProps {
  item: GameCollectionItem;
  onClick: () => void;
}

export function GameTile({ item, onClick }: GameTileProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Impede que o clique no jogo também dispare a abertura da coleção.
    event.stopPropagation();
    onClick();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group flex flex-col items-center rounded-2xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/60 p-2.5 text-center transition-all hover:-translate-y-1 hover:border-[#D4A94F]/70 hover:bg-[#0F2A5A]/90 hover:shadow-lg focus:outline-none"
    >
      <div className="flex w-full items-center justify-between gap-1">
        <span
          className={`rounded-full border px-1.5 py-0.5 text-[9px] font-bold ${STATUS_STYLES[item.status]}`}
        >
          {STATUS_LABELS[item.status]}
        </span>
        {item.modalities.includes('Online') ? (
          <Wifi className="h-2.5 w-2.5 text-[#22C55E]" aria-label="Suporta Online" />
        ) : null}
      </div>

      <GameArtThumb
        slug={item.slug ?? item.id}
        size="sm"
        className="my-1.5 transition-transform duration-200 group-hover:scale-105"
      />

      <h3 className="w-full truncate font-display text-xs font-bold text-white group-hover:text-[#F5D37A]">
        {item.name}
      </h3>
      <p className="text-[10px] text-[#A9B4C7]">{item.players}</p>

      <div className="mt-1.5 flex flex-wrap justify-center gap-1">
        {item.modalities.map((mode) => (
          <span
            key={mode}
            className="rounded-full border border-[#A9B4C7]/15 bg-[#0A183D]/80 px-1.5 py-0.5 text-[8px] font-semibold text-[#A9B4C7]"
          >
            {mode}
          </span>
        ))}
      </div>
    </button>
  );
}
