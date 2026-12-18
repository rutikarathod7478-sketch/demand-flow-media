'use client';

import { ContactShadows } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, type MutableRefObject } from 'react';
import { PresenterModel } from './PresenterModel';
import type { PresenterAudioHandle } from './PresenterAudio';
import type {
  AssetValidationResult,
  ModularOutfitColors,
  PresenterAnimationState,
  VisemeCue,
  WebGLCapability,
} from './types/presenter.types';

export interface PresenterSceneProps {
  capability: WebGLCapability;
  modelUrl?: string;
  outfitColors?: ModularOutfitColors;
  animationState: PresenterAnimationState;
  isSpeaking: boolean;
  visemeCues: readonly VisemeCue[];
  reducedMotion: boolean;
  audioRef: MutableRefObject<PresenterAudioHandle | null>;
  onContextLost: () => void;
  onAssetValidated?: (result: AssetValidationResult) => void;
}

export function PresenterScene({
  capability,
  modelUrl,
  outfitColors,
  animationState,
  isSpeaking,
  visemeCues,
  reducedMotion,
  audioRef,
  onContextLost,
  onAssetValidated,
}: PresenterSceneProps) {
  const handleCreated = useCallback(
    ({ gl }: { gl: { domElement: HTMLCanvasElement } }) => {
      const handleLost = (event: Event) => {
        event.preventDefault();
        onContextLost();
      };
      gl.domElement.addEventListener('webglcontextlost', handleLost, false);
    },
    [onContextLost],
  );

  return (
    <Canvas
      dpr={[1, capability.maxDpr]}
      shadows={!capability.isMobile}
      camera={{ position: [0, 0.55, 2.35], fov: 36, near: 0.1, far: 25 }}
      gl={{
        antialias: !capability.isMobile,
        alpha: true,
        powerPreference: capability.isMobile ? 'low-power' : 'default',
      }}
      onCreated={handleCreated}
    >
      <ambientLight intensity={0.75} />
      <hemisphereLight args={['#ffffff', '#cbd5e1', 0.65]} />
      <directionalLight
        position={[2.4, 3.6, 2.8]}
        intensity={1.35}
        castShadow={!capability.isMobile}
      />
      <directionalLight position={[-2.2, 2.0, -1.6]} intensity={0.55} />

      <Suspense fallback={null}>
        <PresenterModel
          modelUrl={modelUrl}
          outfitColors={outfitColors}
          animationState={animationState}
          isSpeaking={isSpeaking}
          visemeCues={visemeCues}
          reducedMotion={reducedMotion}
          audioRef={audioRef}
          onAssetValidated={onAssetValidated}
        />
        {!capability.isMobile ? (
          <ContactShadows
            position={[0, -0.94, 0]}
            opacity={0.35}
            scale={3}
            blur={2}
            far={2}
          />
        ) : null}
      </Suspense>
    </Canvas>
  );
}

export default PresenterScene;
