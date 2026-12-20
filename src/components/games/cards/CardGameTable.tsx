import type { AiDifficulty } from '@/games/difficulty';
import { BlackjackTable } from './BlackjackTable';
import { PairsTable } from './PairsTable';
import { TrucoTable } from './TrucoTable';
import { UnoTable } from './UnoTable';

export const CARD_GAME_SLUGS = ['uno-starker', 'truco', 'vinte-e-um', 'pares-de-3'];

export function CardGameTable({
  slug,
  difficulty,
}: {
  slug: string;
  difficulty: AiDifficulty;
}) {
  switch (slug) {
    case 'vinte-e-um':
      return <BlackjackTable difficulty={difficulty} />;
    case 'pares-de-3':
      return <PairsTable />;
    case 'uno-starker':
      return <UnoTable />;
    case 'truco':
      return <TrucoTable />;
    default:
      return null;
  }
}
