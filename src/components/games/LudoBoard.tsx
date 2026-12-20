import { Dices, Play, SkipForward } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  getLegalLudoMoves,
  LUDO_HOME,
  LUDO_TRACK_LENGTH,
  type LudoColor,
  type LudoState,
  type LudoToken,
} from '@/games/ludoEngine';

export interface LudoBoardProps {
  state: LudoState;
  onRoll: () => void;
  onMove: (tokenIndex: number) => void;
  onPass: () => void;
}

const COLOR_HEX: Record<LudoColor, string> = {
  red: '#EF4444',
  blue: '#38BDF8',
  green: '#22C55E',
  yellow: '#F5D37A',
};

const PLAYER_STYLES: Record<LudoColor, { token: string; ring: string; label: string }> = {
  red: {
    token: 'from-[#F87171] to-[#991B1B] border-[#FCA5A5]',
    ring: 'ring-[#EF4444]',
    label: 'Vermelho',
  },
  blue: {
    token: 'from-[#7DD3FC] to-[#075985] border-[#BAE6FD]',
    ring: 'ring-[#38BDF8]',
    label: 'Azul',
  },
  green: {
    token: 'from-[#4ADE80] to-[#166534] border-[#86EFAC]',
    ring: 'ring-[#22C55E]',
    label: 'Verde',
  },
  yellow: {
    token: 'from-[#F5D37A] to-[#A16207] border-[#FDE68A]',
    ring: 'ring-[#D4A94F]',
    label: 'Amarelo',
  },
};

const CENTER = 50;
const TRACK_RADIUS = 41;

function polar(angleDeg: number, radius: number): [number, number] {
  const rad = (angleDeg * Math.PI) / 180;
  return [CENTER + radius * Math.cos(rad), CENTER + radius * Math.sin(rad)];
}

/** Cada jogador tem seu ponto de entrada; o jogador 0 começa embaixo à esquerda. */
function playerBaseAngle(playerIndex: number): number {
  return 135 + playerIndex * 90;
}

function trackPosition(playerIndex: number, progress: number): [number, number] {
  const step = 360 / LUDO_TRACK_LENGTH;
  return polar(playerBaseAngle(playerIndex) + progress * step, TRACK_RADIUS);
}

function homePosition(playerIndex: number, progress: number): [number, number] {
  const ratio = (progress - 50) / 6;
  return polar(playerBaseAngle(playerIndex), 36 - ratio * 32);
}

function basePosition(playerIndex: number, tokenIndex: number): [number, number] {
  const [cx, cy] = polar(playerBaseAngle(playerIndex), 29);
  const offsets = [
    [-5, -5],
    [5, -5],
    [-5, 5],
    [5, 5],
  ];
  const [dx, dy] = offsets[tokenIndex % 4];
  return [cx + dx, cy + dy];
}

function tokenPosition(
  playerIndex: number,
  token: LudoToken,
  tokenIndex: number
): [number, number] {
  if (token.position < 0) return basePosition(playerIndex, tokenIndex);
  if (token.position <= 50) return trackPosition(playerIndex, token.position);
  if (token.position < LUDO_HOME) return homePosition(playerIndex, token.position);
  return polar(playerBaseAngle(playerIndex), 5);
}

export function LudoBoard({ state, onRoll, onMove, onPass }: LudoBoardProps) {
  const currentPlayer = state.players[state.turn];
  const legalMoves = getLegalLudoMoves(state);
  const canAct = state.dice === null && state.winner === null && currentPlayer.isHuman;
  const mustPass = state.dice !== null && legalMoves.length === 0 && currentPlayer.isHuman;

  // Deslocamento leve para peças na mesma casa não ficarem uma em cima da outra.
  const occupancy = new Map<string, number>();
  const tokenEntries = state.players.flatMap((player, playerIndex) =>
    player.tokens.map((token, tokenIndex) => {
      const [x, y] = tokenPosition(playerIndex, token, tokenIndex);
      const key = `${Math.round(x / 3)}-${Math.round(y / 3)}`;
      const stack = occupancy.get(key) ?? 0;
      occupancy.set(key, stack + 1);
      return {
        player,
        playerIndex,
        token,
        tokenIndex,
        x: x + stack * 1.4,
        y: y + stack * 0.7,
      };
    })
  );

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
      {/* HUD de turno e dado */}
      <div className="flex w-full max-w-[min(calc(100vw-40px),620px)] items-center justify-between gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3 py-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: COLOR_HEX[currentPlayer.color] }}
          />
          <span className="truncate text-[11px] font-bold text-white">
            Vez: {currentPlayer.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4A94F]/40 bg-[#0F2A5A] font-display text-base font-extrabold text-[#F5D37A]">
            {state.dice ?? '–'}
          </div>
          {canAct ? (
            <Button size="sm" variant="premium" leftIcon={<Dices className="h-3.5 w-3.5" />} onClick={onRoll}>
              Rolar
            </Button>
          ) : mustPass ? (
            <Button size="sm" variant="secondary" leftIcon={<SkipForward className="h-3.5 w-3.5" />} onClick={onPass}>
              Passar
            </Button>
          ) : state.dice !== null ? (
            <Badge variant="gold">Escolha a peça</Badge>
          ) : (
            <Badge variant="navy">{currentPlayer.isHuman ? 'Aguardando' : 'IA jogando...'}</Badge>
          )}
        </div>
      </div>

      {/* Tabuleiro circular */}
      <div className="relative mx-auto aspect-square w-full max-w-[min(calc(100vw-40px),calc(100dvh-10.5rem),620px)] rounded-2xl border-2 border-[#D4A94F]/40 bg-[#07122C] shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <circle cx="50" cy="50" r="49" fill="#07122C" />
          <circle cx="50" cy="50" r="46" fill="none" stroke="#D4A94F" strokeOpacity="0.18" strokeWidth="0.5" />

          {/* Zonas de base de cada jogador */}
          {state.players.map((player, index) => {
            const [bx, by] = polar(playerBaseAngle(index), 29);
            return (
              <g key={player.id}>
                <circle
                  cx={bx}
                  cy={by}
                  r="13"
                  fill={COLOR_HEX[player.color]}
                  fillOpacity="0.1"
                  stroke={COLOR_HEX[player.color]}
                  strokeOpacity="0.45"
                  strokeWidth="0.6"
                />
                <circle cx={bx} cy={by} r="9" fill="none" stroke={COLOR_HEX[player.color]} strokeOpacity="0.2" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
              </g>
            );
          })}

          {/* Retas finais de cada jogador */}
          {state.players.map((player, index) => {
            const [x1, y1] = polar(playerBaseAngle(index), 36);
            const [x2, y2] = polar(playerBaseAngle(index), 6);
            return (
              <g key={`home-${player.id}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={COLOR_HEX[player.color]}
                  strokeOpacity="0.35"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {[0, 1, 2, 3, 4].map((step) => {
                  const [cx, cy] = polar(playerBaseAngle(index), 34 - step * 6);
                  return (
                    <circle
                      key={step}
                      cx={cx}
                      cy={cy}
                      r="1.1"
                      fill={COLOR_HEX[player.color]}
                      fillOpacity="0.7"
                    />
                  );
                })}
              </g>
            );
          })}

          {/* Pista principal (52 casas) */}
          {Array.from({ length: LUDO_TRACK_LENGTH }).map((_, trackIndex) => {
            const step = 360 / LUDO_TRACK_LENGTH;
            const [cx, cy] = polar(135 + trackIndex * step, TRACK_RADIUS);
            const isSafe =
              trackIndex % 13 === 0 || [8, 21, 34, 47].includes(trackIndex);
            return (
              <circle
                key={trackIndex}
                cx={cx}
                cy={cy}
                r={isSafe ? 1.5 : 1.1}
                fill={isSafe ? '#F5D37A' : '#A9B4C7'}
                fillOpacity={isSafe ? 0.85 : 0.35}
              />
            );
          })}

          {/* Centro */}
          <circle cx="50" cy="50" r="7.5" fill="#0A183D" stroke="#D4A94F" strokeWidth="0.7" />
          <text
            x="50"
            y="52.6"
            textAnchor="middle"
            fill="#F5D37A"
            fontSize="6.5"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
          >
            S
          </text>
        </svg>

        {/* Peças */}
        {tokenEntries.map(({ player, playerIndex, token, tokenIndex, x, y }) => {
          const canMove =
            playerIndex === state.turn &&
            currentPlayer.isHuman &&
            legalMoves.some((move) => move.tokenIndex === tokenIndex);
          return (
            <button
              key={token.id}
              type="button"
              disabled={!canMove}
              onClick={() => onMove(tokenIndex)}
              aria-label={`Peça ${tokenIndex + 1} de ${player.name}`}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute z-10 flex h-[6.5%] w-[6.5%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-gradient-to-br text-[8px] font-bold text-white shadow-[0_4px_8px_rgba(0,0,0,0.55)] transition ${
                PLAYER_STYLES[player.color].token
              } ${
                canMove
                  ? `cursor-pointer ring-2 ring-offset-1 ring-offset-[#07122C] animate-pulse ${PLAYER_STYLES[player.color].ring}`
                  : 'cursor-default'
              }`}
            >
              {tokenIndex + 1}
            </button>
          );
        })}
      </div>

      {/* Legenda dos jogadores */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {state.players.map((player, index) => (
          <span
            key={player.id}
            className={`flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
              state.turn === index
                ? 'border-[#D4A94F]/60 bg-[#D4A94F]/10 text-white'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/60 text-[#A9B4C7]'
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: COLOR_HEX[player.color] }}
            />
            {player.name} · {player.finished}/4
            {state.turn === index && state.dice === null && player.isHuman ? (
              <Play className="h-2.5 w-2.5 text-[#F5D37A]" />
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}
