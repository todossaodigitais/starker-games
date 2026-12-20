import type { DotsAndBoxesState, DotsMove } from '@/games/dotsAndBoxesEngine';

export interface DotsAndBoxesBoardProps {
  state: DotsAndBoxesState;
  onMove: (move: DotsMove) => void;
  theme?: 'basic' | '3d';
}

export function DotsAndBoxesBoard({ state, onMove, theme = 'basic' }: DotsAndBoxesBoardProps) {
  const n = state.gridSize;
  const cells = n * 2 + 1;

  return (
    <div className="flex h-full min-h-0 w-full items-center justify-center">
      <div
        className={`grid aspect-square w-full max-w-[min(calc(100vw-40px),calc(100dvh-10rem),820px)] items-center justify-items-center rounded-2xl border-2 p-1.5 shadow-2xl sm:p-3 ${
          theme === '3d'
            ? 'border-[#D4A94F]/50 bg-[linear-gradient(145deg,#4A2C14,#2B1809)] shadow-[inset_0_2px_12px_rgba(0,0,0,0.65)]'
            : 'border-[#D4A94F]/35 bg-[#0A183D]/95'
        }`}
        style={{
          gridTemplateColumns: Array.from({ length: cells }, (_, i) =>
            i % 2 === 0 ? 'clamp(12px, 2.6vw, 18px)' : 'minmax(0, 1fr)'
          ).join(' '),
          gridTemplateRows: Array.from({ length: cells }, (_, i) =>
            i % 2 === 0 ? 'clamp(12px, 2.6vw, 18px)' : 'minmax(0, 1fr)'
          ).join(' '),
        }}
      >
        {Array.from({ length: cells }).map((_, gr) =>
          Array.from({ length: cells }).map((__, gc) => {
            const rEven = gr % 2 === 0;
            const cEven = gc % 2 === 0;
            const key = `${gr}-${gc}`;

            // Dot
            if (rEven && cEven) {
              return (
                <span
                  key={key}
                  className="h-3 w-3 rounded-full bg-[#F5D37A] shadow-[0_0_8px_rgba(245,211,122,0.7)] sm:h-3.5 sm:w-3.5"
                />
              );
            }

            // Horizontal edge
            if (rEven && !cEven) {
              const row = gr / 2;
              const col = (gc - 1) / 2;
              const owner = state.hEdges[row]?.[col];
              const isClaimed = owner !== null;

              return (
                <button
                  key={key}
                  type="button"
                  disabled={isClaimed || state.winner !== null}
                  onClick={() => onMove({ orientation: 'h', row, col })}
                  aria-label={`Linha horizontal ${row + 1}, ${col + 1}`}
                  className="group relative flex h-full w-full cursor-pointer items-center justify-center before:absolute before:inset-x-0 before:-inset-y-2 before:content-[''] disabled:cursor-default"
                >
                  <span
                    className={`h-2.5 w-full rounded-full transition-all sm:h-3 ${
                      isClaimed
                        ? owner === 1
                          ? 'bg-[#D4A94F] shadow-[0_0_10px_rgba(212,169,79,0.6)]'
                          : 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.6)]'
                        : 'bg-[#A9B4C7]/25 group-hover:bg-[#F5D37A]/70 group-active:bg-[#F5D37A]'
                    }`}
                  />
                </button>
              );
            }

            // Vertical edge
            if (!rEven && cEven) {
              const row = (gr - 1) / 2;
              const col = gc / 2;
              const owner = state.vEdges[row]?.[col];
              const isClaimed = owner !== null;

              return (
                <button
                  key={key}
                  type="button"
                  disabled={isClaimed || state.winner !== null}
                  onClick={() => onMove({ orientation: 'v', row, col })}
                  aria-label={`Linha vertical ${row + 1}, ${col + 1}`}
                  className="group relative flex h-full w-full cursor-pointer items-center justify-center before:absolute before:inset-y-0 before:-inset-x-2 before:content-[''] disabled:cursor-default"
                >
                  <span
                    className={`h-full w-2.5 rounded-full transition-all sm:w-3 ${
                      isClaimed
                        ? owner === 1
                          ? 'bg-[#D4A94F] shadow-[0_0_10px_rgba(212,169,79,0.6)]'
                          : 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.6)]'
                        : 'bg-[#A9B4C7]/25 group-hover:bg-[#F5D37A]/70 group-active:bg-[#F5D37A]'
                    }`}
                  />
                </button>
              );
            }

            // Box center
            const r = (gr - 1) / 2;
            const c = (gc - 1) / 2;
            const boxOwner = state.boxes[r]?.[c];
            const isAlternate = (r + c) % 2 === 1;

            return (
              <div
                key={key}
                className={`flex h-full w-full items-center justify-center rounded-lg text-xs font-extrabold transition-all sm:text-sm ${
                  boxOwner === 1
                    ? 'border border-[#D4A94F]/50 bg-gradient-to-br from-[#D4A94F]/30 to-[#D4A94F]/10 text-[#F5D37A]'
                    : boxOwner === 2
                      ? 'border border-[#38BDF8]/50 bg-gradient-to-br from-[#38BDF8]/30 to-[#38BDF8]/10 text-[#38BDF8]'
                      : isAlternate
                        ? 'bg-[#0F2A5A]/35'
                        : 'bg-transparent'
                }`}
              >
                {boxOwner === 1 ? 'J1' : boxOwner === 2 ? 'J2' : ''}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
