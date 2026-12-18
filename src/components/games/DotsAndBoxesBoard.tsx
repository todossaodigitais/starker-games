import { Bot, RotateCcw, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { DotsAndBoxesState, DotsMove } from '@/games/dotsAndBoxesEngine';

export interface DotsAndBoxesBoardProps {
  state: DotsAndBoxesState;
  mode: 'ai' | 'local';
  onModeChange: (mode: 'ai' | 'local') => void;
  onMove: (move: DotsMove) => void;
  onReset: (gridSize?: number) => void;
}

export function DotsAndBoxesBoard({
  state,
  mode,
  onModeChange,
  onMove,
  onReset,
}: DotsAndBoxesBoardProps) {
  const n = state.gridSize;
  const cells = n * 2 + 1;
  const boxDimension = n >= 6 ? '28px' : n === 5 ? '36px' : n === 4 ? '46px' : '58px';
  const dotDimension = '12px';

  return (
    <div className="space-y-4 flex flex-col items-center">
      {/* Opções de Modo e Tamanho da Grade */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          variant={mode === 'ai' ? 'premium' : 'secondary'}
          size="sm"
          leftIcon={<Bot className="h-4 w-4" />}
          onClick={() => onModeChange('ai')}
        >
          Contra IA
        </Button>
        <Button
          variant={mode === 'local' ? 'premium' : 'secondary'}
          size="sm"
          leftIcon={<Users className="h-4 w-4" />}
          onClick={() => onModeChange('local')}
        >
          2 Jogadores Local
        </Button>

        {/* Seletores de Grade: 3x3, 4x4, 5x5, 6x6 */}
        <div className="flex items-center gap-1 rounded-xl border border-[#A9B4C7]/20 bg-[#0A183D] p-1">
          {([3, 4, 5, 6] as const).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onReset(size)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                n === size
                  ? 'bg-[#D4A94F] text-[#0A183D]'
                  : 'text-[#A9B4C7] hover:text-white'
              }`}
            >
              {size}×{size}
            </button>
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          leftIcon={<RotateCcw className="h-4 w-4" />}
          onClick={() => onReset(n)}
        >
          Reiniciar
        </Button>
      </div>

      {/* Grade de Pontos e Caixas */}
      <div className="flex justify-center py-2 overflow-auto max-w-full">
        <div
          className="grid items-center justify-items-center rounded-2xl border border-[#D4A94F]/30 bg-[#0A183D]/90 p-4 sm:p-6 shadow-2xl"
          style={{
            gridTemplateColumns: Array.from({ length: cells }, (_, i) =>
              i % 2 === 0 ? dotDimension : boxDimension
            ).join(' '),
            gridTemplateRows: Array.from({ length: cells }, (_, i) =>
              i % 2 === 0 ? dotDimension : boxDimension
            ).join(' '),
          }}
        >
          {Array.from({ length: cells }).map((_, gr) =>
            Array.from({ length: cells }).map((__, gc) => {
              const rEven = gr % 2 === 0;
              const cEven = gc % 2 === 0;
              const key = `${gr}-${gc}`;

              // Dot
              if (rEven && cEven) {
                return (
                  <span
                    key={key}
                    className="h-3 w-3 rounded-full bg-[#F5D37A] shadow-[0_0_8px_rgba(245,211,122,0.6)]"
                  />
                );
              }

              // Horizontal edge
              if (rEven && !cEven) {
                const row = gr / 2;
                const col = (gc - 1) / 2;
                const owner = state.hEdges[row]?.[col];
                const isClaimed = owner !== null;

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={isClaimed || state.winner !== null}
                    onClick={() => onMove({ orientation: 'h', row, col })}
                    className={`h-2.5 w-full rounded-full transition-all cursor-pointer ${
                      isClaimed
                        ? owner === 1
                          ? 'bg-[#D4A94F] shadow-[0_0_10px_rgba(212,169,79,0.5)]'
                          : 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.5)]'
                        : 'bg-[#A9B4C7]/20 hover:bg-[#F5D37A]/60'
                    }`}
                  />
                );
              }

              // Vertical edge
              if (!rEven && cEven) {
                const row = (gr - 1) / 2;
                const col = gc / 2;
                const owner = state.vEdges[row]?.[col];
                const isClaimed = owner !== null;

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={isClaimed || state.winner !== null}
                    onClick={() => onMove({ orientation: 'v', row, col })}
                    className={`h-full w-2.5 rounded-full transition-all cursor-pointer ${
                      isClaimed
                        ? owner === 1
                          ? 'bg-[#D4A94F] shadow-[0_0_10px_rgba(212,169,79,0.5)]'
                          : 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.5)]'
                        : 'bg-[#A9B4C7]/20 hover:bg-[#F5D37A]/60'
                    }`}
                  />
                );
              }

              // Box center
              const r = (gr - 1) / 2;
              const c = (gc - 1) / 2;
              const boxOwner = state.boxes[r]?.[c];

              return (
                <div
                  key={key}
                  className={`flex h-full w-full items-center justify-center rounded-lg transition-all ${
                    boxOwner === 1
                      ? 'bg-[#D4A94F]/25 text-[#F5D37A] font-extrabold text-sm border border-[#D4A94F]/40'
                      : boxOwner === 2
                        ? 'bg-[#38BDF8]/25 text-[#38BDF8] font-extrabold text-sm border border-[#38BDF8]/40'
                        : 'bg-transparent'
                  }`}
                >
                  {boxOwner === 1 ? 'J1' : boxOwner === 2 ? 'J2' : ''}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
