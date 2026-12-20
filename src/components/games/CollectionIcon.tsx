import {
  Brain,
  Dices,
  Gamepad2,
  Landmark,
  Layers,
  PartyPopper,
  Puzzle,
  Shapes,
  Target,
  Type,
} from 'lucide-react';
import type { GameCollectionIcon } from '@/services/demoData';

const COLLECTION_ICONS: Record<GameCollectionIcon, typeof Dices> = {
  board: Dices,
  cards: Layers,
  retro: Gamepad2,
  logic: Brain,
  misc: Shapes,
  party: PartyPopper,
  words: Type,
  puzzle: Puzzle,
  business: Landmark,
  solo: Target,
};

export function CollectionIcon({
  icon,
  className,
}: {
  icon: GameCollectionIcon;
  className?: string;
}) {
  const Icon = COLLECTION_ICONS[icon];
  return <Icon className={className} aria-hidden="true" />;
}
