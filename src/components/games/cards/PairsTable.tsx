import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  chooseAiPairsDiscard,
  chooseAiPairsDraw,
  countPairs,
  createPairsMatch,
  discardPairsCard,
  drawPairsCard,
  type PairsState,
} from '@/games/pairsEngine';
import { PlayingCardFace } from './CardFaces';

export function PairsTable() {
  const [state, setState] = useState<PairsState>(() => createPairsMatch());

  useEffect(() => {
    if (state.winner !== null || state.turn !== 1) return;

    const timeout = window.setTimeout(() => {
      setState((prev) => {
        if (prev.turn !== 1 || prev.winner !== null) return prev;
        if (prev.phase === 'draw') {
          return drawPairsCard(prev, chooseAiPairsDraw(prev));
        }
        const cardId = chooseAiPairsDiscard(prev);
        return cardId ? discardPairsCard(prev, cardId) : prev;
      });
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [state]);

  const human = state.seats[0];
  const ai = state.seats[1];
  const isHumanTurn = state.turn === 0 && state.winner === null;
  const topDiscard = state.discard[state.discard.length - 1];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      {/* Placar */}
      <div className="flex w-full max-w-xl items-center justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3 py-1.5 text-[11px]">
        <span className="font-semibold text-white">
          Você: <strong className="text-[#F5D37A]">{countPairs(human.hand)}/3 pares</strong>
        </span>
        <Badge variant={state.turn === 0 ? 'gold' : 'navy'}>
          {state.winner !== null
            ? 'Partida encerrada'
            : state.turn === 0
              ? 'Sua vez'
              : 'Vez da IA'}
        </Badge>
        <span className="font-semibold text-[#A9B4C7]">
          IA: <strong className="text-white">{countPairs(ai.hand)}/3</strong>
        </span>
      </div>

      {/* Mesa */}
      <div className="w-full max-w-xl rounded-2xl border border-[#D4A94F]/40 bg-[#173A22] p-4 shadow-xl">
        {/* Oponente */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#F5D37A]">IA Starker</span>
          <Badge variant="navy">{ai.hand.length} cartas</Badge>
        </div>
        <div className="mt-1.5 flex justify-center gap-1">
          {ai.hand.map((card) => (
            <PlayingCardFace key={card.id} hidden size="sm" />
          ))}
        </div>

        {/* Centro: monte e descarte */}
        <div className="my-4 flex items-center justify-center gap-8">
          <button
            type="button"
            disabled={!isHumanTurn || state.phase !== 'draw'}
            onClick={() => setState(drawPairsCard(state, 'deck'))}
            className="flex flex-col items-center gap-1 disabled:cursor-default"
          >
            <span className="flex h-20 w-14 items-center justify-center rounded-lg border-2 border-[#D4A94F]/60 bg-[linear-gradient(135deg,#0F2A5A,#081331)] font-display text-lg font-black text-[#D4A94F] shadow-md">
              S
            </span>
            <span className="text-[10px] text-[#A9B4C7]">Monte ({state.deck.length})</span>
          </button>

          <div className="flex flex-col items-center gap-1">
            {topDiscard ? <PlayingCardFace card={topDiscard} /> : null}
            <span className="text-[10px] text-[#A9B4C7]">Descarte</span>
            {isHumanTurn && state.phase === 'draw' && topDiscard ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setState(drawPairsCard(state, 'discard'))}
              >
                Pegar
              </Button>
            ) : null}
          </div>
        </div>

        {/* Jogador */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white">Você</span>
          <Badge variant="gold">
            {countPairs(human.hand)} par{countPairs(human.hand) === 1 ? '' : 'es'}
          </Badge>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-1.5">
          {human.hand.map((card) => (
            <PlayingCardFace
              key={card.id}
              card={card}
              highlight={isHumanTurn && state.phase === 'discard'}
              onClick={
                isHumanTurn && state.phase === 'discard'
                  ? () => setState(discardPairsCard(state, card.id))
                  : undefined
              }
            />
          ))}
        </div>

        {isHumanTurn && state.phase === 'discard' ? (
          <p className="mt-2 text-center text-[11px] font-semibold text-[#F5D37A]">
            Escolha uma carta para descartar.
          </p>
        ) : null}
      </div>

      {/* Resultado */}
      {state.winner !== null ? (
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#D4A94F]/40 bg-[#0A183D] px-4 py-2.5">
          <p className="font-display text-sm font-bold text-white">
            {state.winner === 0 ? 'Você formou 3 pares e venceu!' : 'A IA venceu com 3 pares.'}
          </p>
          <Button size="sm" variant="premium" onClick={() => setState(createPairsMatch())}>
            Nova partida
          </Button>
        </div>
      ) : null}

      <p className="max-w-md text-center text-[10px] text-[#A9B4C7]">
        Compre uma carta e descarte outra: quem formar 3 pares primeiro vence.
      </p>
    </div>
  );
}
