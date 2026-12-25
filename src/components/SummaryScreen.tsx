import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  getFlightRank,
  getLandmarkForAltitude,
  MAX_ALTITUDE,
  MAX_SCORE,
  RARITY_META,
} from '../data/christmasQuestions';
import type { RoundRecord, StoredGameStats } from '../types/game';
import { SantaSleighSprite } from './SantaSleighSprite';

interface SummaryScreenProps {
  rounds: RoundRecord[];
  totalScore: number;
  altitude: number;
  stats: StoredGameStats;
  isNewBest: boolean;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
  loadingFreshQuestions: boolean;
}

export function SummaryScreen({
  rounds,
  totalScore,
  altitude,
  stats,
  isNewBest,
  onPlayAgain,
  onReturnTitle,
  loadingFreshQuestions,
}: SummaryScreenProps) {
  const [copied, setCopied] = useState(false);

  const rank = getFlightRank(totalScore);
  const landmark = getLandmarkForAltitude(altitude);
  const trillionCount = rounds.filter((r) => r.result.rarity === 'ONE_IN_A_TRILLION').length;

  const emojiRow = rounds.map((r) => RARITY_META[r.result.rarity].emoji).join('');

  const handleCopyShare = async () => {
    const shareText = [
      `Krillion: Christmas Edition`,
      `${emojiRow}`,
      `${totalScore}/${MAX_SCORE} pts · ${altitude.toLocaleString()}m (${rank.title})`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const ta = document.createElement('textarea');
      ta.value = shareText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center px-4 py-8 sm:px-6">
      <div className="pixel-panel w-full max-w-3xl rounded-2xl border border-[#f6c86e]/30 bg-[#0b1726]/88 p-6 backdrop-blur-md sm:p-8">
        {/* Top celebratory header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-3 w-40">
            <SantaSleighSprite boosting trailColor={trillionCount > 0 ? '#f6c86e' : '#38bdf8'} />
          </div>

          <div className="text-xs text-slate-300">
            {landmark.name}
            {isNewBest && (
              <>
                <span className="mx-2 text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[#fde68a]">New Personal Best</span>
              </>
            )}
          </div>

          <h1 className="font-display mt-1 text-3xl font-bold text-[#fff8e7] sm:text-5xl">
            {rank.title}
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-300 sm:text-base">{rank.line}</p>

          {/* Hero totals strip */}
          <div className="mt-6 grid w-full max-w-xl grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-[#07111e]/70 py-4">
            <div className="px-2">
              <div className="font-mono-num text-2xl font-bold text-[#fde68a] sm:text-3xl">
                {totalScore}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-300">of {MAX_SCORE} pts</div>
            </div>
            <div className="px-2">
              <div className="font-mono-num text-2xl font-bold text-[#92f0fc] sm:text-3xl">
                {altitude.toLocaleString()}m
              </div>
              <div className="mt-0.5 text-[11px] text-slate-300">
                of {MAX_ALTITUDE.toLocaleString()}m
              </div>
            </div>
            <div className="px-2">
              <div className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
                {stats.bestScore}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-300">Best Score</div>
            </div>
          </div>

          {/* Emoji flight strip */}
          <div className="mt-5 text-2xl tracking-widest" aria-label={`Flight rarity sequence: ${rounds.map((r) => r.result.rarityLabel).join(', ')}`}>
            {emojiRow}
          </div>
        </div>

        {/* 7-question breakdown table */}
        <div className="mt-7 overflow-x-auto border-t border-white/10 pt-4">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-slate-400">
                <th className="py-2 pr-3 font-medium">#</th>
                <th className="py-2 pr-3 font-medium">Question &amp; Answer</th>
                <th className="py-2 pr-3 font-medium">Rarity</th>
                <th className="py-2 text-right font-medium">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rounds.map((round, idx) => {
                const meta = RARITY_META[round.result.rarity];
                return (
                  <tr key={round.question.id} className="align-top">
                    <td className="font-mono-num py-3 pr-3 text-slate-400">{idx + 1}</td>
                    <td className="py-3 pr-3">
                      <div className="text-slate-200">{round.question.prompt}</div>
                      <div className="mt-0.5 text-xs text-slate-400">
                        {round.result.timedOut ? (
                          <span>Timed out</span>
                        ) : (
                          <span>
                            Answer:{' '}
                            <strong className="font-medium text-white">
                              {round.answer || '—'}
                            </strong>
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 pr-3 whitespace-nowrap">
                      <span className="font-medium" style={{ color: meta.color }}>
                        {meta.label}
                      </span>
                    </td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <div className="font-mono-num font-bold" style={{ color: meta.color }}>
                        +{round.result.points}
                      </div>
                      <div className="font-mono-num text-[11px] text-slate-400">
                        +{round.result.altitudeGain}m
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onReturnTitle}
            className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-slate-300 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
          >
            Back to Title
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c86e]"
            >
              {copied ? <Check className="h-4 w-4 text-[#34d399]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy Result'}</span>
            </button>

            <button
              type="button"
              onClick={onPlayAgain}
              disabled={loadingFreshQuestions}
              className="pixel-button inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#d9443a] px-6 py-2.5 font-display text-lg font-bold tracking-wide text-white transition-all hover:bg-[#e55348] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c86e]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{loadingFreshQuestions ? 'Loading...' : 'Play Again'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
