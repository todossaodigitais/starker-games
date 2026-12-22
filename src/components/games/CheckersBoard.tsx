import { useMemo, useState } from 'react';
import { Crown } from 'lucide-react';
import {
  countCheckersPieces,
  getLegalCheckersMoves,
  type CheckersMove,
  type CheckersSquare,
  type CheckersState,
} from '@/games/checkersEngine';

export interface CheckersBoardProps {
  state: CheckersState;
  mode: 'ai' | 'local';
  onMove: (move: CheckersMove) => void;
}

const LIGHT_SQUARE = '#E9D3AC';
const DARK_SQUARE = '#7A4A22';

export function CheckersBoard({ state, mode, onMove }: CheckersBoardProps) {
  const [selected, setSelected] = useState<CheckersSquare | null>(null);

  const counts = countCheckersPieces(state.board);

  const legalMoves = useMemo(() => {
    if (state.winner !== null) return [];
    if (mode === 'ai' && state.turn === 'dark') return [];
    return getLegalCheckersMoves(state, state.turn);
  }, [state, mode]);

  const targetsForSelected = useMemo(() => {
    if (!selected) return [];
    return legalMoves.filter(
      (m) => m.from.row === selected.row && m.from.col === selected.col
    );
  }, [legalMoves, selected]);

  const handleSquareClick = (row: number, col: number) => {
    if (state.winner !== null) return;
    if (mode === 'ai' && state.turn === 'dark') return;

    const chosenMove = targetsForSelected.find((m) => m.to.row === row && m.to.col === col);
    if (chosenMove) {
      setSelected(null);
      onMove(chosenMove);
      return;
    }

    const piece = state.board[row][col];
    const hasMoves = legalMoves.some((m) => m.from.row === row && m.from.col === col);
    if (piece && piece.color === state.turn && hasMoves) {
      setSelected({ row, col });
    } else {
      setSelected(null);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
      {/* Contagem de peças */}
      <div className="flex w-full max-w-[min(calc(100vw-40px),620px)] items-center justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3 py-1.5 text-[11px]">
        <span className="font-semibold text-white">
          Marfim: <strong className="text-[#F5D37A]">{counts.ivory}</strong>
        </span>
        <span className="text-[#A9B4C7]">
          {legalMoves.some((m) => m.captures.length > 0)
            ? 'Captura obrigatória'
            : 'Lance livre'}
        </span>
        <span className="font-semibold text-white">
          Preto: <strong className="text-[#A9B4C7]">{counts.dark}</strong>
        </span>
      </div>

      {/* Tabuleiro 8x8 */}
      <div className="mx-auto grid aspect-square w-full max-w-[min(calc(100vw-40px),calc(100dvh-11rem),620px)] grid-cols-8 overflow-hidden rounded-2xl border-2 border-[#D4A94F]/60 shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
        {state.board.map((rowArr, r) =>
          rowArr.map((piece, c) => {
            const isDarkSq = (r + c) % 2 === 1;
            const isSelected = selected?.row === r && selected?.col === c;
            const isTarget = targetsForSelected.some(
              (m) => m.to.row === r && m.to.col === c
            );

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => handleSquareClick(r, c)}
                aria-label={`Casa ${'abcdefgh'[c]}${8 - r}`}
                style={{ backgroundColor: isDarkSq ? DARK_SQUARE : LIGHT_SQUARE }}
                className={`relative flex aspect-square items-center justify-center transition ${
                  isSelected ? 'ring-2 ring-inset ring-[#F5D37A]' : ''
                }`}
              >
                {isTarget ? (
                  <span className="pointer-events-none absolute h-[18%] w-[18%] rounded-full bg-[#22C55E] ring-4 ring-[#22C55E]/30" />
                ) : null}

                {piece ? (
                  <span
                    className={`flex h-[78%] w-[78%] items-center justify-center rounded-full border-2 shadow-[0_5px_10px_rgba(0,0,0,0.5)] transition-transform ${
                      piece.color === 'ivory'
                        ? 'border-[#D5C7AE] bg-gradient-to-br from-[#FFFDF8] via-[#F0E6D2] to-[#CFC0A6] text-[#9A7427]'
                        : 'border-[#475569] bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0B0F19] text-[#F5D37A]'
                    } ${isSelected ? 'brightness-110' : ''}`}
                  >
                    {piece.king ? <Crown className="h-4 w-4 sm:h-5 sm:w-5" /> : null}
                  </span>
                ) : null}
              </button>
            );
          })
        )}
      </div>

      <p className="text-center text-[10px] text-[#A9B4C7]">
        Captura obrigatória pelo maior número de peças. Damas coroadas percorrem diagonais livres.
      </p>
    </div>
  );
}
