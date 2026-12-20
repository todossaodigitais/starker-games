import { useState } from 'react';
import { Dices } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  getLegalGammonMoves,
  type GammonMove,
  type GammonState,
} from '@/games/gammonEngine';

export interface GammonBoardProps {
  state: GammonState;
  localMode: boolean;
  onRoll: () => void;
  onMove: (move: GammonMove) => void;
}

// Fileira de cima: 12..23 (esquerda → direita). Fileira de baixo: 11..0.
const TOP_POINTS = Array.from({ length: 12 }, (_, i) => i + 12);
const BOTTOM_POINTS = Array.from({ length: 12 }, (_, i) => 11 - i);

export function GammonBoard({ state, localMode, onRoll, onMove }: GammonBoardProps) {
  const [selected, setSelected] = useState<number | 'bar' | null>(null);

  const legalMoves = getLegalGammonMoves(state);
  const currentIsHuman = state.turn === 'ivory' || localMode;
  const canRoll = currentIsHuman && state.dice.length === 0 && state.winner === null;

  const movesFromSelected =
    selected === null ? [] : legalMoves.filter((move) => move.from === selected);
  const canBearOff = movesFromSelected.some((move) => move.to === 'off');

  const handlePointClick = (point: number) => {
    if (!currentIsHuman || state.winner !== null) return;

    if (selected !== null) {
      const move = legalMoves.find((item) => item.from === selected && item.to === point);
      if (move) {
        onMove(move);
        setSelected(null);
        return;
      }
    }

    const hasMove = legalMoves.some((move) => move.from === point);
    setSelected(hasMove ? (selected === point ? null : point) : null);
  };

  const handleBearOff = () => {
    const move = movesFromSelected.find((item) => item.to === 'off');
    if (!move) return;
    onMove(move);
    setSelected(null);
  };

  const renderPoint = (point: number, isTop: boolean) => {
    const value = state.points[point];
    const owner = value > 0 ? 'ivory' : value < 0 ? 'dark' : null;
    const count = Math.abs(value);
    const shown = Math.min(count, 6);
    const isSelected = selected === point;
    const isTarget = movesFromSelected.some((move) => move.to === point);
    const canSelect = legalMoves.some((move) => move.from === point);

    return (
      <button
        key={point}
        type="button"
        onClick={() => handlePointClick(point)}
        aria-label={`Casa ${point + 1}${owner ? `, ${count} peça(s)` : ' vazia'}`}
        className={`relative h-full flex-1 overflow-hidden transition ${
          canSelect ? 'cursor-pointer' : 'cursor-default'
        } ${isSelected ? 'ring-2 ring-inset ring-[#F5D37A]' : ''}`}
      >
        {/* Triângulo da casa */}
        <span
          className="pointer-events-none absolute inset-x-0"
          style={{
            height: '62%',
            top: isTop ? 0 : undefined,
            bottom: isTop ? undefined : 0,
            clipPath: isTop
              ? 'polygon(0 0, 100% 0, 50% 100%)'
              : 'polygon(50% 0, 0 100%, 100% 100%)',
            background: point % 2 === 0 ? '#D8B98A' : '#5B3A1E',
            opacity: 0.5,
          }}
        />

        {/* Número da casa */}
        <span
          className={`pointer-events-none absolute inset-x-0 text-center text-[8px] font-bold text-white/60 ${
            isTop ? 'bottom-0.5' : 'top-0.5'
          }`}
        >
          {point + 1}
        </span>

        {/* Peças empilhadas */}
        <span
          className={`pointer-events-none absolute inset-0 flex flex-col items-center ${
            isTop ? 'justify-start pt-1' : 'justify-end pb-1'
          }`}
        >
          {Array.from({ length: shown }).map((_, index) => (
            <span
              key={index}
              className={`h-[clamp(12px,2.1vw,20px)] w-[clamp(12px,2.1vw,20px)] rounded-full border shadow-[0_2px_5px_rgba(0,0,0,0.55)] ${
                index > 0 ? '-mt-1.5' : ''
              } ${
                owner === 'ivory'
                  ? 'border-[#D5C7AE] bg-gradient-to-br from-[#FFFDF8] via-[#F0E6D2] to-[#CFC0A6]'
                  : 'border-[#475569] bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0B0F19]'
              }`}
            />
          ))}
          {count > 6 ? (
            <span className="mt-0.5 rounded-full bg-[#0A183D] px-1 text-[8px] font-bold text-[#F5D37A]">
              ×{count}
            </span>
          ) : null}
        </span>

        {/* Destaque de destino */}
        {isTarget ? (
          <span className="pointer-events-none absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22C55E] ring-4 ring-[#22C55E]/30" />
        ) : null}
      </button>
    );
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
      {/* HUD: vez, dados, barra, fora e rolar */}
      <div className="flex w-full max-w-[min(calc(100vw-40px),860px)] flex-wrap items-center justify-between gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3 py-1.5">
        <div className="flex items-center gap-2">
          <span
            className={`h-3 w-3 rounded-full ${
              state.turn === 'ivory' ? 'bg-[#F5D37A]' : 'bg-[#38BDF8]'
            }`}
          />
          <span className="text-[11px] font-bold text-white">
            Vez: {state.turn === 'ivory' ? 'Você (Marfim)' : localMode ? 'Jogador 2 (Preto)' : 'IA Starker (Preto)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="navy">Barra: {state.bar.ivory}/{state.bar.dark}</Badge>
          <Badge variant="gold">Fora: {state.off.ivory}/{state.off.dark}</Badge>

          <div className="flex items-center gap-1">
            {state.dice.length > 0 ? (
              state.dice.map((die, index) => (
                <span
                  key={`${die}-${index}`}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#D4A94F]/40 bg-[#0F2A5A] font-display text-sm font-extrabold text-[#F5D37A]"
                >
                  {die}
                </span>
              ))
            ) : (
              <span className="text-[10px] text-[#A9B4C7]">Sem dados</span>
            )}
          </div>

          {canRoll ? (
            <Button size="sm" variant="premium" leftIcon={<Dices className="h-3.5 w-3.5" />} onClick={onRoll}>
              Rolar
            </Button>
          ) : canBearOff ? (
            <Button size="sm" variant="secondary" onClick={handleBearOff}>
              Retirar peça
            </Button>
          ) : state.dice.length > 0 && currentIsHuman ? (
            <Badge variant="gold">Escolha a peça</Badge>
          ) : (
            <Badge variant="navy">{currentIsHuman ? 'Aguardando' : 'IA jogando...'}</Badge>
          )}
        </div>
      </div>

      {/* Tabuleiro */}
      <div className="relative mx-auto w-full max-w-[min(calc(100vw-40px),calc(100dvh-10.5rem),860px)] overflow-hidden rounded-2xl border-2 border-[#D4A94F]/50 bg-[linear-gradient(145deg,#3A2412,#1E1208)] p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.6)] sm:p-2">
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#F5D37A]/20 bg-[#173A22]">
          <div className="flex h-[30vh] max-h-[220px] min-h-[100px] w-full">
            {TOP_POINTS.map((point) => renderPoint(point, true))}
          </div>

          {/* Barra central */}
          <div className="flex h-8 items-center justify-center gap-3 border-y border-[#F5D37A]/20 bg-[#0F2A5A]/70 px-2">
            <button
              type="button"
              onClick={() => {
                const canUseBar = legalMoves.some((move) => move.from === 'bar');
                setSelected(selected === 'bar' ? null : canUseBar ? 'bar' : null);
              }}
              className={`flex items-center gap-1.5 rounded-lg border px-2 py-0.5 text-[10px] font-bold transition ${
                selected === 'bar'
                  ? 'border-[#F5D37A] bg-[#D4A94F]/20 text-[#F5D37A]'
                  : 'border-[#A9B4C7]/25 text-[#A9B4C7] hover:text-white'
              }`}
            >
              Barra
              <span className="flex items-center gap-0.5">
                {Array.from({ length: Math.min(state.bar.ivory, 4) }).map((_, index) => (
                  <span
                    key={`ivory-${index}`}
                    className="h-2.5 w-2.5 rounded-full border border-[#D5C7AE] bg-[#F0E6D2]"
                  />
                ))}
                {Array.from({ length: Math.min(state.bar.dark, 4) }).map((_, index) => (
                  <span
                    key={`dark-${index}`}
                    className="h-2.5 w-2.5 rounded-full border border-[#475569] bg-[#1E293B]"
                  />
                ))}
              </span>
            </button>

            <span className="text-[9px] text-[#A9B4C7]/70">
              Marfim vai para a esquerda · Preto para a direita
            </span>
          </div>

          <div className="flex h-[30vh] max-h-[220px] min-h-[100px] w-full">
            {BOTTOM_POINTS.map((point) => renderPoint(point, false))}
          </div>
        </div>
      </div>

      <p className="text-center text-[10px] text-[#A9B4C7]">
        Toque numa peça para ver os destinos possíveis. Peças na barra voltam antes de qualquer outra jogada.
      </p>
    </div>
  );
}
