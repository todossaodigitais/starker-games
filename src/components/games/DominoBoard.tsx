import { useEffect, useRef, useState } from 'react';
import { SkipForward } from 'lucide-react';
import { StarkerLogo } from '@/components/brand/StarkerLogo';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import {
  getPlayableSides,
  type DominoSeat,
  type DominoSide,
  type DominoState,
  type DominoTile,
} from '@/games/dominoEngine';
import { useApp } from '@/services/appContext';

function DominoChainTile({
  tile,
  isChainStart,
  isChainEnd,
  pipSize,
  chainDivider,
  doubleDivider,
  isCorner,
  mirrored,
}: {
  tile: DominoTile;
  isChainStart: boolean;
  isChainEnd: boolean;
  pipSize: PipSize;
  chainDivider: string;
  doubleDivider: string;
  isCorner: boolean;
  mirrored: boolean;
}) {
  const isDouble = tile.a === tile.b;
  // Dobraduras (carroças) ficam perpendiculares ao caminho; nas curvas a pedra é vertical.
  const isVertical = isDouble ? !isCorner : isCorner;
  // Em fileiras invertidas a pedra é espelhada para o encaixe continuar apontando para fora.
  const [first, second] = mirrored ? [tile.b, tile.a] : [tile.a, tile.b];

  return (
    <div
      className={`relative inline-flex shrink-0 items-center rounded-lg border border-[#C2B294] bg-gradient-to-b from-[#FFFFF8] to-[#EBE4D5] p-1 shadow-[0_4px_10px_rgba(0,0,0,0.5)] ${
        isVertical ? 'flex-col' : 'flex-row'
      } ${isChainStart || isChainEnd ? 'ring-2 ring-[#F5D37A]' : ''} ${
        isCorner ? '-my-2 z-10 sm:-my-2.5' : ''
      }`}
    >
      <DominoPipFace val={first} size={pipSize} />
      <span
        className={
          isVertical
            ? `my-0.5 h-px ${doubleDivider} bg-[#A8987E]`
            : `mx-0.5 w-px ${chainDivider} bg-[#A8987E]`
        }
      />
      <DominoPipFace val={second} size={pipSize} />
    </div>
  );
}

/**
 * Corrente de dominó em formato de cobrinha: as fileiras alternam a direção,
 * então o fim de uma fileira conecta com o início da fileira de baixo.
 */
function DominoSnake({
  chain,
  pipSize,
  chainDivider,
  doubleDivider,
}: {
  chain: DominoTile[];
  pipSize: PipSize;
  chainDivider: string;
  doubleDivider: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilesPerRow, setTilesPerRow] = useState(6);

  const pipWidth = pipSize === 'xs' ? 16 : pipSize === 'sm' ? 20 : 28;
  const estimatedTileWidth = pipWidth * 2 + 16;

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const update = () => {
      const capacity = Math.floor((element.clientWidth - 8) / (estimatedTileWidth + 6));
      setTilesPerRow(Math.max(3, capacity));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [estimatedTileWidth]);

  interface SnakeRow {
    tiles: DominoTile[];
    startIndex: number;
    reversed: boolean;
  }

  // Monta fileiras conectadas: a partir da segunda, a primeira pedra é a curva
  // que liga a fileira de cima à de baixo (como uma cobrinha contínua).
  const rows: SnakeRow[] = [];
  let cursor = 0;
  while (cursor < chain.length) {
    const reversed = rows.length % 2 === 1;
    const startIndex = cursor;
    const rowTiles: DominoTile[] = [];

    if (rows.length > 0) {
      rowTiles.push(chain[cursor]);
      cursor += 1;
    }

    while (rowTiles.length < tilesPerRow && cursor < chain.length) {
      rowTiles.push(chain[cursor]);
      cursor += 1;
    }

    rows.push({ tiles: rowTiles, startIndex, reversed });
  }

  return (
    <div ref={containerRef} className="flex w-full flex-col px-1">
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`flex w-full items-center gap-1 sm:gap-1.5 ${
            row.reversed ? 'flex-row-reverse' : ''
          }`}
        >
          {row.tiles.map((tile, tileIndex) => {
            const globalIndex = row.startIndex + tileIndex;
            const isCorner = rowIndex > 0 && tileIndex === 0;
            return (
              <DominoChainTile
                key={`${tile.id}-${rowIndex}-${tileIndex}`}
                tile={tile}
                isChainStart={globalIndex === 0}
                isChainEnd={globalIndex === chain.length - 1}
                pipSize={pipSize}
                chainDivider={chainDivider}
                doubleDivider={doubleDivider}
                isCorner={isCorner}
                mirrored={row.reversed && !isCorner}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export interface DominoBoardProps {
  state: DominoState;
  onPlayTile: (tileId: string, side: DominoSide) => void;
  onDraw: () => void;
  onPass: () => void;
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

type PipSize = 'xs' | 'sm' | 'md' | 'lg';

const PIP_SIZE_CLASS: Record<PipSize, string> = {
  xs: 'h-4 w-4',
  sm: 'h-5 w-5',
  md: 'h-7 w-7',
  lg: 'h-8 w-8 sm:h-10 sm:w-10',
};

function DominoPipFace({ val, size = 'md' }: { val: number; size?: PipSize }) {
  const pips = PIP_POSITIONS[val] || [];
  const color = PIP_COLORS[val] || '#0A183D';

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${PIP_SIZE_CLASS[size]} shrink-0`}
      aria-label={`${val}`}
    >
      {pips.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r={12} fill={color} />
      ))}
    </svg>
  );
}

function shortOpponentName(name: string): string {
  return name.replace(/^IA Starker\s+/, 'IA ');
}

function OpponentSeatCard({
  seat,
  isTurn,
  layout,
}: {
  seat: DominoSeat;
  isTurn: boolean;
  layout: 'top' | 'side';
}) {
  const shell = isTurn
    ? 'border-[#D4A94F] bg-[#0B2C1D] shadow-[0_0_14px_rgba(212,169,79,0.3)]'
    : 'border-white/15 bg-[#061810]/80';

  if (layout === 'top') {
    return (
      <div
        className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 transition ${shell}`}
      >
        <Avatar name={seat.name} size="sm" online={isTurn} />
        <div className="text-left leading-tight">
          <p className="text-[11px] font-bold text-white">{seat.name}</p>
          <p className="text-[10px] text-[#F5D37A]">{seat.points} pts</p>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: Math.min(seat.hand.length, 4) }).map((_, idx) => (
            <div
              key={idx}
              className="h-5 w-3 rounded-[2px] border border-[#D4A94F]/40 bg-gradient-to-b from-[#0F2A5A] to-[#081331]"
            />
          ))}
          <span className="ml-0.5 text-[10px] font-semibold text-[#A9B4C7]">
            ({seat.hand.length})
          </span>
        </div>
        {isTurn ? <Badge variant="gold">Vez</Badge> : null}
      </div>
    );
  }

  return (
    <div
      className={`flex w-14 flex-col items-center gap-1 rounded-xl border px-1 py-1.5 text-center transition sm:w-24 ${shell}`}
    >
      <Avatar name={seat.name} size="sm" online={isTurn} />
      <p className="max-w-full truncate text-[9px] font-bold leading-tight text-white sm:text-[10px]">
        {shortOpponentName(seat.name)}
      </p>
      <p className="text-[9px] leading-tight text-[#F5D37A]">{seat.points} pts</p>
      <div className="flex items-center gap-0.5" title={`${seat.hand.length} pedras na mão`}>
        <span className="inline-block h-3.5 w-2.5 rounded-[2px] border border-[#D4A94F]/50 bg-gradient-to-b from-[#0F2A5A] to-[#081331]" />
        <span className="text-[9px] font-semibold text-[#A9B4C7]">{seat.hand.length}</span>
      </div>
      {isTurn ? (
        <Badge variant="gold" className="px-1.5 py-0 text-[9px]">
          Vez
        </Badge>
      ) : null}
    </div>
  );
}

export function DominoBoard({
  state,
  onPlayTile,
  onDraw,
  onPass,
}: DominoBoardProps) {
  const { user } = useApp();
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);

  const humanSeat = state.seats[0];
  const totalPlayers = state.seats.length;
  // Assentos ao redor da mesa: humano embaixo; oponentes em cima, esquerda e direita.
  const leftSeatIndex = totalPlayers >= 3 ? 1 : null;
  const topSeatIndex = totalPlayers === 2 ? 1 : 2;
  const rightSeatIndex = totalPlayers === 4 ? 3 : null;
  const leftSeat = leftSeatIndex !== null ? state.seats[leftSeatIndex] : null;
  const topSeat = state.seats[topSeatIndex] ?? null;
  const rightSeat = rightSeatIndex !== null ? state.seats[rightSeatIndex] : null;

  const isPlayerTurn = state.turn === 0 && state.winner === null;
  const hasAnyPlayable = humanSeat.hand.some((t) => getPlayableSides(state, t).length > 0);
  const canDraw = isPlayerTurn && !hasAnyPlayable && state.boneyard.length > 0;
  const canPass = isPlayerTurn && !hasAnyPlayable && state.boneyard.length === 0;

  // Pips da corrente encolhem conforme a mesa enche para caber sem cortar.
  const chainPipSize: PipSize =
    state.chain.length > 18 ? 'xs' : state.chain.length > 9 ? 'sm' : 'md';
  const chainDivider =
    chainPipSize === 'xs' ? 'h-4' : chainPipSize === 'sm' ? 'h-5' : 'h-7';
  const doubleDivider = chainPipSize === 'xs' ? 'w-4' : 'w-5';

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
    <div className="relative flex h-full w-full select-none flex-col overflow-hidden rounded-2xl border-2 border-[#352313] bg-[radial-gradient(ellipse_at_center,#15543B_0%,#0C3825_60%,#061E14_100%)] p-2 text-white shadow-2xl sm:border-4 sm:p-3">
      {/* Marca d'água no centro do feltro */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-8">
        <StarkerLogo variant="emblem" size="lg" showSlogan />
      </div>

      {/* 1. TOPO DA MESA: assento superior */}
      {topSeat ? (
        <div className="relative z-10 flex shrink-0 items-center justify-center border-b border-white/10 pb-1.5">
          <OpponentSeatCard
            seat={topSeat}
            isTurn={state.turn === topSeatIndex && state.winner === null}
            layout="top"
          />
        </div>
      ) : null}

      {/* 2. ÁREA CENTRAL: mesa, corrente e assentos laterais */}
      <div className="relative z-10 flex min-h-0 flex-1 items-stretch gap-1.5 py-1 sm:gap-3 sm:py-2">
        {leftSeat && leftSeatIndex !== null ? (
          <div className="flex shrink-0 flex-col items-center justify-center">
            <OpponentSeatCard
              seat={leftSeat}
              isTurn={state.turn === leftSeatIndex && state.winner === null}
              layout="side"
            />
          </div>
        ) : null}

        <div className="flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center gap-1.5">
          {state.chain.length > 0 && (
            <div className="flex w-full max-w-md shrink-0 items-center justify-between gap-1 px-0.5 text-[9px] font-bold text-[#F5D37A] sm:text-[11px]">
              <span className="flex items-center gap-1 whitespace-nowrap rounded-full border border-[#D4A94F]/30 bg-[#061810]/80 px-1.5 py-0.5">
                ◀ {state.leftEnd ?? '—'}
              </span>
              <span className="truncate text-center text-[8px] uppercase tracking-wider text-white/55 sm:text-[10px]">
                {state.chain.length} na mesa
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap rounded-full border border-[#D4A94F]/30 bg-[#061810]/80 px-1.5 py-0.5">
                {state.rightEnd ?? '—'} ▶
              </span>
            </div>
          )}

          {state.chain.length === 0 ? (
            <div className="flex max-w-xs flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#F5D37A]/30 bg-[#061810]/50 p-4 text-center sm:p-6">
              <span className="mb-1 text-xl">🎲</span>
              <p className="font-display text-sm font-bold text-[#F5D37A]">Mesa Aberta!</p>
              <p className="mt-1 text-[11px] text-white/80 sm:text-xs">
                Toque em qualquer pedra da sua mão para abrir a partida no centro.
              </p>
            </div>
          ) : (
            // Corrente em cobrinha: as fileiras alternam de direção e se conectam.
            <div className="flex min-h-0 w-full flex-1 items-start justify-center overflow-y-auto overscroll-contain py-1 scrollbar-none">
              <DominoSnake
                chain={state.chain}
                pipSize={chainPipSize}
                chainDivider={chainDivider}
                doubleDivider={doubleDivider}
              />
            </div>
          )}
        </div>

        {rightSeat && rightSeatIndex !== null ? (
          <div className="flex shrink-0 flex-col items-center justify-center">
            <OpponentSeatCard
              seat={rightSeat}
              isTurn={state.turn === rightSeatIndex && state.winner === null}
              layout="side"
            />
          </div>
        ) : null}
      </div>

      {/* 3. BASE DA MESA: jogador humano, monte e sua mão */}
      <div className="relative z-10 shrink-0 border-t border-white/10 pt-1.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <Avatar name={user.name} size="sm" online={isPlayerTurn} premiumFrame />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-xs font-bold text-white">{user.name}</span>
                <Badge
                  variant={isPlayerTurn ? 'gold' : 'navy'}
                  className="px-2 py-0.5 text-[10px]"
                >
                  {isPlayerTurn ? 'Sua Vez' : 'Aguarde...'}
                </Badge>
              </div>
              <p className="text-[10px] text-[#F5D37A]">
                Pontos: {humanSeat.points} / {state.targetScore}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {canPass && (
              <button
                type="button"
                onClick={onPass}
                title="Passar a vez"
                className="flex items-center gap-1 rounded-xl border border-[#EF4444] bg-[#EF4444]/20 px-2 py-1.5 text-[11px] font-bold text-white shadow-lg animate-bounce"
              >
                <SkipForward className="h-4 w-4 text-[#F5D37A]" />
                Passar vez
              </button>
            )}

            {/* Monte de compra compacto junto ao jogador */}
            <button
              type="button"
              disabled={!canDraw}
              onClick={onDraw}
              title={canDraw ? 'Comprar pedra do monte' : 'Monte indisponível agora'}
              className={`group flex items-center gap-1.5 rounded-xl border px-2 py-1.5 transition-all ${
                canDraw
                  ? 'border-[#F5D37A] bg-[#103D2A] text-white shadow-[0_0_15px_rgba(245,211,122,0.4)] animate-pulse hover:brightness-110'
                  : 'border-white/15 bg-[#061810]/60 text-[#A9B4C7] opacity-70'
              }`}
            >
              <span className="relative block h-6 w-8 shrink-0">
                <span className="absolute bottom-0 left-0 block h-5 w-7 rounded-sm border border-[#D4A94F]/40 bg-[#0F2A5A] shadow" />
                <span className="absolute left-1 top-0 block h-5 w-7 rounded-sm border border-[#D4A94F]/40 bg-[#16386F] shadow" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[10px] font-bold text-[#F5D37A]">
                  Monte ({state.boneyard.length})
                </span>
                <span className="block text-[8px] text-[#A9B4C7]">
                  {canDraw ? 'Comprar' : 'Restam'}
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Mão do jogador com subida ao escolher; quebra linha se crescer */}
        <div className="flex flex-wrap items-end justify-center gap-1 pb-0.5 pt-4 sm:gap-2.5">
          {humanSeat.hand.map((tile: DominoTile) => {
            const sides = isPlayerTurn ? getPlayableSides(state, tile) : [];
            const playable = sides.length > 0;
            const isSelected = selectedTileId === tile.id;

            return (
              <div key={tile.id} className="relative flex flex-col items-center">
                {/* Botões flutuantes para escolher a ponta quando cabe nos dois lados */}
                {isSelected && sides.length > 1 && (
                  <div className="absolute -top-9 z-30 flex items-center gap-1 rounded-xl border border-[#D4A94F] bg-[#081331] p-1 shadow-2xl animate-fade-in">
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
                  className={`group relative flex cursor-pointer flex-col items-center rounded-xl border-2 p-1 transition-all duration-200 ${
                    playable
                      ? 'border-[#D4A94F] bg-gradient-to-b from-[#FFFFF8] to-[#E9DFCE] shadow-[0_6px_16px_rgba(0,0,0,0.5)] hover:border-[#F5D37A] hover:shadow-[0_12px_24px_rgba(212,169,79,0.5)] active:brightness-95'
                      : 'cursor-not-allowed border-[#A9B4C7]/20 bg-[#E2D9C8] opacity-50'
                  } ${isSelected ? '-translate-y-4 shadow-[0_12px_24px_rgba(212,169,79,0.6)] ring-2 ring-[#F5D37A]' : ''}`}
                >
                  <DominoPipFace val={tile.a} size="lg" />
                  {/* Divisória central com rebite de metal clássico */}
                  <div className="relative my-0.5 flex w-8 items-center justify-center sm:w-10">
                    <span className="h-0.5 w-full bg-[#A8987E]" />
                    <span className="absolute h-1.5 w-1.5 rounded-full border border-[#8C7650] bg-[#D4A94F]" />
                  </div>
                  <DominoPipFace val={tile.b} size="lg" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
