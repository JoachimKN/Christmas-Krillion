import { MAX_ALTITUDE, RARITY_META, SKY_LANDMARKS } from '../data/christmasQuestions';
import type { RoundRecord } from '../types/game';

interface AltitudeMeterProps {
  altitude: number;
  rounds: RoundRecord[];
  activeRoundIndex: number;
  variant?: 'desktop' | 'mobile';
}

export function AltitudeMeter({
  altitude,
  rounds,
  variant = 'desktop',
}: AltitudeMeterProps) {
  const pct = Math.min(100, Math.max(0, (altitude / MAX_ALTITUDE) * 100));

  // Precompute cumulative heights of each completed round for dots on the gauge
  let cumulative = 0;
  const markers = rounds.map((r, idx) => {
    cumulative += r.result.altitudeGain;
    return {
      idx,
      alt: cumulative,
      pct: Math.min(100, (cumulative / MAX_ALTITUDE) * 100),
      color: RARITY_META[r.result.rarity].color,
      points: r.result.points,
    };
  });

  if (variant === 'mobile') {
    return (
      <div className="mx-auto mb-4 w-full max-w-xl px-1 lg:hidden">
        <div className="mb-1 flex items-center justify-between text-xs text-slate-200/90">
          <span>Sleigh Altitude</span>
          <span className="font-mono-num font-semibold text-[#fde68a]">
            {altitude.toLocaleString()}m / 7,000m
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full border border-white/15 bg-[#0b1623]/80">
          <div
            className="h-full transition-[width] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              width: `${pct}%`,
              background:
                'linear-gradient(to right, #73a8be 0%, #38bdf8 30%, #34d399 60%, #c084fc 82%, #f6c86e 100%)',
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <aside
      className="pointer-events-none fixed right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex"
      aria-label={`Altitude meter: ${altitude} of ${MAX_ALTITUDE} meters`}
    >
      <div className="font-mono-num text-right text-xs font-semibold text-[#fde68a]">
        7,000m
      </div>

      <div className="relative flex h-[54vh] min-h-[290px] max-h-[470px] items-stretch gap-3">
        {/* Milestone labels */}
        <div className="relative w-32 text-right">
          {[SKY_LANDMARKS[6], SKY_LANDMARKS[4], SKY_LANDMARKS[3], SKY_LANDMARKS[1]].map((lm) => {
            const lmPct = (lm.altitude / MAX_ALTITUDE) * 100;
            const reached = altitude >= lm.altitude;
            return (
              <div
                key={lm.altitude}
                className="absolute right-0 -translate-y-1/2 text-[11px] leading-tight transition-colors duration-500"
                style={{ bottom: `${lmPct}%` }}
              >
                <div className={reached ? 'font-semibold text-[#f1f5f7]' : 'text-slate-400/75'}>
                  {lm.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Vertical bar track */}
        <div className="relative w-3 overflow-hidden rounded-full border border-white/20 bg-[#0b1623]/80 backdrop-blur-sm">
          {/* Filled altitude column */}
          <div
            className="absolute inset-x-0 bottom-0 transition-[height] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              height: `${pct}%`,
              background:
                'linear-gradient(to top, #73a8be 0%, #38bdf8 28%, #34d399 58%, #c084fc 80%, #f6c86e 100%)',
            }}
          />

          {/* Landmark tick notches */}
          {[1000, 2200, 3800, 5000, 6200].map((mark) => (
            <div
              key={mark}
              className="absolute inset-x-0 h-px bg-white/30"
              style={{ bottom: `${(mark / MAX_ALTITUDE) * 100}%` }}
            />
          ))}
        </div>

        {/* Round dots along the flight */}
        <div className="relative w-4">
          {markers.map((m) => (
            <div
              key={m.idx}
              className="absolute left-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#0b1623]"
              style={{
                bottom: `${m.pct}%`,
                backgroundColor: m.color,
                boxShadow: `0 0 8px ${m.color}`,
              }}
              title={`Q${m.idx + 1}: +${m.points} pts`}
            />
          ))}
          {/* Active marker dot */}
          <div
            className="absolute -left-[25px] h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#0b1623] bg-[#f6c86e] shadow-[0_0_12px_rgba(246,200,110,0.9)] transition-[bottom] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ bottom: `${pct}%` }}
          />
        </div>
      </div>

      <div className="font-mono-num text-right text-xs text-slate-300/80">0m Village</div>
    </aside>
  );
}
