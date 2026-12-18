import { useMemo, useState } from 'react';
import { Bot, Crown, Flag, Handshake, Lightbulb, Palette, RotateCcw, Undo2, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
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
  canUndo: boolean;
  onModeChange: (mode: 'ai' | 'local') => void;
  onMove: (move: CheckersMove) => void;
  onUndo: () => void;
  onDrawOffer: () => void;
  onResign: () => void;
  onReset: () => void;
}

const BOARD_THEMES = [
  { id: 'wood', name: 'Madeira', light: '#EADBC0', dark: '#785130', border: '#5A3A1E' },
  { id: 'starker', name: 'Marinho Starker', light: '#1E468D', dark: '#0B1D47', border: '#D4A94F' },
  { id: 'emerald', name: 'Clube Verde', light: '#DDE5D7', dark: '#275947', border: '#1B3F32' },
] as const;

export function CheckersBoard({
  state,
  mode,
  canUndo,
  onModeChange,
  onMove,
  onUndo,
  onDrawOffer,
  onResign,
  onReset,
}: CheckersBoardProps) {
  const [selected, setSelected] = useState<CheckersSquare | null>(null);
  const [hintMove, setHintMove] = useState<CheckersMove | null>(null);
  const [themeIndex, setThemeIndex] = useState(0);

  const theme = BOARD_THEMES[themeIndex];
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
      setHintMove(null);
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

  const handleHint = () => {
    if (legalMoves.length === 0) return;
    const best = [...legalMoves].sort((a, b) => b.captures.length - a.captures.length)[0];
    setHintMove(best);
    setSelected(best.from);
  };

  return (
    <div className="space-y-4">
      {/* Top Controls (Mode + Theme) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={mode === 'ai' ? 'premium' : 'secondary'}
            size="sm"
            leftIcon={<Bot className="h-4 w-4" />}
            onClick={() => {
              setSelected(null);
              setHintMove(null);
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
              setHintMove(null);
              onModeChange('local');
            }}
          >
            2 Jogadores Local
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Palette className="h-4 w-4" />}
            onClick={() => setThemeIndex((i) => (i + 1) % BOARD_THEMES.length)}
          >
            Cores: {theme.name}
          </Button>
        </div>
      </div>

      {/* Piece Count Strip */}
      <div className="flex items-center justify-between rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-4 py-2 text-xs">
        <span className="font-semibold text-white">
          Marfim: <strong className="text-[#F5D37A]">{counts.ivory} peças</strong>
        </span>
        <span className="text-[#A9B4C7]">
          {legalMoves.some((m) => m.captures.length > 0) ? 'Captura obrigatória disponível' : 'Lance livre'}
        </span>
        <span className="font-semibold text-white">
          Preto: <strong className="text-[#A9B4C7]">{counts.dark} peças</strong>
        </span>
      </div>

      {/* 8x8 Board */}
      <div
        className="mx-auto grid w-full max-w-[440px] grid-cols-8 overflow-hidden rounded-2xl border-4 shadow-2xl"
        style={{ borderColor: theme.border }}
      >
        {state.board.map((rowArr, r) =>
          rowArr.map((piece, c) => {
            const isDarkSq = (r + c) % 2 === 1;
            const isSelected = selected?.row === r && selected?.col === c;
            const isTarget = targetsForSelected.some((m) => m.to.row === r && m.to.col === c);
            const isHintSq =
              (hintMove?.from.row === r && hintMove?.from.col === c) ||
              (hintMove?.to.row === r && hintMove?.to.col === c);

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => handleSquareClick(r, c)}
                aria-label={`Casa ${'abcdefgh'[c]}${8 - r}`}
                style={{ backgroundColor: isDarkSq ? theme.dark : theme.light }}
                className={`relative flex aspect-square items-center justify-center transition ${
                  isSelected || isHintSq ? 'ring-2 ring-inset ring-[#F5D37A]' : ''
                }`}
              >
                {isTarget ? (
                  <span className="pointer-events-none absolute h-3.5 w-3.5 rounded-full bg-[#22C55E] ring-4 ring-[#22C55E]/30" />
                ) : null}

                {piece ? (
                  <span
                    className={`flex h-[76%] w-[76%] items-center justify-center rounded-full border-2 shadow-[0_4px_8px_rgba(0,0,0,0.45)] transition-transform ${
                      piece.color === 'ivory'
                        ? 'border-[#D5C7AE] bg-gradient-to-br from-[#FFFDF8] via-[#F0E6D2] to-[#CFC0A6] text-[#9A7427]'
                        : 'border-[#475569] bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0B0F19] text-[#F5D37A]'
                    } ${isSelected ? 'scale-105' : ''}`}
                  >
                    {piece.king ? <Crown className="h-4 w-4 sm:h-5 sm:w-5" /> : null}
                  </span>
                ) : null}
              </button>
            );
          })
        )}
      </div>

      {/* Bottom Action Bar (inspired by reference screenshot #1) */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        <Button
          variant="secondary"
          size="sm"
          disabled={!canUndo}
          leftIcon={<Undo2 className="h-4 w-4" />}
          onClick={() => {
            setSelected(null);
            setHintMove(null);
            onUndo();
          }}
        >
          Desfazer
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={legalMoves.length === 0}
          leftIcon={<Lightbulb className="h-4 w-4" />}
          onClick={handleHint}
        >
          Dica
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={state.winner !== null}
          leftIcon={<Handshake className="h-4 w-4" />}
          onClick={onDrawOffer}
        >
          Empate
        </Button>
        <Button
          variant="danger"
          size="sm"
          disabled={state.winner !== null}
          leftIcon={<Flag className="h-4 w-4" />}
          onClick={onResign}
        >
          Desistir
        </Button>
        <Button variant="ghost" size="sm" leftIcon={<RotateCcw className="h-4 w-4" />} onClick={onReset}>
          Reiniciar
        </Button>
      </div>

      <p className="text-center text-[11px] text-[#A9B4C7]">
        Captura obrigatória pelo maior número de peças. Damas percorrem diagonais livres.
      </p>
    </div>
  );
}
