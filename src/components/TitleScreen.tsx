import { Volume2, VolumeX } from 'lucide-react';
import { MAX_ALTITUDE, RARITY_META, RARITY_ORDER } from '../data/christmasQuestions';
import type { StoredGameStats } from '../types/game';

interface TitleScreenProps {
  stats: StoredGameStats;
  muted: boolean;
  onToggleMute: () => void;
  onStart: () => void;
}

export function TitleScreen({ stats, muted, onToggleMute, onStart }: TitleScreenProps) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-between px-5 py-6 sm:px-8">
      {/* Minimal top row */}
      <div className="flex w-full max-w-5xl items-center justify-between">
        <span className="font-display text-lg tracking-wide text-[#fde68a]">
          Christmas Edition
        </span>
        <button
          type="button"
          onClick={onToggleMute}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#0c1a2a]/65 text-slate-200 backdrop-blur-sm transition-colors hover:border-[#f6c86e]/50 hover:text-[#fde68a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c86e]"
          aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
          title={muted ? 'Unmute sounds' : 'Mute sounds'}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Center hero lockup */}
      <main className="my-auto flex w-full max-w-2xl flex-col items-center text-center">
        <h1 className="font-display text-[clamp(3.25rem,8vw,5.75rem)] leading-[0.95] font-bold tracking-tight text-[#fff8e7] drop-shadow-[0_6px_22px_rgba(0,0,0,0.75)]">
          Krillion
        </h1>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#e8f0f5] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-lg">
          Seven Christmas prompts. Twenty seconds each. Give the most niche valid answer to launch
          Santa&apos;s sleigh up to 7,000 meters.
        </p>

        {/* Clean unboxed rarity ladder */}
        <div className="mt-8 w-full max-w-xl rounded-xl border border-[#f6c86e]/20 bg-[#0b1726]/72 px-5 py-4 backdrop-blur-md">
          <div className="grid grid-cols-5 gap-2 text-center">
            {RARITY_ORDER.map((key) => {
              const meta = RARITY_META[key];
              return (
                <div key={key} className="flex flex-col items-center gap-1.5">
                  <span
                    className="block h-1.5 w-full rounded-full"
                    style={{ backgroundColor: meta.barColor }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-num text-sm font-bold sm:text-base"
                    style={{ color: meta.color }}
                  >
                    {meta.points}
                  </span>
                  <span className="text-[10px] leading-tight text-slate-300 sm:text-xs">
                    {meta.label === 'One in a Trillion' ? '1 in a Trillion' : meta.label}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-300/85">
            Every answer is scored instantly for validity and rarity. Obvious picks barely clear
            the rooftops; deep cuts soar straight toward the North Star.
          </p>
        </div>

        {/* Single dominant CTA */}
        <button
          type="button"
          onClick={onStart}
          className="pixel-button mt-8 inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#d9443a] px-10 py-3.5 font-display text-2xl font-bold tracking-wide text-white transition-all hover:bg-[#e55348] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6c86e]"
        >
          Start Game
        </button>

        {/* Personal best line (unboxed metadata) */}
        {stats.gamesPlayed > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-200/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            <span>
              Best score:{' '}
              <strong className="font-mono-num text-[#fde68a]">{stats.bestScore} / 700</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Highest flight:{' '}
              <strong className="font-mono-num text-[#fde68a]">
                {stats.bestAltitude.toLocaleString()}m / {MAX_ALTITUDE.toLocaleString()}m
              </strong>
            </span>
            {stats.trillionCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="font-mono-num text-[#fde68a]">{stats.trillionCount}</strong>{' '}
                  Trillion{stats.trillionCount === 1 ? '' : 's'}
                </span>
              </>
            )}
          </div>
        )}
      </main>

      {/* Quiet bottom row */}
      <footer className="flex w-full max-w-5xl items-center justify-center gap-2 text-xs text-slate-300/75">
        <span>7 Questions</span>
        <span aria-hidden="true">·</span>
        <span>20s Timer</span>
        <span aria-hidden="true">·</span>
        <span>Instant Rarity Scoring</span>
      </footer>
    </div>
  );
}
