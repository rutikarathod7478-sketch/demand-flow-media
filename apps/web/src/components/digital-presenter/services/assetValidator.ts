import type { AnimationClip, Mesh, Object3D } from 'three';
import {
  REQUIRED_ANIMATION_CLIPS,
  REQUIRED_EXPRESSION_TARGETS,
  REQUIRED_VISEME_TARGETS,
  VISEME_TO_MORPH_NAME,
} from '../config/visemes.config';
import type {
  AssetValidationResult,
  PresenterAnimationState,
} from '../types/presenter.types';

export function validatePresenterAsset(
  scene: Object3D | null,
  animations: readonly AnimationClip[] = [],
  isPlaceholder = false,
): AssetValidationResult {
  if (!scene) {
    return {
      valid: false,
      isPlaceholder,
      missingClips: [...REQUIRED_ANIMATION_CLIPS],
      missingMorphTargets: [
        ...REQUIRED_EXPRESSION_TARGETS,
        ...REQUIRED_VISEME_TARGETS.map((v) => VISEME_TO_MORPH_NAME[v]),
      ],
      detectedMorphTargets: [],
      detectedClips: [],
      warnings: ['No 3D scene root was provided to asset validator.'],
    };
  }

  const morphSet = new Set<string>();
  scene.traverse((node) => {
    const mesh = node as Mesh;
    if (mesh.isMesh && mesh.morphTargetDictionary) {
      for (const name of Object.keys(mesh.morphTargetDictionary)) {
        morphSet.add(name);
      }
    }
  });

  const clipNames = animations.map((clip) => clip.name);
  const clipSet = new Set(clipNames.map((n) => n.toLowerCase()));

  const missingClips: PresenterAnimationState[] = REQUIRED_ANIMATION_CLIPS.filter(
    (required) => !clipSet.has(required.toLowerCase()),
  );

  const expectedMorphs = [
    ...REQUIRED_EXPRESSION_TARGETS,
    ...REQUIRED_VISEME_TARGETS.map((v) => VISEME_TO_MORPH_NAME[v]),
  ];
  const missingMorphTargets = expectedMorphs.filter((target) => !morphSet.has(target));

  const warnings: string[] = [];
  if (isPlaceholder) {
    warnings.push(
      'Using procedural 3D placeholder rig until public/models/presenter.glb is provided.',
    );
  } else {
    if (missingClips.length > 0) {
      warnings.push(`GLB missing animation clips: ${missingClips.join(', ')}`);
    }
    if (missingMorphTargets.length > 0) {
      warnings.push(`GLB missing morph targets: ${missingMorphTargets.join(', ')}`);
    }
  }

  return {
    valid: missingClips.length === 0 && missingMorphTargets.length === 0,
    isPlaceholder,
    missingClips,
    missingMorphTargets,
    detectedMorphTargets: [...morphSet],
    detectedClips: clipNames,
    warnings,
  };
}
