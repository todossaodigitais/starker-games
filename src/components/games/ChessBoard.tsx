import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import {
  getLegalChessMoves,
  type ChessMove,
  type ChessPiece,
  type ChessSquare,
  type ChessState,
} from '@/games/chessEngine';

export interface ChessBoardProps {
  state: ChessState;
  mode: 'ai' | 'local';
  theme?: 'basic' | '3d';
  onMove: (move: ChessMove) => void;
}

const PIECE_UNICODE: Record<'w' | 'b', Record<ChessPiece['type'], string>> = {
  w: { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙' },
  b: { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' },
};

export function ChessBoard({ state, mode, theme = 'basic', onMove }: ChessBoardProps) {
  const [selected, setSelected] = useState<ChessSquare | null>(null);

  const legalMoves = useMemo(() => {
    if (state.winner !== null) return [];
    if (mode === 'ai' && state.turn === 'b') return [];
    return getLegalChessMoves(state, state.turn);
  }, [state, mode]);

  const selectedTargets = useMemo(() => {
    if (!selected) return [];
    return legalMoves.filter(
      (m) => m.from.row === selected.row && m.from.col === selected.col
    );
  }, [legalMoves, selected]);

  const handleSquareClick = (row: number, col: number) => {
    if (state.winner !== null) return;
    if (mode === 'ai' && state.turn === 'b') return;

    const targetMove = selectedTargets.find((m) => m.to.row === row && m.to.col === col);
    if (targetMove) {
      setSelected(null);
      onMove(targetMove);
      return;
    }

    const clickedPiece = state.board[row][col];
    if (clickedPiece && clickedPiece.color === state.turn) {
      setSelected({ row, col });
    } else {
      setSelected(null);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 sm:gap-3">
      {state.status === 'check' ? (
        <Badge variant="danger" className="px-3 py-1 text-xs">
          XEQUE!
        </Badge>
      ) : (
        <Badge
          variant={state.turn === 'w' ? 'gold' : 'navy'}
          className="px-3 py-1 text-xs"
        >
          Vez das {state.turn === 'w' ? 'Brancas' : 'Pretas'}
        </Badge>
      )}

      <div
        className={`mx-auto grid min-h-0 w-full max-h-[min(135vw,700px)] flex-1 max-w-[min(calc(100vw-40px),calc(100dvh-10.5rem),760px)] grid-cols-8 grid-rows-8 overflow-hidden rounded-2xl border-2 shadow-2xl ${
          theme === '3d'
            ? 'border-[#D4A94F]/70 shadow-[0_20px_40px_rgba(0,0,0,0.6),inset_0_0_0_2px_rgba(58,36,18,0.9)]'
            : 'border-[#D4A94F]/55'
        }`}
      >
        {state.board.map((rowArr, r) =>
          rowArr.map((piece, c) => {
            const isLight = (r + c) % 2 === 0;
            const isSelected = selected?.row === r && selected?.col === c;
            const isTarget = selectedTargets.some((m) => m.to.row === r && m.to.col === c);

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => handleSquareClick(r, c)}
                aria-label={`Casa ${'abcdefgh'[c]}${8 - r}`}
                className={`relative flex h-full w-full items-center justify-center text-[clamp(28px,9vw,60px)] transition ${
                  isSelected
                    ? 'bg-[#D4A94F]/55'
                    : theme === '3d'
                      ? isLight
                        ? 'bg-[#E9D3AC] shadow-[inset_0_1px_2px_rgba(255,255,255,0.45)]'
                        : 'bg-[#7A4A22] shadow-[inset_0_2px_5px_rgba(0,0,0,0.35)]'
                      : isLight
                        ? 'bg-[#1B3E7E]'
                        : 'bg-[#0B1C42]'
                } hover:brightness-110`}
              >
                {isTarget ? (
                  <span
                    className={`pointer-events-none absolute rounded-full ${
                      piece
                        ? 'inset-1 border-2 border-[#F5D37A]'
                        : 'h-[18%] w-[18%] bg-[#F5D37A]/80'
                    }`}
                  />
                ) : null}
                {piece ? (
                  <span
                    className={`select-none leading-none ${
                      piece.color === 'w'
                        ? 'text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]'
                        : 'text-[#F5D37A] drop-shadow-[0_2px_3px_rgba(0,0,0,0.95)]'
                    }`}
                  >
                    {PIECE_UNICODE[piece.color][piece.type]}
                  </span>
                ) : null}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
