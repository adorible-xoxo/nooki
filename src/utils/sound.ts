import { ReactionBubble } from '../types/nooki';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delaySec = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, durationSec * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Ignore audio context errors
  }
}

export function playClick() {
  playTone(540, 680, 0.055, 'triangle', 0.07);
}

export function playLockIn() {
  playTone(523.25, 587.33, 0.08, 'triangle', 0.085, 0);
  playTone(783.99, 783.99, 0.12, 'sine', 0.09, 0.055);
}

export function playTick() {
  playTone(660, 720, 0.045, 'sine', 0.04);
}

export function playJoin() {
  playTone(440, 440, 0.08, 'triangle', 0.07, 0);
  playTone(554.37, 554.37, 0.08, 'triangle', 0.07, 0.06);
  playTone(659.25, 659.25, 0.14, 'sine', 0.08, 0.12);
}

export function playReveal() {
  playTone(523.25, 523.25, 0.09, 'triangle', 0.075, 0);
  playTone(659.25, 659.25, 0.09, 'triangle', 0.075, 0.065);
  playTone(783.99, 783.99, 0.1, 'triangle', 0.08, 0.13);
  playTone(1046.5, 1046.5, 0.18, 'sine', 0.085, 0.195);
}

export function playPartyPopper() {
  // Crisp popper "pop!" followed by bubbly confetti shimmer
  playTone(190, 620, 0.09, 'triangle', 0.11, 0);
  playTone(880, 1320, 0.08, 'sine', 0.06, 0.045);
  playTone(1046.5, 1567.98, 0.1, 'sine', 0.055, 0.095);
}

export function playVictory() {
  playPartyPopper();
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, n, idx === notes.length - 1 ? 0.28 : 0.1, 'triangle', 0.085, 0.06 + idx * 0.08);
  });
}

export function playError() {
  playTone(250, 175, 0.14, 'triangle', 0.08);
}

export function playReaction(type: ReactionBubble['type']) {
  switch (type) {
    case 'heart':
      playTone(587.33, 659.25, 0.1, 'sine', 0.07, 0);
      playTone(880, 880, 0.14, 'sine', 0.07, 0.07);
      break;
    case 'sparkles':
      playTone(783.99, 1046.5, 0.08, 'triangle', 0.07, 0);
      playTone(1174.66, 1318.5, 0.12, 'sine', 0.065, 0.06);
      break;
    case 'laugh':
      playTone(493.88, 622.25, 0.07, 'triangle', 0.07, 0);
      playTone(587.33, 739.99, 0.07, 'triangle', 0.07, 0.075);
      playTone(659.25, 830.61, 0.09, 'triangle', 0.07, 0.15);
      break;
    case 'shock':
      playTone(392, 784, 0.16, 'sine', 0.075, 0);
      break;
  }
}
