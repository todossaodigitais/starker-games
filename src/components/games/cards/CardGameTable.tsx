import type { AiDifficulty } from '@/games/difficulty';
import { BlackjackTable } from './BlackjackTable';
import { PairsTable } from './PairsTable';
import { TrucoTable } from './TrucoTable';
import { UnoTable } from './UnoTable';

export const CARD_GAME_SLUGS = ['uno-starker', 'truco', 'vinte-e-um', 'pares-de-3'];

export function CardGameTable({
  slug,
  difficulty,
  mode = 'ai',
}: {
  slug: string;
  difficulty: AiDifficulty;
  mode?: 'ai' | 'local';
}) {
  switch (slug) {
    case 'vinte-e-um':
      return <BlackjackTable difficulty={difficulty} />;
    case 'pares-de-3':
      return <PairsTable difficulty={difficulty} mode={mode} />;
    case 'uno-starker':
      return <UnoTable difficulty={difficulty} mode={mode} />;
    case 'truco':
      return <TrucoTable difficulty={difficulty} mode={mode} />;
    default:
      return null;
  }
}
