import { ChevronDown } from 'lucide-react';
import {
  CONNECT_FOUR_COLS,
  getDropRow,
  type ConnectFourState,
} from '@/games/connectFourEngine';

export interface ConnectFourBoardProps {
  state: ConnectFourState;
  mode: 'ai' | 'local';
  onDrop: (col: number) => void;
}

export function ConnectFourBoard({ state, mode, onDrop }: ConnectFourBoardProps) {
  const canPlay = state.winner === null && !(mode === 'ai' && state.turn === 2);

  return (
    <div className="flex h-full min-h-0 w-full flex-col items-center justify-center gap-1.5">
      <div className="w-full max-w-[min(calc(100vw-24px),calc(100dvh-9.5rem),640px)]">
        {/* Indicadores de coluna */}
        <div className="grid grid-cols-7 gap-1 px-1 pb-1 sm:gap-1.5">
          {Array.from({ length: CONNECT_FOUR_COLS }, (_, col) => {
            const full = getDropRow(state.board, col) === -1;
            return (
              <button
                key={col}
                type="button"
                onClick={() => onDrop(col)}
                disabled={!canPlay || full}
                aria-label={`Soltar peça na coluna ${col + 1}`}
                className="flex h-6 items-center justify-center rounded-md text-[#F5D37A] transition hover:bg-[#D4A94F]/15 disabled:opacity-30 sm:h-7"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            );
          })}
        </div>

        {/* Tabuleiro 7×6 */}
        <div className="grid aspect-[7/6] w-full grid-cols-7 gap-1 rounded-2xl border-2 border-[#D4A94F]/60 bg-[linear-gradient(160deg,#16418F_0%,#0B2252_55%,#071631_100%)] p-1.5 shadow-[0_20px_45px_rgba(0,0,0,0.55),inset_0_2px_10px_rgba(0,0,0,0.45)] sm:gap-1.5 sm:p-2">
          {state.board.map((rowArr, row) =>
            rowArr.map((cell, col) => {
              const isWin = state.winLine.some(
                (square) => square.row === row && square.col === col
              );
              const isLast =
                state.lastMove?.row === row && state.lastMove?.col === col;
              const full = getDropRow(state.board, col) === -1;

              return (
                <button
                  key={`${row}-${col}`}
                  type="button"
                  onClick={() => onDrop(col)}
                  disabled={!canPlay || full}
                  aria-label={`Linha ${row + 1}, coluna ${col + 1}`}
                  className={`relative flex aspect-square items-center justify-center rounded-full border border-[#061024]/70 bg-[#081331]/85 shadow-[inset_0_3px_7px_rgba(0,0,0,0.7)] transition ${
                    canPlay && !full ? 'hover:bg-[#0C1B40] active:bg-[#143163]' : ''
                  }`}
                >
                  {cell !== null ? (
                    <span
                      className={`h-[84%] w-[84%] rounded-full border-2 shadow-[0_4px_8px_rgba(0,0,0,0.5)] transition-transform ${
                        cell === 1
                          ? 'border-[#FBF0B9] bg-gradient-to-br from-[#F5D37A] via-[#D4A94F] to-[#A97C25]'
                          : 'border-[#BAE6FD] bg-gradient-to-br from-[#7DD3FC] via-[#38BDF8] to-[#0369A1]'
                      } ${isWin ? 'ring-2 ring-white/90' : ''} ${
                        isLast && !isWin ? 'ring-2 ring-[#22C55E]/80' : ''
                      }`}
                    />
                  ) : null}
                </button>
              );
            })
          )}
        </div>
      </div>

      <p className="max-w-[92vw] text-center text-[10px] leading-snug text-[#A9B4C7]">
        Toque em uma coluna para soltar a peça. Alinhe quatro peças na horizontal, vertical ou
        diagonal antes do rival.
      </p>
    </div>
  );
}
