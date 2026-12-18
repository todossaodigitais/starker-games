import { useMemo, useState } from 'react';
import { Bot, RotateCcw, Users } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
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
  clockMode: '5+0' | '10+0';
  onModeChange: (mode: 'ai' | 'local') => void;
  onClockModeChange: (clock: '5+0' | '10+0') => void;
  onMove: (move: ChessMove) => void;
  onReset: () => void;
}

const PIECE_UNICODE: Record<'w' | 'b', Record<ChessPiece['type'], string>> = {
  w: { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙' },
  b: { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' },
};

export function ChessBoard({
  state,
  mode,
  clockMode,
  onModeChange,
  onClockModeChange,
  onMove,
  onReset,
}: ChessBoardProps) {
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={mode === 'ai' ? 'premium' : 'secondary'}
            size="sm"
            leftIcon={<Bot className="h-4 w-4" />}
            onClick={() => {
              setSelected(null);
              onModeChange('ai');
            }}
          >
            Contra IA
          </Button>
          <Button
            variant={mode === 'local' ? 'premium' : 'secondary'}
            size="sm"
            leftIcon={<Users className="h-4 w-4" />}
            onClick={() => {
              setSelected(null);
              onModeChange('local');
            }}
          >
            2 Jogadores Local
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={clockMode === '5+0' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => onClockModeChange('5+0')}
          >
            Rápido 5+0
          </Button>
          <Button
            variant={clockMode === '10+0' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => onClockModeChange('10+0')}
          >
            Clássico 10+0
          </Button>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="h-4 w-4" />}
            onClick={() => {
              setSelected(null);
              onReset();
            }}
          >
            Reiniciar
          </Button>
        </div>
      </div>

      {state.status === 'check' ? (
        <div className="flex justify-center">
          <Badge variant="danger">XEQUE!</Badge>
        </div>
      ) : null}

      <div className="mx-auto grid w-full max-w-[420px] grid-cols-8 overflow-hidden rounded-2xl border-2 border-[#D4A94F]/55 shadow-2xl">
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
                className={`relative flex aspect-square items-center justify-center text-2xl transition sm:text-3xl ${
                  isSelected
                    ? 'bg-[#D4A94F]/55'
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
                        : 'h-3 w-3 bg-[#F5D37A]/80'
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
