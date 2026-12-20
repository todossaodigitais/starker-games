import { useState } from 'react';
import { Hand, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  createBlackjackRound,
  handValue,
  hitBlackjack,
  standBlackjack,
  type BlackjackState,
} from '@/games/blackjackEngine';
import type { AiDifficulty } from '@/games/difficulty';
import { PlayingCardFace } from './CardFaces';

export function BlackjackTable({ difficulty }: { difficulty: AiDifficulty }) {
  const [state, setState] = useState<BlackjackState>(() => createBlackjackRound());

  const finished = state.status !== 'playing';
  const playerTotal = handValue(state.playerHand);
  const dealerTotal = state.dealerHidden ? '?' : handValue(state.dealerHand);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <div className="w-full max-w-md rounded-2xl border border-[#D4A94F]/40 bg-[#173A22] p-4 shadow-xl">
        {/* Banca */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#F5D37A]">Banca</span>
          <Badge variant="navy">{dealerTotal === '?' ? '?' : `${dealerTotal} pontos`}</Badge>
        </div>
        <div className="mt-2 flex min-h-24 items-center justify-center gap-2">
          {state.dealerHand.map((card, index) => (
            <PlayingCardFace
              key={card.id}
              card={card}
              hidden={state.dealerHidden && index === 1}
            />
          ))}
        </div>

        {/* Status */}
        <div className="my-3 rounded-xl border border-[#D4A94F]/30 bg-[#0A183D]/60 px-3 py-2 text-center text-xs text-[#F5D37A]">
          {state.message}
        </div>

        {/* Jogador */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white">Você</span>
          <Badge variant="gold">{playerTotal} pontos</Badge>
        </div>
        <div className="mt-2 flex min-h-24 items-center justify-center gap-2">
          {state.playerHand.map((card) => (
            <PlayingCardFace key={card.id} card={card} />
          ))}
        </div>

        {/* Ações */}
        <div className="mt-4 flex justify-center gap-2">
          {finished ? (
            <Button
              variant="premium"
              onClick={() => setState(createBlackjackRound(state.deck))}
            >
              Nova rodada
            </Button>
          ) : (
            <>
              <Button
                variant="premium"
                leftIcon={<Plus className="h-4 w-4" />}
                onClick={() => setState(hitBlackjack(state))}
              >
                Comprar
              </Button>
              <Button
                variant="secondary"
                leftIcon={<Hand className="h-4 w-4" />}
                onClick={() => setState(standBlackjack(state, difficulty))}
              >
                Parar
              </Button>
            </>
          )}
        </div>
      </div>

      <p className="max-w-md text-center text-[10px] text-[#A9B4C7]">
        Chegue perto de 21 sem estourar. A banca compra até 17 e o nível escolhido muda a
        estratégia dela.
      </p>
    </div>
  );
}
