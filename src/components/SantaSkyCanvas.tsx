import { useMemo } from 'react';
import { MAX_ALTITUDE, RARITY_META } from '../data/christmasQuestions';
import type { GamePhase, RarityKey } from '../types/game';
import { SantaSleighSprite } from './SantaSleighSprite';

interface SantaSkyCanvasProps {
  altitude: number;
  phase: GamePhase;
  lastGain?: number | null;
  lastRarity?: RarityKey | null;
  boostKey?: number;
}

const VILLAGE_BG_PATH = '/assets/aistudio/IMG_6852_57179458.jpeg';

export function SantaSkyCanvas({
  altitude,
  phase,
  lastGain = null,
  lastRarity = null,
  boostKey = 0,
}: SantaSkyCanvasProps) {
  const ratio = Math.min(1, Math.max(0, altitude / MAX_ALTITUDE));

  // Shift village gently downward as Santa climbs up through the atmosphere
  const villageTranslateY = Math.round(ratio * 58);
  const auroraOpacity = Math.max(0, Math.min(1, (ratio - 0.34) / 0.34));
  const cosmosOpacity = Math.max(0, Math.min(1, (ratio - 0.56) / 0.35));
  const cloudOpacity = Math.max(0, Math.min(0.65, ratio < 0.55 ? ratio * 1.3 : 1.15 - ratio));

  // Santa's vertical sky position in active game (higher altitude = higher in the sky!)
  const sleighBottomPercent = 18 + ratio * 64;
  const trailColor = lastRarity ? RARITY_META[lastRarity].color : '#f6c86e';

  const snowflakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 7) % 100}%`,
        size: i % 3 === 0 ? 4 : i % 3 === 1 ? 3 : 2,
        duration: 9 + (i % 7) * 1.8,
        delay: -((i * 1.7) % 14),
        opacity: 0.22 + (i % 5) * 0.12,
      })),
    []
  );

  const extraStars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 29 + 11) % 98}%`,
        top: `${(i * 19 + 4) % 72}%`,
        size: i % 5 === 0 ? 4 : 2,
        delay: (i * 0.45) % 4,
        color: i % 7 === 0 ? '#fde68a' : i % 11 === 0 ? '#bae6fd' : '#ffffff',
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a1420]"
      aria-hidden="true"
    >
      {/* Upper sky gradient that deepens with altitude */}
      <div
        className="absolute inset-0 transition-opacity duration-[1400ms]"
        style={{
          background:
            'linear-gradient(180deg, #050a14 0%, #0b182a 38%, #13253a 70%, #1d3545 100%)',
        }}
      />

      {/* Extra high-altitude constellations & stars */}
      <div
        className="absolute inset-0 transition-opacity duration-[1200ms]"
        style={{ opacity: 0.35 + cosmosOpacity * 0.65 }}
      >
        {extraStars.map((star) => (
          <span
            key={star.id}
            className="absolute block"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              animation: `twinkle ${2.8 + (star.delay % 2)}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* North Star radiant crown at the very top when approaching 7,000m */}
      <div
        className="absolute left-1/2 top-8 -translate-x-1/2 transition-all duration-[1400ms]"
        style={{
          opacity: Math.max(0, (ratio - 0.58) / 0.35),
          transform: `translate(-50%, ${Math.round((1 - ratio) * -28)}px) scale(${0.75 + ratio * 0.45})`,
        }}
      >
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 rounded-full bg-[#fde68a]/25 blur-xl" />
          <svg viewBox="0 0 24 24" className="h-full w-full" shapeRendering="crispEdges">
            <rect x="11" y="1" width="2" height="22" fill="#fde68a" />
            <rect x="1" y="11" width="22" height="2" fill="#fde68a" />
            <rect x="9" y="9" width="6" height="6" fill="#fff8dc" />
            <rect x="10" y="10" width="4" height="4" fill="#ffffff" />
          </svg>
        </div>
      </div>

      {/* Aurora Borealis curtain revealed past 2,400m */}
      <div
        className="absolute inset-x-0 top-[4%] h-[46%] overflow-hidden transition-opacity duration-[1600ms]"
        style={{ opacity: auroraOpacity * 0.72 }}
      >
        <div
          className="animate-aurora absolute -left-[10%] top-0 h-full w-[120%]"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 32% 40%, rgba(52, 211, 153, 0.38), transparent 72%), radial-gradient(ellipse 55% 40% at 72% 35%, rgba(56, 189, 248, 0.34), transparent 70%), radial-gradient(ellipse 40% 30% at 52% 28%, rgba(192, 132, 252, 0.24), transparent 68%)',
          }}
        />
      </div>

      {/* Layered Pixel Clouds (mid-altitude parallax) */}
      <div
        className="absolute inset-x-0 top-[24%] h-[36%] transition-opacity duration-[1400ms]"
        style={{ opacity: cloudOpacity }}
      >
        <svg
          viewBox="0 0 600 120"
          className="absolute left-[4%] top-[8%] w-56 opacity-45"
          shapeRendering="crispEdges"
        >
          <rect x="20" y="34" width="120" height="16" fill="#b7cfdb" />
          <rect x="38" y="20" width="76" height="16" fill="#d3e4ec" />
          <rect x="52" y="10" width="38" height="12" fill="#e6f0f5" />
        </svg>
        <svg
          viewBox="0 0 600 120"
          className="absolute right-[6%] top-[44%] w-64 opacity-40"
          shapeRendering="crispEdges"
        >
          <rect x="20" y="42" width="150" height="16" fill="#8fb0c2" />
          <rect x="44" y="26" width="98" height="18" fill="#b7cfdb" />
          <rect x="74" y="14" width="46" height="14" fill="#d8e7ee" />
        </svg>
      </div>

      {/* User's Pixel-Art Christmas Village Background Photo */}
      <div
        className="absolute inset-0 transition-transform duration-[1500ms] ease-out will-change-transform"
        style={{
          transform: `translateY(${phase === 'TITLE' ? 0 : villageTranslateY}%)`,
        }}
      >
        <img
          src={VILLAGE_BG_PATH}
          alt="Pixel-art snowy Christmas village under a starry night sky"
          referrerPolicy="no-referrer"
          className="pixel-img h-full w-full object-cover object-bottom"
        />
      </div>

      {/* Measured contrast scrim so white/cream typography always hits crisp WCAG AA contrast */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            phase === 'TITLE'
              ? 'linear-gradient(180deg, rgba(7,15,27,0.42) 0%, rgba(7,15,27,0.28) 46%, rgba(7,15,27,0.72) 100%)'
              : 'linear-gradient(180deg, rgba(6,13,24,0.58) 0%, rgba(6,13,24,0.44) 50%, rgba(6,13,24,0.78) 100%)',
        }}
      />

      {/* Ambient drifting pixel snowflakes */}
      <div className="absolute inset-0 overflow-hidden">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="absolute top-0 block bg-white"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animation: `snow-fall ${flake.duration}s linear ${flake.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Title Screen: Santa gracefully cruising across the starry village sky */}
      {phase === 'TITLE' && (
        <div className="absolute left-0 top-[15%] w-full overflow-hidden">
          <div className="animate-sleigh-glide">
            <div className="animate-sleigh-bob w-44 sm:w-56">
              <SantaSleighSprite trailColor="#f6c86e" />
            </div>
          </div>
        </div>
      )}

      {/* Active Game / Summary: Santa rises with total altitude like Krillion's diver! */}
      {phase !== 'TITLE' && (
        <div
          className="absolute left-[4%] z-[2] hidden transition-[transform] duration-[1250ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:block"
          style={{
            bottom: 0,
            transform: `translateY(-${Math.round(sleighBottomPercent)}vh)`,
          }}
        >
          <div key={boostKey} className={boostKey > 0 ? 'animate-sleigh-launch' : ''}>
            <div className="animate-sleigh-bob relative w-44 xl:w-52">
              <SantaSleighSprite boosting={boostKey > 0} trailColor={trailColor} />

              {/* Floating altitude gain badge right beside Santa */}
              {lastGain !== null && boostKey > 0 && phase === 'ROUND_RESULT' && (
                <div
                  key={`gain-${boostKey}`}
                  className="animate-float-altitude font-display absolute -top-9 left-1/2 whitespace-nowrap text-xl font-bold tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
                  style={{ color: trailColor }}
                >
                  {lastGain > 0 ? `+${lastGain.toLocaleString()}m` : '+0m'}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
