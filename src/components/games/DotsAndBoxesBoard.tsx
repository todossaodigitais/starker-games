import type { DotsAndBoxesState, DotsMove } from '@/games/dotsAndBoxesEngine';

export interface DotsAndBoxesBoardProps {
  state: DotsAndBoxesState;
  onMove: (move: DotsMove) => void;
}

export function DotsAndBoxesBoard({ state, onMove }: DotsAndBoxesBoardProps) {
  const n = state.gridSize;
  const cells = n * 2 + 1;

  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="grid aspect-square w-full max-w-[min(92vw,calc(100dvh-12rem),640px)] items-center justify-items-center rounded-2xl border border-[#D4A94F]/30 bg-[#0A183D]/90 p-3 shadow-2xl sm:p-5"
        style={{
          gridTemplateColumns: Array.from({ length: cells }, (_, i) =>
            i % 2 === 0 ? '12px' : '1fr'
          ).join(' '),
          gridTemplateRows: Array.from({ length: cells }, (_, i) =>
            i % 2 === 0 ? '12px' : '1fr'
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
                  className="h-3 w-3 rounded-full bg-[#F5D37A] shadow-[0_0_8px_rgba(245,211,122,0.6)]"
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
                  className={`h-2.5 w-full rounded-full transition-all cursor-pointer ${
                    isClaimed
                      ? owner === 1
                        ? 'bg-[#D4A94F] shadow-[0_0_10px_rgba(212,169,79,0.5)]'
                        : 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.5)]'
                      : 'bg-[#A9B4C7]/20 hover:bg-[#F5D37A]/60'
                  }`}
                />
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
                  className={`h-full w-2.5 rounded-full transition-all cursor-pointer ${
                    isClaimed
                      ? owner === 1
                        ? 'bg-[#D4A94F] shadow-[0_0_10px_rgba(212,169,79,0.5)]'
                        : 'bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.5)]'
                      : 'bg-[#A9B4C7]/20 hover:bg-[#F5D37A]/60'
                  }`}
                />
              );
            }

            // Box center
            const r = (gr - 1) / 2;
            const c = (gc - 1) / 2;
            const boxOwner = state.boxes[r]?.[c];

            return (
              <div
                key={key}
                className={`flex h-full w-full items-center justify-center rounded-lg text-xs font-extrabold transition-all sm:text-sm ${
                  boxOwner === 1
                    ? 'border border-[#D4A94F]/40 bg-[#D4A94F]/25 text-[#F5D37A]'
                    : boxOwner === 2
                      ? 'border border-[#38BDF8]/40 bg-[#38BDF8]/25 text-[#38BDF8]'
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
