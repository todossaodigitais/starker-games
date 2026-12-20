import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { evaluateTicTacToe, type TicTacToeMark } from '@/games/ticTacToeEngine';
import type { AiDifficulty } from '@/games/difficulty';
import {
  applyUltimateMove,
  createInitialUltimateState,
  pickUltimateAiMove,
  type UltimateTicTacToeState,
} from '@/games/ultimateTicTacToeEngine';

export interface TicTacToeBoardProps {
  board: TicTacToeMark[];
  mode: 'ai' | 'local';
  variant: 'classic' | 'ultimate';
  difficulty: AiDifficulty;
  theme?: 'basic' | '3d';
  onCellClick: (idx: number) => void;
}

export function TicTacToeBoard({
  board,
  mode,
  variant,
  difficulty,
  theme = 'basic',
  onCellClick,
}: TicTacToeBoardProps) {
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
        const move = pickUltimateAiMove(ultimateState, difficulty);
        if (move) {
          setUltimateState((prev) => applyUltimateMove(prev, move.boardIdx, move.cellIdx));
        }
      }, 280);
    }
    return () => {
      if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    };
  }, [variant, mode, difficulty, ultimateState]);

  const handleUltimateCellClick = (boardIdx: number, cellIdx: number) => {
    if (mode === 'ai' && ultimateState.turn === 'O') return;
    if (ultimateState.winner !== null) return;
    setUltimateState((prev) => applyUltimateMove(prev, boardIdx, cellIdx));
  };

  if (variant === 'classic') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <Badge variant={classicEvaluation.winner ? 'success' : 'gold'}>
          {classicEvaluation.winner === 'DRAW'
            ? 'Empate!'
            : classicEvaluation.winner
              ? `Vencedor: ${classicEvaluation.winner}`
              : 'Clássico 3×3'}
        </Badge>

        <div className="mx-auto grid w-full max-w-[min(calc(100vw-40px),calc(100dvh-10.5rem),560px)] grid-cols-3 gap-2.5">
          {board.map((cell, idx) => {
            const isWinningCell = classicEvaluation.line?.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onCellClick(idx)}
                aria-label={`Casa ${idx + 1}${cell ? ` marcada com ${cell}` : ' vazia'}`}
                className={`flex aspect-square w-full items-center justify-center rounded-2xl border font-display text-[clamp(28px,6vw,56px)] font-extrabold transition cursor-pointer ${
                  isWinningCell
                    ? 'border-[#F5D37A] bg-[#D4A94F]/25 text-[#F5D37A] shadow-[0_0_15px_rgba(245,211,122,0.4)]'
                    : theme === '3d'
                      ? 'border-[#D4A94F]/50 bg-[#3A2412] text-white shadow-[inset_0_3px_8px_rgba(0,0,0,0.55)] hover:border-[#F5D37A]'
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
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5">
      {/* Status do Super Jogo */}
      <div className="flex items-center gap-2 text-[11px] sm:text-xs">
        <Badge variant={ultimateState.turn === 'X' ? 'gold' : 'navy'}>
          Vez de:{' '}
          {ultimateState.turn === 'X'
            ? 'X (Você)'
            : mode === 'ai'
              ? 'O (IA Starker)'
              : 'O (Jogador 2)'}
        </Badge>
        {ultimateState.activeBoard !== null ? (
          <span className="text-[11px] font-semibold text-[#F5D37A]">
            Jogue no quadrante #{ultimateState.activeBoard + 1}
          </span>
        ) : (
          <span className="text-[11px] font-semibold text-[#22C55E]">
            Lance livre em qualquer quadrante!
          </span>
        )}
      </div>

      {/* O Macro Tabuleiro 3x3 */}
      <div className="grid min-h-0 w-full max-h-[min(150vw,700px)] flex-1 max-w-[min(calc(100vw-40px),calc(100dvh-9.5rem),760px)] grid-cols-3 grid-rows-3 gap-1.5 rounded-2xl border-2 border-[#D4A94F]/40 bg-[#06122C] p-1.5 shadow-2xl sm:gap-2.5 sm:p-3">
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
              className={`relative h-full rounded-xl border p-1 transition-all ${
                isMacroWinningBoard
                  ? 'border-[#F5D37A] bg-[#D4A94F]/20 shadow-[0_0_15px_rgba(245,211,122,0.5)]'
                  : isActive
                    ? 'border-[#F5D37A] bg-[#0F2A5A]/80 shadow-[0_0_12px_rgba(245,211,122,0.3)] ring-1 ring-[#F5D37A]'
                    : 'border-[#A9B4C7]/20 bg-[#0A183D]/90 opacity-80'
              }`}
            >
              {/* Se o mini tabuleiro já foi conquistado, exibe marca gigante */}
              {macroWinner !== null ? (
                <div className="flex h-full w-full items-center justify-center font-display text-[clamp(26px,8vw,52px)] font-black">
                  <span
                    className={
                      macroWinner === 'X'
                        ? 'text-[#F5D37A] drop-shadow-[0_0_12px_rgba(245,211,122,0.8)]'
                        : macroWinner === 'O'
                          ? 'text-[#38BDF8] drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                          : 'text-2xl text-[#A9B4C7]'
                    }
                  >
                    {macroWinner === 'DRAW' ? 'VELHA' : macroWinner}
                  </span>
                </div>
              ) : (
                /* Mini grid 3x3 */
                <div className="grid h-full grid-cols-3 grid-rows-3 gap-0.5 sm:gap-1">
                  {miniBoard.map((cell, cIdx) => (
                    <button
                      key={cIdx}
                      type="button"
                      disabled={!isActive || cell !== null}
                      onClick={() => handleUltimateCellClick(bIdx, cIdx)}
                      className={`flex h-full w-full items-center justify-center rounded-md border font-display text-[clamp(12px,4vw,22px)] font-bold transition cursor-pointer ${
                        cell === 'X'
                          ? 'border-[#D4A94F]/40 bg-[#0A183D] text-[#F5D37A]'
                          : cell === 'O'
                            ? 'border-[#38BDF8]/40 bg-[#0A183D] text-[#38BDF8]'
                            : isActive
                              ? 'border-[#A9B4C7]/20 bg-[#0F2A5A] hover:border-[#F5D37A] hover:bg-[#D4A94F]/30'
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
  );
}
