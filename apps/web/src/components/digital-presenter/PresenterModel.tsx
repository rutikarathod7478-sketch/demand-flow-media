'use client';

import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import {
  AnimationMixer,
  Color,
  type Group,
  type Mesh,
  type MeshStandardMaterial,
} from 'three';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { MODULAR_OUTFIT_MATERIAL_NAMES } from './config/visemes.config';
import {
  computeProceduralPoseTargets,
  PresenterAnimationController,
} from './PresenterAnimations';
import type { PresenterAudioHandle } from './PresenterAudio';
import { applyMorphWeightsToScene, computeFrameFacialWeights } from './PresenterLipSync';
import { validatePresenterAsset } from './services/assetValidator';
import type {
  AssetValidationResult,
  ModularOutfitColors,
  PresenterAnimationState,
  VisemeCue,
} from './types/presenter.types';

export interface PresenterModelProps {
  modelUrl?: string;
  outfitColors?: ModularOutfitColors;
  animationState: PresenterAnimationState;
  isSpeaking: boolean;
  visemeCues: readonly VisemeCue[];
  reducedMotion: boolean;
  audioRef: MutableRefObject<PresenterAudioHandle | null>;
  onAssetValidated?: (result: AssetValidationResult) => void;
}

const DEFAULT_OUTFIT_COLORS: Required<ModularOutfitColors> = {
  blazer: '#1f2937',
  trousers: '#111827',
  blouse: '#f8fafc',
  accent: '#cbd5e1',
};

function ProceduralPlaceholderRig({
  outfitColors,
  animationState,
  isSpeaking,
  visemeCues,
  reducedMotion,
  audioRef,
  onAssetValidated,
}: Omit<PresenterModelProps, 'modelUrl'>) {
  const blazerColor = outfitColors?.blazer ?? DEFAULT_OUTFIT_COLORS.blazer;
  const trousersColor = outfitColors?.trousers ?? DEFAULT_OUTFIT_COLORS.trousers;
  const blouseColor = outfitColors?.blouse ?? DEFAULT_OUTFIT_COLORS.blouse;
  const rootRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const jawRef = useRef<Group>(null);
  const leftEyelidRef = useRef<Group>(null);
  const rightEyelidRef = useRef<Group>(null);
  const leftArmRef = useRef<Group>(null);
  const rightArmRef = useRef<Group>(null);
  const rightForearmRef = useRef<Group>(null);

  useEffect(() => {
    onAssetValidated?.(validatePresenterAsset(rootRef.current, [], true));
  }, [onAssetValidated]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    const pose = computeProceduralPoseTargets(animationState, elapsed, reducedMotion);
    const facial = computeFrameFacialWeights({
      isSpeaking,
      elapsedMs: audioRef.current?.getElapsedMs() ?? 0,
      cues: visemeCues,
      audioAmplitude: audioRef.current?.getAmplitude() ?? 0,
      clockSeconds: elapsed,
      reducedMotion,
    });

    if (rootRef.current) {
      rootRef.current.position.y = -0.92 + pose.torsoBob;
    }
    if (headRef.current) {
      headRef.current.rotation.y += (pose.headYaw - headRef.current.rotation.y) * 0.14;
      headRef.current.rotation.x += (pose.headPitch - headRef.current.rotation.x) * 0.14;
    }
    if (jawRef.current) {
      const targetJawY = -0.095 - facial.jawOpen * 0.045;
      jawRef.current.position.y += (targetJawY - jawRef.current.position.y) * 0.45;
    }
    if (leftEyelidRef.current && rightEyelidRef.current) {
      const blinkScale = Math.max(0.08, facial.eyeBlinkLeft);
      leftEyelidRef.current.scale.y = blinkScale;
      rightEyelidRef.current.scale.y = blinkScale;
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z +=
        (pose.leftArmAngle - leftArmRef.current.rotation.z) * 0.12;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z +=
        (pose.rightArmAngle - rightArmRef.current.rotation.z) * 0.12;
    }
    if (rightForearmRef.current) {
      rightForearmRef.current.rotation.x +=
        (-pose.rightForearmLift - rightForearmRef.current.rotation.x) * 0.14;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.92, 0]} name="PresenterPlaceholderRig">
      {/* Corporate blazer torso */}
      <mesh position={[0, 1.02, 0]} castShadow>
        <capsuleGeometry args={[0.23, 0.48, 8, 16]} />
        <meshStandardMaterial color={blazerColor} roughness={0.55} metalness={0.08} />
      </mesh>
      {/* Inner blouse collar */}
      <mesh position={[0, 1.24, 0.13]}>
        <boxGeometry args={[0.16, 0.22, 0.1]} />
        <meshStandardMaterial color={blouseColor} roughness={0.6} />
      </mesh>
      {/* Lower skirt / slacks silhouette */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.21, 0.24, 0.68, 16]} />
        <meshStandardMaterial color={trousersColor} roughness={0.65} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.42, 0]}>
        <cylinderGeometry args={[0.065, 0.075, 0.16, 14]} />
        <meshStandardMaterial color="#f3c6a5" roughness={0.5} />
      </mesh>

      {/* Articulated Head */}
      <group ref={headRef} position={[0, 1.63, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.17, 24, 24]} />
          <meshStandardMaterial color="#f3c6a5" roughness={0.48} />
        </mesh>
        {/* Stylized hair cap */}
        <mesh position={[0, 0.04, -0.025]} scale={[1.06, 1.04, 1.06]}>
          <sphereGeometry args={[0.175, 20, 20]} />
          <meshStandardMaterial color="#2c1e16" roughness={0.45} />
        </mesh>
        {/* Eyes & eyelids */}
        <mesh position={[-0.06, 0.025, 0.148]}>
          <sphereGeometry args={[0.02, 12, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.2} />
        </mesh>
        <mesh position={[0.06, 0.025, 0.148]}>
          <sphereGeometry args={[0.02, 12, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.2} />
        </mesh>
        <group ref={leftEyelidRef} position={[-0.06, 0.045, 0.155]}>
          <mesh>
            <boxGeometry args={[0.044, 0.032, 0.015]} />
            <meshStandardMaterial color="#e8b694" roughness={0.5} />
          </mesh>
        </group>
        <group ref={rightEyelidRef} position={[0.06, 0.045, 0.155]}>
          <mesh>
            <boxGeometry args={[0.044, 0.032, 0.015]} />
            <meshStandardMaterial color="#e8b694" roughness={0.5} />
          </mesh>
        </group>

        {/* Articulated Jaw / Mouth region */}
        <group ref={jawRef} position={[0, -0.095, 0.145]}>
          <mesh>
            <boxGeometry args={[0.065, 0.022, 0.02]} />
            <meshStandardMaterial color="#b45353" roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.29, 1.28, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.055, 0.34, 6, 12]} />
          <meshStandardMaterial color={blazerColor} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial color="#f3c6a5" roughness={0.5} />
        </mesh>
      </group>

      {/* Right Arm + Forearm for Gestures */}
      <group ref={rightArmRef} position={[0.29, 1.28, 0]}>
        <mesh position={[0, -0.14, 0]} castShadow>
          <capsuleGeometry args={[0.055, 0.2, 6, 12]} />
          <meshStandardMaterial color={blazerColor} roughness={0.55} />
        </mesh>
        <group ref={rightForearmRef} position={[0, -0.26, 0]}>
          <mesh position={[0, -0.12, 0]}>
            <capsuleGeometry args={[0.048, 0.18, 6, 12]} />
            <meshStandardMaterial color={blazerColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.25, 0]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#f3c6a5" roughness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function applyModularOutfitColors(
  scene: Group,
  outfitColors?: ModularOutfitColors,
): void {
  if (!outfitColors) return;
  scene.traverse((node) => {
    const mesh = node as Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of materials) {
      const std = mat as MeshStandardMaterial;
      if (!std.color) continue;
      if (std.name === MODULAR_OUTFIT_MATERIAL_NAMES.blazer && outfitColors.blazer) {
        std.color = new Color(outfitColors.blazer);
      } else if (
        std.name === MODULAR_OUTFIT_MATERIAL_NAMES.trousers &&
        outfitColors.trousers
      ) {
        std.color = new Color(outfitColors.trousers);
      } else if (
        std.name === MODULAR_OUTFIT_MATERIAL_NAMES.blouse &&
        outfitColors.blouse
      ) {
        std.color = new Color(outfitColors.blouse);
      } else if (
        std.name === MODULAR_OUTFIT_MATERIAL_NAMES.accent &&
        outfitColors.accent
      ) {
        std.color = new Color(outfitColors.accent);
      }
    }
  });
}

function ValidatedGltfPresenter({
  modelUrl,
  outfitColors,
  animationState,
  isSpeaking,
  visemeCues,
  reducedMotion,
  audioRef,
  onAssetValidated,
}: Required<Pick<PresenterModelProps, 'modelUrl'>> &
  Omit<PresenterModelProps, 'modelUrl'>) {
  const gltf = useGLTF(modelUrl);
  const controller = useMemo(() => new PresenterAnimationController(), []);

  useEffect(() => {
    const validation = validatePresenterAsset(gltf.scene, gltf.animations, false);
    onAssetValidated?.(validation);

    applyModularOutfitColors(gltf.scene, outfitColors);

    const mixer = new AnimationMixer(gltf.scene);
    controller.attach(mixer, gltf.animations, gltf.scene);

    return () => {
      controller.dispose();
    };
  }, [gltf, controller, outfitColors, onAssetValidated]);

  useEffect(() => {
    controller.transitionTo(reducedMotion ? 'idle_standing' : animationState);
  }, [animationState, reducedMotion, controller]);

  useFrame((state, delta) => {
    controller.update(reducedMotion ? 0 : delta);
    const facial = computeFrameFacialWeights({
      isSpeaking,
      elapsedMs: audioRef.current?.getElapsedMs() ?? 0,
      cues: visemeCues,
      audioAmplitude: audioRef.current?.getAmplitude() ?? 0,
      clockSeconds: state.clock.getElapsedTime(),
      reducedMotion,
    });
    applyMorphWeightsToScene(gltf.scene, facial);
  });

  return <primitive object={gltf.scene} position={[0, -0.95, 0]} />;
}

export function PresenterModel({ modelUrl, ...rest }: PresenterModelProps) {
  if (!modelUrl) {
    return <ProceduralPlaceholderRig {...rest} />;
  }

  return (
    <ErrorBoundary fallbackTitle="Failed to load presenter GLB; using fallback rig">
      <ValidatedGltfPresenter modelUrl={modelUrl} {...rest} />
    </ErrorBoundary>
  );
}
