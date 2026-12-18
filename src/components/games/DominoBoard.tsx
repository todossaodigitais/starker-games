import { useState } from 'react';
import { RotateCcw, SkipForward } from 'lucide-react';
import { StarkerLogo } from '@/components/brand/StarkerLogo';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import {
  getPlayableSides,
  type DominoSide,
  type DominoState,
  type DominoTile,
} from '@/games/dominoEngine';
import { useApp } from '@/services/appContext';

export interface DominoBoardProps {
  state: DominoState;
  onPlayTile: (tileId: string, side: DominoSide) => void;
  onDraw: () => void;
  onPass: () => void;
  onReset: (targetScore?: number) => void;
}

const PIP_POSITIONS: Record<number, Array<[number, number]>> = {
  0: [],
  1: [[50, 50]],
  2: [
    [30, 30],
    [70, 70],
  ],
  3: [
    [26, 26],
    [50, 50],
    [74, 74],
  ],
  4: [
    [30, 30],
    [70, 30],
    [30, 70],
    [70, 70],
  ],
  5: [
    [28, 28],
    [72, 28],
    [50, 50],
    [28, 72],
    [72, 72],
  ],
  6: [
    [30, 24],
    [70, 24],
    [30, 50],
    [70, 50],
    [30, 76],
    [70, 76],
  ],
};

const PIP_COLORS: Record<number, string> = {
  0: '#94A3B8',
  1: '#EF4444',
  2: '#22C55E',
  3: '#3B82F6',
  4: '#8B5CF6',
  5: '#F97316',
  6: '#0A183D',
};

function DominoPipFace({ val, size = 'md' }: { val: number; size?: 'sm' | 'md' }) {
  const pips = PIP_POSITIONS[val] || [];
  const color = PIP_COLORS[val] || '#0A183D';
  const boxSize = size === 'sm' ? 'h-5 w-5' : 'h-7 w-7';

  return (
    <svg viewBox="0 0 100 100" className={`${boxSize} shrink-0`} aria-label={`${val}`}>
      {pips.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r={12} fill={color} />
      ))}
    </svg>
  );
}

export function DominoBoard({
  state,
  onPlayTile,
  onDraw,
  onPass,
  onReset,
}: DominoBoardProps) {
  const { user } = useApp();
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);

  const isPlayerTurn = state.turn === 'player' && state.winner === null;
  const hasAnyPlayable = state.playerHand.some((t) => getPlayableSides(state, t).length > 0);
  const canDraw = isPlayerTurn && !hasAnyPlayable && state.boneyard.length > 0;
  const canPass = isPlayerTurn && !hasAnyPlayable && state.boneyard.length === 0;

  const handleTileClick = (tile: DominoTile) => {
    if (!isPlayerTurn) return;
    const sides = getPlayableSides(state, tile);
    if (sides.length === 0) return;

    // Se a mesa estiver vazia ou se só couber em um lado: joga direto!
    if (state.chain.length === 0) {
      onPlayTile(tile.id, 'right');
      setSelectedTileId(null);
      return;
    }

    if (sides.length === 1) {
      onPlayTile(tile.id, sides[0]);
      setSelectedTileId(null);
      return;
    }

    // Se couber em ambos os lados, seleciona para exibir os botões flutuantes Esquerda / Direita
    if (selectedTileId === tile.id) {
      setSelectedTileId(null);
    } else {
      setSelectedTileId(tile.id);
    }
  };

  return (
    <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border-4 border-[#352313] bg-[radial-gradient(ellipse_at_center,#15543B_0%,#0C3825_60%,#061E14_100%)] p-2.5 sm:p-4 text-white shadow-2xl overflow-hidden select-none">
      {/* Marca d'água no centro do feltro */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-8">
        <StarkerLogo variant="emblem" size="lg" showSlogan />
      </div>

      {/* 1. TOPO DA MESA: Oponente Norte (IA Starker) + Painel de Meta/Pontos */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-2">
        {/* Plaqueta de Metas à esquerda */}
        <div className="flex items-center gap-1.5 rounded-xl border border-[#D4A94F]/30 bg-[#061810]/80 px-2.5 py-1 text-xs backdrop-blur-sm">
          <span className="text-[11px] font-bold text-[#F5D37A]">Meta:</span>
          <button
            type="button"
            onClick={() => onReset(50)}
            className={`rounded-lg px-2 py-0.5 text-[10px] font-bold transition ${
              state.targetScore === 50
                ? 'bg-[#D4A94F] text-[#0A183D]'
                : 'text-[#A9B4C7] hover:text-white'
            }`}
          >
            50
          </button>
          <button
            type="button"
            onClick={() => onReset(100)}
            className={`rounded-lg px-2 py-0.5 text-[10px] font-bold transition ${
              state.targetScore === 100
                ? 'bg-[#D4A94F] text-[#0A183D]'
                : 'text-[#A9B4C7] hover:text-white'
            }`}
          >
            100
          </button>
        </div>

        {/* Oponente Norte: IA Starker */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <Avatar name="IA Starker" size="sm" online={state.turn === 'ai'} />
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white">IA Starker</span>
                <Badge variant={state.turn === 'ai' ? 'gold' : 'navy'}>
                  {state.turn === 'ai' ? 'Pensando...' : 'Aguardando'}
                </Badge>
              </div>
              <p className="text-[10px] text-[#F5D37A]">
                Pontos: {state.aiPoints} / {state.targetScore}
              </p>
            </div>
          </div>

          {/* Pedras da IA viradas de costas */}
          <div className="mt-1.5 flex items-center gap-0.5">
            {Array.from({ length: Math.min(state.aiHand.length, 10) }).map((_, idx) => (
              <div
                key={idx}
                className="h-7 w-4.5 rounded-sm border border-[#D4A94F]/40 bg-gradient-to-b from-[#0F2A5A] to-[#081331] shadow-sm flex items-center justify-center"
              >
                <div className="h-4 w-2 rounded-xs border border-[#D4A94F]/30 bg-[#D4A94F]/10" />
              </div>
            ))}
            <span className="ml-1 text-[10px] font-semibold text-[#A9B4C7]">
              ({state.aiHand.length})
            </span>
          </div>
        </div>

        {/* Reiniciar Rodada */}
        <button
          type="button"
          onClick={() => onReset(state.targetScore)}
          title="Reiniciar rodada"
          className="flex items-center gap-1 rounded-xl border border-white/15 bg-[#061810]/80 px-2.5 py-1 text-xs text-[#A9B4C7] transition hover:border-[#D4A94F] hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Nova rodada</span>
        </button>
      </div>

      {/* 2. ÁREA CENTRAL: A Mesa e a Corrente de Dominó com Vagas Laterais */}
      <div className="relative z-10 my-auto flex flex-1 items-center justify-between gap-2 py-3 overflow-hidden">
        {/* Vaga Oeste (Jogador 2 / Parceiro) */}
        <div className="hidden sm:flex flex-col items-center gap-1 text-center w-20 shrink-0 opacity-70">
          <div className="h-9 w-9 rounded-full border-2 border-dashed border-[#D4A94F]/40 bg-[#061810]/60 flex items-center justify-center text-xs text-[#F5D37A]">
            J2
          </div>
          <span className="text-[10px] font-medium text-[#A9B4C7]">Mesa 4P</span>
        </div>

        {/* O CENTRO DA MESA: Trilha das Pedras Jogadas */}
        <div className="flex flex-1 flex-col items-center justify-center px-1">
          {/* Status das Pontas da Trilha */}
          {state.chain.length > 0 && (
            <div className="mb-2 flex items-center justify-between w-full max-w-md px-2 text-[11px] font-bold text-[#F5D37A]">
              <span className="flex items-center gap-1 rounded-full bg-[#061810]/80 px-2 py-0.5 border border-[#D4A94F]/30">
                ◀ Ponta: {state.leftEnd ?? '—'}
              </span>
              <span className="text-[10px] tracking-wider text-white/50 uppercase">
                {state.chain.length} pedras na mesa
              </span>
              <span className="flex items-center gap-1 rounded-full bg-[#061810]/80 px-2 py-0.5 border border-[#D4A94F]/30">
                Ponta: {state.rightEnd ?? '—'} ▶
              </span>
            </div>
          )}

          {state.chain.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#F5D37A]/30 bg-[#061810]/50 p-6 text-center max-w-sm">
              <span className="text-xl mb-1">🎲</span>
              <p className="font-display text-sm font-bold text-[#F5D37A]">Mesa Aberta!</p>
              <p className="mt-1 text-xs text-white/80">
                Toque em qualquer pedra da sua mão para abrir a partida no centro.
              </p>
            </div>
          ) : (
            <div className="w-full max-h-[140px] sm:max-h-[170px] overflow-x-auto overflow-y-hidden py-3 scrollbar-none flex items-center justify-center">
              <div className="flex items-center gap-1.5 px-3">
                {state.chain.map((tile, idx) => {
                  const isDouble = tile.a === tile.b;
                  const isLeftEnd = idx === 0;
                  const isRightEnd = idx === state.chain.length - 1;

                  return (
                    <div
                      key={`${tile.id}-${idx}`}
                      className={`relative inline-flex items-center rounded-lg border border-[#C2B294] bg-gradient-to-b from-[#FFFFF8] to-[#EBE4D5] p-1 shadow-[0_4px_10px_rgba(0,0,0,0.5)] transition-transform ${
                        isDouble ? 'flex-col' : 'flex-row'
                      } ${isLeftEnd || isRightEnd ? 'ring-2 ring-[#F5D37A]' : ''}`}
                    >
                      <DominoPipFace val={tile.a} size="sm" />
                      <span
                        className={
                          isDouble
                            ? 'my-0.5 h-px w-5 bg-[#A8987E]'
                            : 'mx-0.5 h-5 w-px bg-[#A8987E]'
                        }
                      />
                      <DominoPipFace val={tile.b} size="sm" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Leste: O Monte de Compra Visual */}
        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={!canDraw}
            onClick={onDraw}
            title={canDraw ? 'Comprar pedra do monte' : 'Monte indisponível agora'}
            className={`group relative flex flex-col items-center justify-center rounded-xl border p-2 transition-all ${
              canDraw
                ? 'border-[#F5D37A] bg-[#103D2A] text-white shadow-[0_0_15px_rgba(245,211,122,0.4)] animate-pulse hover:scale-105'
                : 'border-white/15 bg-[#061810]/60 text-[#A9B4C7] opacity-60'
            }`}
          >
            {/* Pilha de pedras do monte */}
            <div className="relative mb-1">
              <div className="h-6 w-9 rounded-sm border border-[#D4A94F]/40 bg-[#0F2A5A] shadow" />
              <div className="absolute -top-1 left-0.5 h-6 w-9 rounded-sm border border-[#D4A94F]/40 bg-[#16386F] shadow" />
            </div>
            <span className="text-[10px] font-bold text-[#F5D37A]">
              Monte ({state.boneyard.length})
            </span>
            <span className="text-[8px] text-[#A9B4C7]">
              {canDraw ? 'Comprar' : 'Restam'}
            </span>
          </button>
        </div>
      </div>

      {/* 3. BASE DA MESA: Sua Mão com Animação de Elevação (Hover/Touch Lift) */}
      <div className="relative z-10 border-t border-white/10 pt-2">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar name={user.name} size="sm" online={isPlayerTurn} premiumFrame />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white">{user.name}</span>
                <Badge variant={isPlayerTurn ? 'gold' : 'navy'}>
                  {isPlayerTurn ? 'Sua Vez' : 'Aguarde...'}
                </Badge>
              </div>
              <p className="text-[10px] text-[#F5D37A]">
                Pontos: {state.playerPoints} / {state.targetScore}
              </p>
            </div>
          </div>

          {/* Botão Passar Vez quando bloqueado */}
          {canPass && (
            <button
              type="button"
              onClick={onPass}
              className="flex items-center gap-1.5 rounded-xl border border-[#EF4444] bg-[#EF4444]/20 px-3 py-1.5 text-xs font-bold text-white shadow-lg animate-bounce"
            >
              <SkipForward className="h-4 w-4 text-[#F5D37A]" />
              Passar a vez
            </button>
          )}
        </div>

        {/* Trilha de Pedras da sua mão com subida ao escolher */}
        <div className="flex items-end justify-center gap-1.5 sm:gap-2.5 overflow-x-auto pb-1 pt-4 scrollbar-none">
          {state.playerHand.map((tile: DominoTile) => {
            const sides = isPlayerTurn ? getPlayableSides(state, tile) : [];
            const playable = sides.length > 0;
            const isSelected = selectedTileId === tile.id;

            return (
              <div
                key={tile.id}
                className="relative flex flex-col items-center"
              >
                {/* Botões flutuantes para escolher a ponta quando cabe nos dois lados */}
                {isSelected && sides.length > 1 && (
                  <div className="absolute -top-9 z-30 flex items-center gap-1 rounded-xl bg-[#081331] p-1 shadow-2xl border border-[#D4A94F] animate-fade-in">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlayTile(tile.id, 'left');
                        setSelectedTileId(null);
                      }}
                      className="rounded-lg bg-[#D4A94F] px-2 py-0.5 text-[10px] font-bold text-[#0A183D] hover:bg-[#F5D37A]"
                    >
                      ◀ Esq
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlayTile(tile.id, 'right');
                        setSelectedTileId(null);
                      }}
                      className="rounded-lg bg-[#D4A94F] px-2 py-0.5 text-[10px] font-bold text-[#0A183D] hover:bg-[#F5D37A]"
                    >
                      Dir ▶
                    </button>
                  </div>
                )}

                {/* A pedra de dominó física */}
                <button
                  type="button"
                  disabled={!playable}
                  onClick={() => handleTileClick(tile)}
                  className={`group relative flex flex-col items-center rounded-xl border-2 p-1 transition-all duration-200 cursor-pointer ${
                    playable
                      ? 'border-[#D4A94F] bg-gradient-to-b from-[#FFFFF8] to-[#E9DFCE] shadow-[0_6px_16px_rgba(0,0,0,0.5)] hover:-translate-y-4 hover:shadow-[0_12px_24px_rgba(212,169,79,0.5)] active:scale-95'
                      : 'border-[#A9B4C7]/20 bg-[#E2D9C8] opacity-50 cursor-not-allowed'
                  } ${isSelected ? '-translate-y-4 ring-2 ring-[#F5D37A] shadow-[0_12px_24px_rgba(212,169,79,0.6)]' : ''}`}
                >
                  <DominoPipFace val={tile.a} size="md" />
                  {/* Divisória central com rebite de metal clássico */}
                  <div className="relative my-0.5 flex w-7 items-center justify-center">
                    <span className="h-0.5 w-full bg-[#A8987E]" />
                    <span className="absolute h-1.5 w-1.5 rounded-full bg-[#D4A94F] border border-[#8C7650]" />
                  </div>
                  <DominoPipFace val={tile.b} size="md" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
