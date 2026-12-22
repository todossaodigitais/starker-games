import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { AiDifficulty } from '@/games/difficulty';
import {
  aiAcceptsTruco,
  aiWantsToCallTruco,
  callTruco,
  canCallTruco,
  chooseAiTrucoCard,
  createTrucoMatch,
  playTrucoCard,
  respondTruco,
  type TrucoState,
} from '@/games/trucoEngine';
import { PlayingCardFace } from './CardFaces';

export function TrucoTable({
  difficulty = 'medio',
  mode = 'ai',
}: {
  difficulty?: AiDifficulty;
  mode?: 'ai' | 'local';
}) {
  const [state, setState] = useState<TrucoState>(() => createTrucoMatch());

  useEffect(() => {
    if (mode !== 'ai' || state.matchWinner !== null) return;

    if (state.pendingTruco) {
      if (state.pendingTruco.by !== 0) return; // humano decide
      const timeout = window.setTimeout(() => {
        setState((prev) => respondTruco(prev, aiAcceptsTruco(prev, difficulty)));
      }, 900);
      return () => window.clearTimeout(timeout);
    }

    if (state.turn !== 1) return;

    const timeout = window.setTimeout(() => {
      setState((prev) => {
        if (prev.turn !== 1 || prev.pendingTruco || prev.matchWinner !== null) return prev;
        if (aiWantsToCallTruco(prev, difficulty)) return callTruco(prev, 1);
        const cardId = chooseAiTrucoCard(prev, difficulty);
        return cardId ? playTrucoCard(prev, 1, cardId) : prev;
      });
    }, 800);

    return () => window.clearTimeout(timeout);
  }, [state, mode, difficulty]);

  const isLocal = mode === 'local';
  const names: [string, string] = isLocal ? ['Jogador 1', 'Jogador 2'] : ['Você', 'IA Starker'];
  const viewerSeat: 0 | 1 = isLocal ? state.turn : 0;
  const rivalSeat: 0 | 1 = (viewerSeat === 0 ? 1 : 0) as 0 | 1;
  const viewerHand = state.hands[viewerSeat];
  const humanTurn = isLocal || state.turn === 0;

  const canPlayHumanCard =
    humanTurn &&
    state.turn !== null &&
    !state.pendingTruco &&
    state.matchWinner === null &&
    state.handWinner === null &&
    state.table[state.turn] === null;

  const pending = state.pendingTruco;
  const showTrucoResponse = pending !== null && (isLocal || pending.by === 1);
  const canHumanCallTruco =
    humanTurn &&
    state.matchWinner === null &&
    state.pendingTruco === null &&
    canCallTruco(state, state.turn);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      {/* Placar */}
      <div className="flex w-full max-w-lg items-center justify-between gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3 py-1.5 text-[11px]">
        <span className="font-semibold text-white">
          {names[0]}: <strong className="text-[#F5D37A]">{state.scores[0]}</strong>
        </span>
        <Badge variant="gold">Mão vale {state.handValue}</Badge>
        <span className="font-semibold text-[#A9B4C7]">
          {names[1]}: <strong className="text-white">{state.scores[1]}</strong>
        </span>
      </div>

      <div className="w-full max-w-lg rounded-2xl border border-[#D4A94F]/40 bg-[#173A22] p-4 shadow-xl">
        {/* Oponente */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#F5D37A]">{names[rivalSeat]}</span>
          <Badge variant="navy">{state.hands[rivalSeat].length} cartas</Badge>
        </div>
        <div className="mt-1.5 flex justify-center gap-1">
          {state.hands[rivalSeat].map((card) => (
            <PlayingCardFace key={card.id} hidden size="sm" />
          ))}
        </div>

        {/* Mesa */}
        <div className="my-4 flex items-center justify-center gap-5">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] text-[#A9B4C7]">{names[0]}</span>
            {state.table[0] ? (
              <PlayingCardFace card={state.table[0]} />
            ) : (
              <div className="h-20 w-14 rounded-lg border border-dashed border-[#A9B4C7]/35" />
            )}
          </div>
          <span className="font-display text-lg font-black text-[#F5D37A]">VS</span>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] text-[#A9B4C7]">{names[1]}</span>
            {state.table[1] ? (
              <PlayingCardFace card={state.table[1]} />
            ) : (
              <div className="h-20 w-14 rounded-lg border border-dashed border-[#A9B4C7]/35" />
            )}
          </div>
        </div>

        {/* Mão de quem está jogando */}
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold text-white">
            {isLocal ? `${names[viewerSeat]} — mão` : 'Sua mão'}
          </span>
          <Badge variant="gold">{viewerHand.length} cartas</Badge>
        </div>
        <div className="flex justify-center gap-2">
          {viewerHand.map((card) => (
            <PlayingCardFace
              key={card.id}
              card={card}
              highlight={canPlayHumanCard}
              onClick={
                canPlayHumanCard
                  ? () => setState(playTrucoCard(state, state.turn, card.id))
                  : undefined
              }
            />
          ))}
        </div>
      </div>

      {/* Ações */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {showTrucoResponse && pending ? (
          <>
            <Button variant="premium" onClick={() => setState(respondTruco(state, true))}>
              Aceitar Truco ({pending.value})
            </Button>
            <Button variant="secondary" onClick={() => setState(respondTruco(state, false))}>
              Correr
            </Button>
          </>
        ) : canHumanCallTruco ? (
          <Button variant="premium" onClick={() => setState(callTruco(state, state.turn))}>
            Pedir Truco
          </Button>
        ) : null}

        {state.matchWinner !== null ? (
          <>
            <Badge variant="success">
              {isLocal
                ? `${names[state.matchWinner]} ganhou a partida!`
                : state.matchWinner === 0
                  ? 'Você ganhou a partida!'
                  : 'IA ganhou a partida!'}
            </Badge>
            <Button variant="premium" onClick={() => setState(createTrucoMatch())}>
              Nova partida
            </Button>
          </>
        ) : null}
      </div>

      <p className="max-w-md text-center text-[10px] text-[#A9B4C7]">
        Truco Paulista simplificado: cada mão tem 3 rodadas e vence quem fizer 2. O Truco aumenta
        o valor da mão (1 → 3 → 6 → 9 → 12). Primeiro a 12 pontos vence.
        {isLocal ? ' No modo local, cada jogador vê a própria mão na sua vez.' : ''}
      </p>
    </div>
  );
}
