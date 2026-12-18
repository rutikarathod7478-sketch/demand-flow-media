import { VISEME_JAW_OPEN_FACTOR } from '../config/visemes.config';
import type { MorphTargetWeights, VisemeCue, VisemeId } from '../types/presenter.types';

const CHAR_TO_VISEME: Record<string, VisemeId> = {
  a: 'AA',
  e: 'E',
  i: 'I',
  o: 'O',
  u: 'U',
  b: 'MBP',
  m: 'MBP',
  p: 'MBP',
  f: 'FV',
  v: 'FV',
  l: 'L',
  w: 'WQ',
  q: 'WQ',
  t: 'TH',
  d: 'TH',
  n: 'L',
  s: 'E',
  z: 'E',
  c: 'E',
  j: 'I',
  k: 'AA',
  g: 'AA',
  r: 'WQ',
};

export function buildVisemeCuesFromText(text: string): VisemeCue[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const cues: VisemeCue[] = [];
  let cursorMs = 0;

  for (const word of words) {
    const clean = word.toLowerCase().replace(/[^a-z]/g, '');
    if (clean.length === 0) {
      cursorMs += 100;
      continue;
    }

    const stepMs = Math.max(
      55,
      Math.min(90, Math.round(270 / Math.max(1, clean.length))),
    );
    for (let idx = 0; idx < clean.length; idx += 1) {
      const pair = clean.slice(idx, idx + 2);
      let viseme: VisemeId;
      if (pair === 'th') {
        viseme = 'TH';
        idx += 1;
      } else {
        const ch = clean[idx] ?? 'a';
        viseme = CHAR_TO_VISEME[ch] ?? 'AA';
      }
      cues.push({ timeMs: cursorMs, viseme, weight: 0.78 });
      cursorMs += stepMs;
    }

    cues.push({ timeMs: cursorMs, viseme: 'Rest', weight: 0 });
    cursorMs += 75;
  }

  cues.push({ timeMs: cursorMs + 40, viseme: 'Rest', weight: 0 });
  return cues;
}

export function sampleVisemeAtTime(
  cues: readonly VisemeCue[],
  elapsedMs: number,
): { viseme: VisemeId; weight: number } {
  if (cues.length === 0 || elapsedMs < 0) {
    return { viseme: 'Rest', weight: 0 };
  }

  let active = cues[0];
  for (let i = 0; i < cues.length; i += 1) {
    const cue = cues[i];
    if (!cue) continue;
    if (cue.timeMs <= elapsedMs) {
      active = cue;
    } else {
      break;
    }
  }

  return active
    ? { viseme: active.viseme, weight: active.weight }
    : { viseme: 'Rest', weight: 0 };
}

export function computeLipSyncWeights(params: {
  isSpeaking: boolean;
  elapsedMs: number;
  cues: readonly VisemeCue[];
  audioAmplitude: number;
  blinkAmount: number;
  smileAmount?: number;
}): MorphTargetWeights {
  if (!params.isSpeaking) {
    return {
      jawOpen: 0,
      eyeBlinkLeft: params.blinkAmount,
      eyeBlinkRight: params.blinkAmount,
      mouthSmileLeft: params.smileAmount ?? 0.14,
      mouthSmileRight: params.smileAmount ?? 0.14,
      activeViseme: 'Rest',
      activeVisemeWeight: 0,
    };
  }

  const sampled = sampleVisemeAtTime(params.cues, params.elapsedMs);
  const cueJaw = VISEME_JAW_OPEN_FACTOR[sampled.viseme] * sampled.weight;
  const audioJaw = Math.min(0.85, Math.max(0, params.audioAmplitude * 0.9));
  const jawOpen =
    params.cues.length > 0 ? Math.max(cueJaw * 0.8 + audioJaw * 0.2, 0) : audioJaw;

  return {
    jawOpen: Math.min(1, jawOpen),
    eyeBlinkLeft: params.blinkAmount,
    eyeBlinkRight: params.blinkAmount,
    mouthSmileLeft: params.smileAmount ?? 0.2,
    mouthSmileRight: params.smileAmount ?? 0.2,
    activeViseme: sampled.viseme,
    activeVisemeWeight: sampled.weight,
  };
}
