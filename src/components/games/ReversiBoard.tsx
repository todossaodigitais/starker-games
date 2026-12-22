import {
  countReversiPieces,
  getLegalReversiMoves,
  type ReversiState,
} from '@/games/reversiEngine';

export interface ReversiBoardProps {
  state: ReversiState;
  mode: 'ai' | 'local';
  onMove: (row: number, col: number) => void;
}

export function ReversiBoard({ state, mode, onMove }: ReversiBoardProps) {
  const counts = countReversiPieces(state.board);
  const canPlay = state.winner === null && !(mode === 'ai' && state.turn === 2);
  const legalMoves = canPlay ? getLegalReversiMoves(state, state.turn) : [];

  return (
    <div className="flex h-full min-h-0 w-full flex-col items-center justify-center gap-1.5">
      {/* Placar compacto */}
      <div className="grid w-full max-w-[min(calc(100vw-24px),calc(100dvh-9.5rem),620px)] grid-cols-2 gap-2">
        <div
          className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 ${
            state.turn === 1 && state.winner === null
              ? 'border-[#D4A94F]/70 bg-[#D4A94F]/10'
              : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
          }`}
        >
          <span className="flex items-center gap-1.5 text-[11px] font-bold text-white">
            <span className="h-3.5 w-3.5 rounded-full border border-[#475569] bg-gradient-to-br from-[#334155] to-[#0B0F19]" />
            Escuro
          </span>
          <span className="font-display text-sm font-extrabold tabular-nums text-[#F5D37A]">
            {counts.p1}
          </span>
        </div>
        <div
          className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 ${
            state.turn === 2 && state.winner === null
              ? 'border-[#38BDF8]/70 bg-[#38BDF8]/10'
              : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
          }`}
        >
          <span className="flex items-center gap-1.5 text-[11px] font-bold text-white">
            <span className="h-3.5 w-3.5 rounded-full border border-[#D5C7AE] bg-gradient-to-br from-[#FFFDF8] to-[#CFC0A6]" />
            Claro
          </span>
          <span className="font-display text-sm font-extrabold tabular-nums text-white">
            {counts.p2}
          </span>
        </div>
      </div>

      {/* Tabuleiro 8×8 */}
      <div className="grid aspect-square w-full max-w-[min(calc(100vw-24px),calc(100dvh-11.5rem),620px)] grid-cols-8 overflow-hidden rounded-2xl border-2 border-[#D4A94F]/60 bg-[#0B3B26] shadow-[0_20px_45px_rgba(0,0,0,0.6)]">
        {state.board.map((rowArr, row) =>
          rowArr.map((cell, col) => {
            const legal = legalMoves.some(
              (move) => move.row === row && move.col === col
            );
            const isLast =
              state.lastMove?.row === row && state.lastMove?.col === col;

            return (
              <button
                key={`${row}-${col}`}
                type="button"
                onClick={() => onMove(row, col)}
                disabled={!canPlay || !legal}
                aria-label={`Casa ${'abcdefgh'[col]}${row + 1}`}
                className={`relative flex aspect-square items-center justify-center border border-[#06281A]/50 transition ${
                  (row + col) % 2 === 0 ? 'bg-[#14532D]' : 'bg-[#0F4025]'
                } ${legal ? 'cursor-pointer hover:bg-[#1B6B3C]' : 'cursor-default'}`}
              >
                {legal ? (
                  <span className="pointer-events-none absolute h-[24%] w-[24%] rounded-full bg-[#F5D37A]/80 shadow-[0_0_8px_rgba(245,211,122,0.8)]" />
                ) : null}

                {cell !== null ? (
                  <span
                    className={`flex h-[80%] w-[80%] items-center justify-center rounded-full border-2 shadow-[0_4px_9px_rgba(0,0,0,0.55)] transition-transform ${
                      cell === 1
                        ? 'border-[#475569] bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#080D18]'
                        : 'border-[#D5C7AE] bg-gradient-to-br from-[#FFFDF8] via-[#F0E6D2] to-[#C7B896]'
                    } ${isLast ? 'ring-2 ring-[#F5D37A]' : ''}`}
                  >
                    <span
                      className={`h-[42%] w-[42%] rounded-full ${
                        cell === 1 ? 'bg-[#0B0F19]/70' : 'bg-[#FFFFFF]/70'
                      }`}
                    />
                  </span>
                ) : null}
              </button>
            );
          })
        )}
      </div>

      <p className="max-w-[92vw] text-center text-[10px] leading-snug text-[#A9B4C7]">
        Cerque peças do rival entre a sua nova peça e outra sua para virá-las. Os pontos de ouro
        mostram as jogadas permitidas.
      </p>
    </div>
  );
}
