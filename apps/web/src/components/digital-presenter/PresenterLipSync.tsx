import type { Mesh, Object3D } from 'three';
import { VISEME_TO_MORPH_NAME } from './config/visemes.config';
import { computeLipSyncWeights } from './services/lipSyncEngine';
import type { MorphTargetWeights, VisemeCue } from './types/presenter.types';

export function computeFrameFacialWeights(params: {
  isSpeaking: boolean;
  elapsedMs: number;
  cues: readonly VisemeCue[];
  audioAmplitude: number;
  clockSeconds: number;
  reducedMotion: boolean;
}): MorphTargetWeights {
  // Periodic natural blink every ~4.2 seconds (disabled under reduced motion)
  let blink = 0;
  if (!params.reducedMotion) {
    const cycle = params.clockSeconds % 4.2;
    if (cycle > 4.02) {
      blink = Math.sin(((cycle - 4.02) / 0.18) * Math.PI);
    }
  }

  return computeLipSyncWeights({
    isSpeaking: params.isSpeaking,
    elapsedMs: params.elapsedMs,
    cues: params.cues,
    audioAmplitude: params.audioAmplitude,
    blinkAmount: Math.max(0, Math.min(1, blink)),
  });
}

export function applyMorphWeightsToScene(
  root: Object3D,
  weights: MorphTargetWeights,
  lerpFactor = 0.35,
): void {
  const activeVisemeMorph = VISEME_TO_MORPH_NAME[weights.activeViseme];

  root.traverse((node) => {
    const mesh = node as Mesh;
    if (!mesh.isMesh || !mesh.morphTargetDictionary || !mesh.morphTargetInfluences) {
      return;
    }

    const dict = mesh.morphTargetDictionary;
    const influences = mesh.morphTargetInfluences;

    const setMorph = (name: string, target: number) => {
      const idx = dict[name];
      if (idx !== undefined && influences[idx] !== undefined) {
        influences[idx] = influences[idx] + (target - influences[idx]) * lerpFactor;
      }
    };

    setMorph('jawOpen', weights.jawOpen);
    setMorph('eyeBlinkLeft', weights.eyeBlinkLeft);
    setMorph('eyeBlinkRight', weights.eyeBlinkRight);
    setMorph('mouthSmileLeft', weights.mouthSmileLeft);
    setMorph('mouthSmileRight', weights.mouthSmileRight);

    for (const morphName of Object.values(VISEME_TO_MORPH_NAME)) {
      setMorph(
        morphName,
        morphName === activeVisemeMorph ? weights.activeVisemeWeight : 0,
      );
    }
  });
}
