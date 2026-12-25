import type { RarityKey } from '../types/game';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'triangle',
  gainPeak = 0.08
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + startOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.02);
}

export function playTick(muted: boolean, urgent = false) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, urgent ? 987.77 : 740, 0, 0.06, 'sine', urgent ? 0.055 : 0.03);
}

export function playLaunchSound(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 392, 0, 0.14, 'triangle', 0.06);
  playTone(ctx, 523.25, 0.07, 0.16, 'triangle', 0.06);
  playTone(ctx, 659.25, 0.14, 0.22, 'sine', 0.06);
}

export function playRaritySound(rarity: RarityKey, muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  switch (rarity) {
    case 'MISS':
      playTone(ctx, 220, 0, 0.18, 'sawtooth', 0.045);
      playTone(ctx, 174.61, 0.14, 0.28, 'sawtooth', 0.045);
      break;
    case 'VERY_COMMON':
      playTone(ctx, 392, 0, 0.18, 'triangle', 0.07);
      playTone(ctx, 440, 0.1, 0.22, 'triangle', 0.06);
      break;
    case 'SLIGHTLY_COMMON':
      playTone(ctx, 440, 0, 0.14, 'triangle', 0.07);
      playTone(ctx, 554.37, 0.09, 0.18, 'triangle', 0.07);
      playTone(ctx, 659.25, 0.18, 0.24, 'sine', 0.065);
      break;
    case 'RARE':
      playTone(ctx, 523.25, 0, 0.16, 'triangle', 0.075);
      playTone(ctx, 659.25, 0.08, 0.18, 'triangle', 0.075);
      playTone(ctx, 783.99, 0.16, 0.24, 'sine', 0.075);
      playTone(ctx, 1046.5, 0.24, 0.38, 'sine', 0.065);
      break;
    case 'EPIC':
      [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((freq, i) => {
        playTone(ctx, freq, i * 0.07, 0.34, 'sine', 0.07);
      });
      break;
    case 'ONE_IN_A_TRILLION':
      // Sparkling festive celesta arpeggio
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093].forEach((freq, i) => {
        playTone(ctx, freq, i * 0.065, 0.48, i % 2 === 0 ? 'sine' : 'triangle', 0.075);
      });
      break;
  }
}

export function playSummaryFanfare(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const notes = [
    { f: 523.25, t: 0, d: 0.18 },
    { f: 659.25, t: 0.12, d: 0.18 },
    { f: 783.99, t: 0.24, d: 0.22 },
    { f: 1046.5, t: 0.38, d: 0.55 },
  ];
  for (const n of notes) {
    playTone(ctx, n.f, n.t, n.d, 'triangle', 0.065);
  }
}
