import { useEffect, useRef } from 'react';
import { ArrowRight, ExternalLink, Loader2, RotateCcw, Send, Volume2, VolumeX } from 'lucide-react';
import {
  getLandmarkForAltitude,
  MAX_SCORE,
  QUESTION_SECONDS,
  RARITY_META,
  RARITY_ORDER,
  TOTAL_QUESTIONS,
} from '../data/christmasQuestions';
import type { GamePhase, QuestionItem, RoundRecord, ScoreResponse } from '../types/game';
import { AltitudeMeter } from './AltitudeMeter';
import { SantaSleighSprite } from './SantaSleighSprite';

interface GameScreenProps {
  phase: GamePhase;
  questionIndex: number;
  question: QuestionItem;
  totalScore: number;
  altitude: number;
  rounds: RoundRecord[];
  timeRemaining: number;
  answer: string;
  onAnswerChange: (value: string) => void;
  onSubmitAnswer: (timedOut?: boolean) => void;
  onRetryScore: () => void;
  onNextQuestion: () => void;
  scoreResult: ScoreResponse | null;
  errorMessage: string | null;
  muted: boolean;
  onToggleMute: () => void;
  onExitToTitle: () => void;
}

export function GameScreen({
  phase,
  questionIndex,
  question,
  totalScore,
  altitude,
  rounds,
  timeRemaining,
  answer,
  onAnswerChange,
  onSubmitAnswer,
  onRetryScore,
  onNextQuestion,
  scoreResult,
  errorMessage,
  muted,
  onToggleMute,
  onExitToTitle,
}: GameScreenProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (phase === 'PLAYING' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [phase, questionIndex]);

  useEffect(() => {
    if (phase !== 'ROUND_RESULT') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onNextQuestion();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, onNextQuestion]);

  const timerPct = Math.max(0, Math.min(100, (timeRemaining / QUESTION_SECONDS) * 100));
  const isUrgent = phase === 'PLAYING' && timeRemaining <= 5;
  const isWarning = phase === 'PLAYING' && timeRemaining > 5 && timeRemaining <= 10;

  const timerColor = isUrgent ? '#f87171' : isWarning ? '#fbbf24' : '#f6c86e';
  const landmark = getLandmarkForAltitude(altitude);
  const activeMeta = scoreResult ? RARITY_META[scoreResult.rarity] : null;
  const isLastQuestion = questionIndex === TOTAL_QUESTIONS - 1;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== 'PLAYING') return;
    if (!answer.trim()) return;
    onSubmitAnswer(false);
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col px-4 py-4 sm:px-6 sm:py-5">
      {/* Compact single-row HUD */}
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={onExitToTitle}
          className="font-display text-lg font-bold tracking-wide text-[#fff8e7] transition-colors hover:text-[#fde68a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c86e] whitespace-nowrap shrink-0"
        >
          Krillion
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-200 sm:gap-5 sm:text-sm">
          <span className="whitespace-nowrap">
            Q{' '}
            <strong className="font-mono-num text-white">
              {questionIndex + 1}/{TOTAL_QUESTIONS}
            </strong>
          </span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span className="whitespace-nowrap">
            Score{' '}
            <strong className="font-mono-num text-[#fde68a]">
              {totalScore}
              <span className="hidden text-slate-400 sm:inline">/{MAX_SCORE}</span>
            </strong>
          </span>
          <span aria-hidden="true" className="hidden text-white/25 sm:inline">
            ·
          </span>
          <span className="hidden whitespace-nowrap sm:inline">
            <strong className="font-mono-num text-[#92f0fc]">{altitude.toLocaleString()}m</strong>{' '}
            <span className="text-slate-300/80">{landmark.name}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0c1a2a]/70 text-slate-200 transition-colors hover:border-[#f6c86e]/50 hover:text-[#fde68a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c86e]"
          aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </header>

      {/* Main centered play area */}
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center py-6">
        <AltitudeMeter
          altitude={altitude}
          rounds={rounds}
          activeRoundIndex={questionIndex}
          variant="mobile"
        />

        {/* Progress step dots for the 7 questions */}
        <div
          className="mb-4 flex items-center gap-2"
          aria-label={`Question ${questionIndex + 1} of ${TOTAL_QUESTIONS}`}
        >
          {Array.from({ length: TOTAL_QUESTIONS }, (_, i) => (
            <span
              key={i}
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i < questionIndex
                  ? 'w-5 bg-[#f6c86e]'
                  : i === questionIndex
                    ? 'w-8 bg-white'
                    : 'w-4 bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* Active card */}
        <section className="pixel-panel w-full rounded-2xl border border-[#f6c86e]/25 bg-[#0b1726]/86 p-6 backdrop-blur-md sm:p-8">
          {/* Category metadata (clean unboxed text) */}
          <div className="mb-2 flex items-center justify-between gap-4 text-xs text-slate-300">
            <span>
              {question.category}
              <span className="mx-2 text-white/30" aria-hidden="true">
                ·
              </span>
              Round {questionIndex + 1} of {TOTAL_QUESTIONS}
            </span>

            {phase === 'PLAYING' && (
              <span
                className={`font-mono-num text-sm font-bold ${isUrgent ? 'animate-urgent text-red-300' : 'text-[#fde68a]'}`}
                aria-live="polite"
              >
                {Math.max(0, Math.ceil(timeRemaining))}s
              </span>
            )}
          </div>

          {/* 20-second draining timer bar */}
          <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full ${phase === 'PLAYING' ? 'transition-[width] duration-1000 ease-linear' : 'transition-[width] duration-300 ease-out'}`}
              style={{
                width: `${phase === 'PLAYING' ? timerPct : phase === 'SCORING' ? timerPct : 100}%`,
                backgroundColor: phase === 'ROUND_RESULT' && activeMeta ? activeMeta.barColor : timerColor,
              }}
            />
          </div>

          {/* Prompt */}
          <h2 className="text-balance text-[clamp(1.6rem,3.6vw,2.25rem)] leading-tight font-bold text-[#fff8e7]">
            {question.prompt}
          </h2>
          {question.hint && phase !== 'ROUND_RESULT' && (
            <p className="mt-2 text-sm text-slate-300/85">{question.hint}</p>
          )}

          {/* Answer Input Bar (during PLAYING) */}
          {phase === 'PLAYING' && (
            <form onSubmit={handleFormSubmit} className="mt-7">
              <label htmlFor="krillion-answer" className="sr-only">
                Type your most niche valid Christmas answer
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  ref={inputRef}
                  id="krillion-answer"
                  type="text"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={80}
                  value={answer}
                  onChange={(e) => onAnswerChange(e.target.value)}
                  placeholder={question.placeholder || 'Type your rarest valid answer...'}
                  className="min-h-[52px] flex-1 rounded-xl border border-white/20 bg-[#13253a]/90 px-4 text-base font-medium text-white placeholder-slate-400 transition-colors focus:border-[#f6c86e] focus:outline-none focus:ring-2 focus:ring-[#f6c86e]/30"
                />
                <button
                  type="submit"
                  disabled={!answer.trim()}
                  className="pixel-button inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#d9443a] px-6 font-display text-lg font-bold tracking-wide text-white transition-all hover:bg-[#e55348] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6c86e]"
                >
                  <span>Lock In</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Press Enter to lock in. Aim for an obscure answer you&apos;re sure is real.
              </p>
            </form>
          )}

          {/* Judging state */}
          {phase === 'SCORING' && !errorMessage && (
            <div className="mt-8 flex flex-col items-center justify-center py-6 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-[#f6c86e]" />
              <p className="mt-4 text-base font-semibold text-[#fff8e7]">
                Scoring &ldquo;{answer.trim() || 'your answer'}&rdquo;...
              </p>
              <p className="mt-1 text-sm text-slate-300/80">
                Checking validity and rating how niche your pick is.
              </p>
            </div>
          )}

          {/* Error state if scoring API fails */}
          {errorMessage && phase !== 'ROUND_RESULT' && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-400/40 bg-red-950/50 p-4 text-sm text-red-100"
            >
              <p className="font-semibold">Couldn&apos;t score that answer yet</p>
              <p className="mt-1 text-red-200/90">{errorMessage}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onRetryScore}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#d9443a] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#e55348]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          )}

          {/* Round Result Reveal (Krillion style!) */}
          {phase === 'ROUND_RESULT' && scoreResult && activeMeta && (
            <div className="animate-score-pop mt-6 space-y-5">
              {/* Mobile mini Santa sleigh visual */}
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#07111e]/75 px-4 py-3 lg:hidden">
                <div className="w-28">
                  <SantaSleighSprite boosting trailColor={activeMeta.color} />
                </div>
                <div className="text-right">
                  <div
                    className="font-mono-num text-sm font-bold"
                    style={{ color: activeMeta.color }}
                  >
                    +{scoreResult.altitudeGain.toLocaleString()}m
                  </div>
                  <div className="text-[11px] text-slate-300">Sleigh climb</div>
                </div>
              </div>

              {/* Player answer + Rarity + Points */}
              <div
                className={`rounded-xl border p-5 ${activeMeta.surfaceBg} ${activeMeta.borderColor}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-300">
                      {scoreResult.timedOut ? (
                        'Time ran out'
                      ) : (
                        <>
                          Your answer:{' '}
                          <span className="font-semibold text-white">&ldquo;{answer}&rdquo;</span>
                        </>
                      )}
                    </div>
                    <h3
                      className="font-display mt-1 text-3xl font-bold leading-none sm:text-4xl"
                      style={{ color: activeMeta.color }}
                    >
                      {activeMeta.label}
                    </h3>
                    <p className="mt-2 text-xs text-slate-200/85">{scoreResult.popularityNote}</p>
                  </div>

                  <div className="text-right">
                    <div
                      className="font-mono-num text-3xl font-bold leading-none sm:text-4xl"
                      style={{ color: activeMeta.color }}
                    >
                      +{scoreResult.points}
                    </div>
                    <div className="mt-1 font-mono-num text-xs text-slate-200/85">
                      +{scoreResult.altitudeGain.toLocaleString()}m altitude
                    </div>
                  </div>
                </div>

                {/* Visual 5-tier rarity meter */}
                <div className="mt-4 grid grid-cols-5 gap-1.5" aria-hidden="true">
                  {RARITY_ORDER.map((tierKey, idx) => {
                    const currentIdx = RARITY_ORDER.indexOf(scoreResult.rarity);
                    const lit = scoreResult.rarity !== 'MISS' && idx <= currentIdx;
                    const tierMeta = RARITY_META[tierKey];
                    return (
                      <div key={tierKey} className="space-y-1">
                        <div
                          className="h-2 rounded-full transition-all duration-500"
                          style={{
                            backgroundColor: lit ? tierMeta.barColor : 'rgba(255,255,255,0.12)',
                            boxShadow: lit && idx === currentIdx ? `0 0 12px ${tierMeta.color}` : 'none',
                          }}
                        />
                        <div className="font-mono-num text-center text-[10px] text-slate-300/75">
                          {tierMeta.points}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Judge explanation */}
              <p className="text-sm leading-relaxed text-[#e8f0f5] sm:text-base">
                {scoreResult.reason}
              </p>

              {/* Comparison examples */}
              {(scoreResult.commonExample || scoreResult.trillionExample) && (
                <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 text-sm sm:grid-cols-2">
                  {scoreResult.commonExample && (
                    <div>
                      <div className="text-xs text-slate-400">Very common pick (10 pts)</div>
                      <div className="mt-0.5 font-medium text-[#c2dfeb]">
                        {scoreResult.commonExample}
                      </div>
                    </div>
                  )}
                  {scoreResult.trillionExample && (
                    <div>
                      <div className="text-xs text-slate-400">One in a Trillion idea (100 pts)</div>
                      <div className="mt-0.5 font-medium text-[#fde68a]">
                        {scoreResult.trillionExample}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Grounded web citations */}
              {scoreResult.sources.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-300/80">
                  <span className="text-slate-400">Web check:</span>
                  {scoreResult.sources.slice(0, 3).map((src, i) => {
                    let host = 'Source';
                    try {
                      host = new URL(src.url).hostname.replace(/^www\./, '');
                    } catch {
                      host = src.title || `Source ${i + 1}`;
                    }
                    return (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-white/25 underline-offset-2 transition-colors hover:text-[#fde68a] hover:decoration-[#fde68a]"
                      >
                        <span className="max-w-[160px] truncate">{src.title || host}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    );
                  })}
                </div>
              )}

              {/* Continue action */}
              <div className="flex items-center justify-end pt-1">
                <button
                  type="button"
                  onClick={onNextQuestion}
                  className="pixel-button-gold inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#f6c86e] px-7 font-display text-lg font-bold text-[#141e2b] transition-all hover:bg-[#fcd783] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{isLastQuestion ? 'See Final Flight' : 'Next Question'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
