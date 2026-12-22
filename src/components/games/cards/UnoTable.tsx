import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { AiDifficulty } from '@/games/difficulty';
import {
  canPlayUnoCard,
  chooseAiUnoAction,
  createUnoMatch,
  drawUnoCard,
  playUnoCard,
  topUnoCard,
  UNO_COLORS,
  UNO_COLOR_LABELS,
  type UnoColor,
  type UnoState,
} from '@/games/unoEngine';
import { UnoCardFace } from './CardFaces';

const COLOR_DOTS: Record<UnoColor, string> = {
  red: 'bg-[#EF4444]',
  yellow: 'bg-[#F5D37A]',
  green: 'bg-[#22C55E]',
  blue: 'bg-[#38BDF8]',
};

export function UnoTable({
  difficulty = 'medio',
  mode = 'ai',
}: {
  difficulty?: AiDifficulty;
  mode?: 'ai' | 'local';
}) {
  const [state, setState] = useState<UnoState>(() => createUnoMatch());
  const [wildCardId, setWildCardId] = useState<string | null>(null);

  useEffect(() => {
    if (mode !== 'ai' || state.winner !== null || state.turn !== 1) return;

    const timeout = window.setTimeout(() => {
      setState((prev) => {
        if (prev.turn !== 1 || prev.winner !== null) return prev;
        const action = chooseAiUnoAction(prev, difficulty);
        if (!action) return drawUnoCard(prev, 1);
        return playUnoCard(prev, 1, action.cardId, action.chosenColor);
      });
    }, 800);

    return () => window.clearTimeout(timeout);
  }, [state, mode, difficulty]);

  const isLocal = mode === 'local';
  const names: [string, string] = isLocal ? ['Jogador 1', 'Jogador 2'] : ['Você', 'IA Starker'];
  const humanTurn = state.winner === null && (isLocal || state.turn === 0);
  const viewerSeat: 0 | 1 = isLocal ? state.turn : 0;
  const rivalSeat: 0 | 1 = (viewerSeat === 0 ? 1 : 0) as 0 | 1;
  const viewerHand = state.hands[viewerSeat];
  const rivalHand = state.hands[rivalSeat];
  const top = topUnoCard(state);
  const playable = viewerHand.filter((card) => canPlayUnoCard(state, card));

  const handlePlay = (cardId: string, color?: UnoColor) => {
    if (!humanTurn) return;
    const seat = state.turn;
    const card = state.hands[seat].find((item) => item.id === cardId);
    if (!card) return;
    if (card.color === 'wild' && !color) {
      setWildCardId(cardId);
      return;
    }
    setState((prev) => playUnoCard(prev, seat, cardId, color));
    setWildCardId(null);
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      {/* Placar */}
      <div className="flex w-full max-w-2xl items-center justify-between gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3 py-1.5 text-[11px]">
        <span className="font-semibold text-white">
          {names[0]}:{' '}
          <strong className="text-[#F5D37A]">{state.hands[0].length} cartas</strong>
        </span>
        <Badge variant={state.turn === 0 ? 'gold' : 'navy'}>
          {state.winner !== null
            ? `${names[state.winner]} venceu!`
            : state.turn === 0
              ? isLocal
                ? `Vez de ${names[0]}`
                : 'Sua vez'
              : isLocal
                ? `Vez de ${names[1]}`
                : 'Vez da IA'}
        </Badge>
        <span className="font-semibold text-[#A9B4C7]">
          {names[1]}:{' '}
          <strong className="text-white">{state.hands[1].length} cartas</strong>
        </span>
      </div>

      <div className="flex w-full max-w-2xl flex-col items-center gap-3 rounded-2xl border border-[#D4A94F]/40 bg-[#173A22] p-4 shadow-xl">
        {/* Oponente */}
        <div className="flex w-full items-center justify-between">
          <span className="text-xs font-bold text-[#F5D37A]">{names[rivalSeat]}</span>
          <div className="flex -space-x-3">
            {rivalHand.slice(0, 7).map((card) => (
              <UnoCardFace key={card.id} card={card} size="sm" />
            ))}
          </div>
        </div>

        {/* Mesa: descarte, cor ativa e monte */}
        <div className="my-2 flex items-center justify-center gap-8">
          <div className="flex flex-col items-center gap-1.5">
            <UnoCardFace card={top} size="lg" />
            <span className="text-[10px] text-[#A9B4C7]">Descarte</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-[9px] uppercase tracking-wide text-[#A9B4C7]">Cor ativa</span>
            <span className={`h-6 w-6 rounded-full border-2 border-white/50 ${COLOR_DOTS[state.activeColor]}`} />
            <span className="text-[10px] font-semibold text-white">
              {UNO_COLOR_LABELS[state.activeColor]}
            </span>
          </div>

          <button
            type="button"
            disabled={!humanTurn}
            onClick={() => setState((prev) => drawUnoCard(prev, prev.turn))}
            className="flex flex-col items-center gap-1 disabled:cursor-default"
          >
            <span className="flex h-24 w-16 items-center justify-center rounded-lg border-2 border-[#D4A94F]/60 bg-[linear-gradient(135deg,#0F2A5A,#081331)] font-display text-lg font-black text-[#D4A94F] shadow-md">
              S
            </span>
            <span className="text-[10px] text-[#A9B4C7]">Monte ({state.deck.length})</span>
          </button>
        </div>

        {/* Mão de quem está jogando */}
        <div className="flex w-full items-center justify-between">
          <span className="text-xs font-bold text-white">
            {isLocal ? `${names[viewerSeat]} — mão` : 'Sua mão'}
          </span>
          <Badge variant="gold">{playable.length} jogáveis</Badge>
        </div>
        <div className="flex w-full flex-wrap justify-center gap-1.5">
          {viewerHand.map((card) => (
            <UnoCardFace
              key={card.id}
              card={card}
              highlight={humanTurn && canPlayUnoCard(state, card)}
              onClick={humanTurn ? () => handlePlay(card.id) : undefined}
            />
          ))}
        </div>
      </div>

      {/* Escolha de cor para coringas */}
      {wildCardId ? (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#D4A94F]/40 bg-[#0A183D] px-4 py-2">
          <span className="text-xs font-semibold text-white">Escolha a cor:</span>
          {UNO_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => handlePlay(wildCardId, color)}
              className={`rounded-lg border border-white/30 px-3 py-1 text-[11px] font-bold text-white ${COLOR_DOTS[color]}`}
            >
              {UNO_COLOR_LABELS[color]}
            </button>
          ))}
          <Button size="sm" variant="ghost" onClick={() => setWildCardId(null)}>
            Cancelar
          </Button>
        </div>
      ) : null}

      {state.winner !== null ? (
        <Button
          variant="premium"
          onClick={() => {
            setState(createUnoMatch());
            setWildCardId(null);
          }}
        >
          Nova partida
        </Button>
      ) : (
        <p className="flex items-center gap-1.5 text-center text-[10px] text-[#A9B4C7]">
          <Layers className="h-3 w-3 text-[#F5D37A]" />
          Jogue uma carta da mesma cor ou do mesmo número. Coringas valem sempre.
        </p>
      )}
    </div>
  );
}
