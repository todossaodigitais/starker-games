import { useEffect, useRef, useState } from 'react';
import { Bot, RotateCcw, Sparkles, Users } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { evaluateTicTacToe, type TicTacToeMark } from '@/games/ticTacToeEngine';
import {
  applyUltimateMove,
  createInitialUltimateState,
  pickUltimateAiMove,
  type UltimateTicTacToeState,
} from '@/games/ultimateTicTacToeEngine';

export interface TicTacToeBoardProps {
  board: TicTacToeMark[];
  mode: 'ai' | 'local';
  onModeChange: (mode: 'ai' | 'local') => void;
  onCellClick: (idx: number) => void;
  onReset: () => void;
}

export function TicTacToeBoard({
  board,
  mode,
  onModeChange,
  onCellClick,
  onReset,
}: TicTacToeBoardProps) {
  const [variant, setVariant] = useState<'classic' | 'ultimate'>('classic');
  const [ultimateState, setUltimateState] = useState<UltimateTicTacToeState>(() =>
    createInitialUltimateState()
  );
  const aiTimeoutRef = useRef<number | null>(null);

  const classicEvaluation = evaluateTicTacToe(board);

  // IA para Super Velha (Ultimate)
  useEffect(() => {
    if (variant !== 'ultimate') return;
    if (mode === 'ai' && ultimateState.turn === 'O' && ultimateState.winner === null) {
      aiTimeoutRef.current = window.setTimeout(() => {
        const move = pickUltimateAiMove(ultimateState);
        if (move) {
          setUltimateState((prev) => applyUltimateMove(prev, move.boardIdx, move.cellIdx));
        }
      }, 280);
    }
    return () => {
      if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    };
  }, [variant, mode, ultimateState]);

  const handleUltimateCellClick = (boardIdx: number, cellIdx: number) => {
    if (mode === 'ai' && ultimateState.turn === 'O') return;
    if (ultimateState.winner !== null) return;
    setUltimateState((prev) => applyUltimateMove(prev, boardIdx, cellIdx));
  };

  const resetUltimate = () => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    setUltimateState(createInitialUltimateState());
  };

  return (
    <div className="space-y-4 flex flex-col items-center">
      {/* Seletor de Modo e Modalidade: Clássico vs Super Velha */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* Toggle Clássico / Super Velha */}
        <div className="flex items-center gap-1 rounded-xl border border-[#D4A94F]/30 bg-[#0A183D] p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setVariant('classic')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              variant === 'classic'
                ? 'bg-[#D4A94F] text-[#0A183D]'
                : 'text-[#A9B4C7] hover:text-white'
            }`}
          >
            Clássico (3×3)
          </button>
          <button
            type="button"
            onClick={() => {
              setVariant('ultimate');
              resetUltimate();
            }}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              variant === 'ultimate'
                ? 'bg-[#D4A94F] text-[#0A183D]'
                : 'text-[#A9B4C7] hover:text-white'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Super Velha (Ultimate)
          </button>
        </div>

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
          2 Jogadores
        </Button>

        <Button
          variant="ghost"
          size="sm"
          leftIcon={<RotateCcw className="h-4 w-4" />}
          onClick={() => {
            if (variant === 'classic') onReset();
            else resetUltimate();
          }}
        >
          Reiniciar
        </Button>
      </div>

      {/* RENDERIZADOR 1: Jogo da Velha Clássico (3x3) */}
      {variant === 'classic' ? (
        <div className="mx-auto grid max-w-xs grid-cols-3 gap-2.5 py-2">
          {board.map((cell, idx) => {
            const isWinningCell = classicEvaluation.line?.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onCellClick(idx)}
                aria-label={`Casa ${idx + 1}${cell ? ` marcada com ${cell}` : ' vazia'}`}
                className={`flex aspect-square h-20 w-20 items-center justify-center rounded-2xl border font-display text-4xl font-extrabold transition cursor-pointer ${
                  isWinningCell
                    ? 'border-[#F5D37A] bg-[#D4A94F]/25 text-[#F5D37A] shadow-[0_0_15px_rgba(245,211,122,0.4)]'
                    : 'border-[#A9B4C7]/25 bg-[#0A183D] text-white hover:border-[#D4A94F]/60'
                }`}
              >
                <span className={cell === 'X' ? 'text-[#F5D37A]' : 'text-[#38BDF8]'}>
                  {cell}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        /* RENDERIZADOR 2: Super Jogo da Velha (Ultimate Tic-Tac-Toe: 9 tabuleiros de 3x3) */
        <div className="space-y-3 flex flex-col items-center">
          {/* Status do Super Jogo */}
          <div className="flex items-center gap-2 text-xs">
            <Badge variant={ultimateState.turn === 'X' ? 'gold' : 'navy'}>
              Vez de: {ultimateState.turn === 'X' ? 'X (Você)' : mode === 'ai' ? 'O (IA Starker)' : 'O (Jogador 2)'}
            </Badge>
            {ultimateState.activeBoard !== null ? (
              <span className="text-[#F5D37A] font-semibold text-[11px]">
                Jogue no quadrante #{ultimateState.activeBoard + 1}
              </span>
            ) : (
              <span className="text-[#22C55E] font-semibold text-[11px]">
                Lance livre em qualquer quadrante!
              </span>
            )}
          </div>

          {/* O Macro Tabuleiro 3x3 */}
          <div className="grid grid-cols-3 gap-2.5 rounded-2xl border-2 border-[#D4A94F]/40 bg-[#06122C] p-2.5 sm:p-3 shadow-2xl">
            {ultimateState.boards.map((miniBoard, bIdx) => {
              const macroWinner = ultimateState.macroBoard[bIdx];
              const isActive =
                ultimateState.winner === null &&
                (ultimateState.activeBoard === null || ultimateState.activeBoard === bIdx) &&
                macroWinner === null;
              const isMacroWinningBoard = ultimateState.winningLine?.includes(bIdx);

              return (
                <div
                  key={bIdx}
                  className={`relative rounded-xl border p-1 transition-all ${
                    isMacroWinningBoard
                      ? 'border-[#F5D37A] bg-[#D4A94F]/20 shadow-[0_0_15px_rgba(245,211,122,0.5)]'
                      : isActive
                        ? 'border-[#F5D37A] bg-[#0F2A5A]/80 shadow-[0_0_12px_rgba(245,211,122,0.3)] ring-1 ring-[#F5D37A]'
                        : 'border-[#A9B4C7]/20 bg-[#0A183D]/90 opacity-80'
                  }`}
                >
                  {/* Se o mini tabuleiro já foi conquistado, exibe marca gigante */}
                  {macroWinner !== null ? (
                    <div className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center font-display text-5xl font-black">
                      <span
                        className={
                          macroWinner === 'X'
                            ? 'text-[#F5D37A] drop-shadow-[0_0_12px_rgba(245,211,122,0.8)]'
                            : macroWinner === 'O'
                              ? 'text-[#38BDF8] drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                              : 'text-[#A9B4C7] text-2xl'
                        }
                      >
                        {macroWinner === 'DRAW' ? 'VELHA' : macroWinner}
                      </span>
                    </div>
                  ) : (
                    /* Mini grid 3x3 */
                    <div className="grid grid-cols-3 gap-1">
                      {miniBoard.map((cell, cIdx) => (
                        <button
                          key={cIdx}
                          type="button"
                          disabled={!isActive || cell !== null}
                          onClick={() => handleUltimateCellClick(bIdx, cIdx)}
                          className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-md border font-display text-xs sm:text-sm font-bold transition cursor-pointer ${
                            cell === 'X'
                              ? 'border-[#D4A94F]/40 bg-[#0A183D] text-[#F5D37A]'
                              : cell === 'O'
                                ? 'border-[#38BDF8]/40 bg-[#0A183D] text-[#38BDF8]'
                                : isActive
                                  ? 'border-[#A9B4C7]/20 bg-[#0F2A5A] hover:bg-[#D4A94F]/30 hover:border-[#F5D37A]'
                                  : 'border-white/5 bg-[#081331]/40'
                          }`}
                        >
                          {cell}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Vencedor do Jogo Supremo */}
          {ultimateState.winner !== null && (
            <div className="rounded-xl border border-[#D4A94F] bg-[#0A183D] px-4 py-2 text-center shadow-lg">
              <p className="font-display text-sm font-extrabold text-[#F5D37A]">
                {ultimateState.winner === 'DRAW'
                  ? 'Empate no Super Jogo da Velha!'
                  : `Vencedor Supremo: Jogador ${ultimateState.winner}!`}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
