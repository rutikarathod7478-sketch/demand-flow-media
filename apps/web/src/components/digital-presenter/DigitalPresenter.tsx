'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { LoadingState } from '@/components/feedback/LoadingState';
import { Button } from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useWebGLCapability } from './hooks/useWebGLCapability';
import { PresenterAudio, type PresenterAudioHandle } from './PresenterAudio';
import { usePresenterController } from './PresenterController';
import { PresenterFallback } from './PresenterFallback';
import { PresenterUI } from './PresenterUI';
import type { AssetValidationResult, ModularOutfitColors } from './types/presenter.types';
import styles from './DigitalPresenter.module.css';

const DynamicPresenterScene = dynamic(() => import('./PresenterScene'), {
  ssr: false,
  loading: () => <LoadingState label="Loading 3D presenter stage..." lines={2} />,
});

export interface DigitalPresenterProps {
  modelUrl?: string;
  outfitColors?: ModularOutfitColors;
}

export function DigitalPresenter({ modelUrl, outfitColors }: DigitalPresenterProps) {
  const audioRef = useRef<PresenterAudioHandle | null>(null);
  const reducedMotion = useReducedMotion();
  const webglCapability = useWebGLCapability();
  const [contextLost, setContextLost] = useState(false);
  const [assetValidation, setAssetValidation] = useState<AssetValidationResult | null>(
    null,
  );

  const controller = usePresenterController(audioRef);
  const { state } = controller;

  if (state.mode === 'dismissed') {
    return (
      <div className={styles.dismissedBar} data-testid="presenter-dismissed-bar">
        <p className={styles.dismissedText}>
          Digital presenter dismissed. Website navigation remains uninterrupted.
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => controller.handleSelectMode('undecided')}
          data-testid="reopen-presenter-btn"
        >
          Open Digital Guide
        </Button>
      </div>
    );
  }

  const canRender3D = Boolean(webglCapability?.supported) && !contextLost;

  return (
    <aside
      className={styles.presenterShell}
      aria-label="DemandFlow Media 3D Digital Brand Presenter"
      data-testid="digital-presenter-root"
    >
      <PresenterAudio ref={audioRef} />

      <div className={state.isMinimized ? undefined : styles.splitLayout}>
        {!state.isMinimized ? (
          <div>
            {webglCapability === null ? (
              <LoadingState label="Checking WebGL capability..." lines={2} />
            ) : canRender3D ? (
              <ErrorBoundary fallbackTitle="3D stage switched to accessible mode">
                <div className={styles.stageViewport} data-testid="presenter-3d-stage">
                  <DynamicPresenterScene
                    capability={webglCapability}
                    modelUrl={modelUrl}
                    outfitColors={outfitColors}
                    animationState={state.animationState}
                    isSpeaking={state.isSpeaking}
                    visemeCues={state.activeVisemeCues}
                    reducedMotion={reducedMotion}
                    audioRef={audioRef}
                    onContextLost={() => setContextLost(true)}
                    onAssetValidated={setAssetValidation}
                  />
                  {assetValidation?.isPlaceholder ? (
                    <span className={styles.stageNotice}>
                      Placeholder 3D Rig (awaiting presenter.glb)
                    </span>
                  ) : null}
                </div>
              </ErrorBoundary>
            ) : (
              <PresenterFallback
                reason={
                  contextLost
                    ? 'WebGL context was lost. Restored accessible 2D guide.'
                    : webglCapability.reason
                }
                activeCaption={state.currentCaption}
              />
            )}
          </div>
        ) : null}

        <PresenterUI
          state={state}
          assetValidation={assetValidation}
          onSelectMode={controller.handleSelectMode}
          onSelectSection={controller.handleSelectSection}
          onSendChat={controller.handleSendChat}
          onCancelChat={controller.handleCancelChat}
          onToggleMute={controller.handleToggleMute}
          onTogglePause={controller.handleTogglePause}
          onReplaySection={controller.handleReplaySection}
          onMinimize={controller.handleMinimize}
          onDismiss={controller.handleDismiss}
        />
      </div>
    </aside>
  );
}
