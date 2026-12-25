interface SantaSleighSpriteProps {
  className?: string;
  boosting?: boolean;
  trailColor?: string;
}

export function SantaSleighSprite({
  className = '',
  boosting = false,
  trailColor = '#f6c86e',
}: SantaSleighSpriteProps) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Golden stardust trail behind the runners */}
      <div
        className={`pointer-events-none absolute right-[86%] top-[62%] -translate-y-1/2 flex items-center gap-1.5 transition-all duration-300 ${
          boosting ? 'opacity-100 scale-x-125' : 'opacity-75 scale-x-100'
        }`}
        aria-hidden="true"
      >
        <span
          className="block h-1.5 w-8 rounded-none blur-[1px]"
          style={{
            background: `linear-gradient(to left, ${trailColor}, transparent)`,
          }}
        />
        <span
          className="block h-2 w-2 -translate-y-2 opacity-90"
          style={{ backgroundColor: trailColor }}
        />
        <span
          className="block h-1.5 w-1.5 translate-y-2 opacity-70"
          style={{ backgroundColor: '#fde68a' }}
        />
        <span
          className="block h-1 w-1 -translate-y-1 opacity-55"
          style={{ backgroundColor: '#ffffff' }}
        />
      </div>

      {/* Crisp Pixel-Art Santa & Two Reindeer */}
      <svg
        viewBox="0 0 112 36"
        className="h-full w-full overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)]"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Santa riding his sleigh pulled by reindeer"
      >
        {/* Gift sack */}
        <rect x="6" y="14" width="12" height="11" fill="#8b5a2b" />
        <rect x="8" y="12" width="8" height="2" fill="#a8703b" />
        <rect x="7" y="11" width="4" height="4" fill="#34d399" />
        <rect x="8" y="11" width="2" height="4" fill="#f6c86e" />
        <rect x="13" y="10" width="4" height="4" fill="#38bdf8" />
        <rect x="14" y="10" width="2" height="4" fill="#ffffff" />

        {/* Santa body & coat */}
        <rect x="19" y="13" width="10" height="10" fill="#d9443a" />
        <rect x="20" y="16" width="9" height="2" fill="#1e293b" />
        <rect x="25" y="16" width="2" height="2" fill="#f6c86e" />
        <rect x="19" y="21" width="10" height="2" fill="#f1f5f7" />
        {/* Santa arm holding reins */}
        <rect x="28" y="15" width="4" height="3" fill="#d9443a" />
        <rect x="31" y="15" width="2" height="2" fill="#f1f5f7" />

        {/* Santa head, beard & hat */}
        <rect x="21" y="7" width="6" height="6" fill="#f5cba7" />
        <rect x="25" y="9" width="1" height="1" fill="#1e293b" />
        <rect x="21" y="11" width="7" height="4" fill="#f8fafc" />
        <rect x="22" y="14" width="5" height="2" fill="#f8fafc" />
        <rect x="20" y="5" width="7" height="2" fill="#f8fafc" />
        <rect x="20" y="3" width="5" height="2" fill="#d9443a" />
        <rect x="17" y="4" width="3" height="2" fill="#d9443a" />
        <rect x="15" y="5" width="2" height="2" fill="#f8fafc" />

        {/* Sleigh body */}
        <rect x="4" y="20" width="4" height="6" fill="#b93228" />
        <rect x="6" y="22" width="29" height="6" fill="#d9443a" />
        <rect x="33" y="18" width="4" height="8" fill="#d9443a" />
        <rect x="35" y="16" width="3" height="4" fill="#f6c86e" />
        {/* Gold trim on sleigh */}
        <rect x="6" y="22" width="29" height="2" fill="#f6c86e" />
        <rect x="5" y="27" width="30" height="2" fill="#9a251d" />

        {/* Golden sleigh runners */}
        <rect x="6" y="29" width="2" height="3" fill="#d49e38" />
        <rect x="27" y="29" width="2" height="3" fill="#d49e38" />
        <rect x="3" y="31" width="36" height="2" fill="#f6c86e" />
        <rect x="38" y="29" width="2" height="3" fill="#f6c86e" />
        <rect x="37" y="27" width="2" height="2" fill="#f6c86e" />

        {/* Reins */}
        <line
          x1="32"
          y1="16"
          x2="92"
          y2="17"
          stroke="#f6c86e"
          strokeWidth="1.2"
          strokeDasharray="2 1"
          opacity="0.9"
        />
        <line
          x1="35"
          y1="21"
          x2="88"
          y2="20"
          stroke="#d49e38"
          strokeWidth="1"
          opacity="0.7"
        />

        {/* Back Reindeer */}
        <g transform="translate(52, 6)">
          {/* Antlers */}
          <rect x="13" y="0" width="2" height="4" fill="#e5d5c0" />
          <rect x="16" y="1" width="2" height="3" fill="#e5d5c0" />
          <rect x="11" y="1" width="2" height="2" fill="#e5d5c0" />
          {/* Head */}
          <rect x="13" y="4" width="7" height="4" fill="#8d5b34" />
          <rect x="19" y="5" width="2" height="2" fill="#5c3a21" />
          {/* Neck */}
          <rect x="11" y="7" width="5" height="6" fill="#8d5b34" />
          {/* Harness bell */}
          <rect x="12" y="11" width="3" height="2" fill="#d9443a" />
          <rect x="15" y="12" width="1" height="1" fill="#f6c86e" />
          {/* Body */}
          <rect x="2" y="12" width="12" height="6" fill="#8d5b34" />
          <rect x="4" y="16" width="8" height="2" fill="#a87043" />
          {/* Tail */}
          <rect x="0" y="11" width="2" height="3" fill="#f8fafc" />
          {/* Galloping legs */}
          <rect x="1" y="18" width="3" height="2" fill="#6b4426" />
          <rect x="0" y="20" width="2" height="3" fill="#4a2e19" />
          <rect x="12" y="17" width="4" height="2" fill="#6b4426" />
          <rect x="15" y="19" width="2" height="3" fill="#4a2e19" />
        </g>

        {/* Lead Reindeer (Rudolph!) */}
        <g transform="translate(82, 4)">
          {/* Antlers */}
          <rect x="13" y="0" width="2" height="4" fill="#f0e3d0" />
          <rect x="16" y="1" width="2" height="3" fill="#f0e3d0" />
          <rect x="11" y="1" width="2" height="2" fill="#f0e3d0" />
          {/* Head */}
          <rect x="13" y="4" width="7" height="4" fill="#9e663b" />
          {/* Eye */}
          <rect x="16" y="5" width="1" height="1" fill="#1e293b" />
          {/* Glowing Rudolph Nose */}
          <rect x="20" y="4" width="4" height="4" fill="#ef4444" opacity="0.35" />
          <rect x="20" y="5" width="3" height="2" fill="#ff3b30" />
          <rect x="21" y="5" width="1" height="1" fill="#ffcccc" />
          {/* Neck */}
          <rect x="11" y="7" width="5" height="6" fill="#9e663b" />
          {/* Red harness & gold bell */}
          <rect x="12" y="11" width="3" height="2" fill="#d9443a" />
          <rect x="15" y="12" width="1" height="1" fill="#f6c86e" />
          {/* Body */}
          <rect x="2" y="12" width="12" height="6" fill="#9e663b" />
          <rect x="4" y="16" width="8" height="2" fill="#ba7d4c" />
          {/* Tail */}
          <rect x="0" y="11" width="2" height="3" fill="#f8fafc" />
          {/* Galloping legs */}
          <rect x="1" y="18" width="3" height="2" fill="#734728" />
          <rect x="0" y="20" width="2" height="3" fill="#4a2e19" />
          <rect x="12" y="17" width="4" height="2" fill="#734728" />
          <rect x="15" y="19" width="2" height="3" fill="#4a2e19" />
        </g>
      </svg>
    </div>
  );
}
