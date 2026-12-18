'use client';

import { useCallback, useEffect, useRef, type MutableRefObject } from 'react';
import { getSectionExplanation, SECTION_EXPLANATIONS } from './config/sections.config';
import { usePresenterStore } from './hooks/usePresenterStore';
import { useSectionObserver } from './hooks/useSectionObserver';
import type { PresenterAudioHandle } from './PresenterAudio';
import { sendPresenterChatMessage } from './services/aiPresenterClient';
import { buildVisemeCuesFromText } from './services/lipSyncEngine';
import type {
  PresenterAnimationState,
  PresenterEntryMode,
} from './types/presenter.types';

export function usePresenterController(
  audioRef: MutableRefObject<PresenterAudioHandle | null>,
) {
  const store = usePresenterStore();
  const storeRef = useRef(store);
  storeRef.current = store;

  const lastAutoSectionRef = useRef<string | null>(null);

  const speakScript = useCallback(
    async (params: {
      text: string;
      animationState: PresenterAnimationState;
      sectionId?: string | null;
      audioUrl?: string;
      durationFallbackMs?: number;
      visemeCues?: ReturnType<typeof buildVisemeCuesFromText>;
    }) => {
      const cues = params.visemeCues ?? buildVisemeCuesFromText(params.text);
      audioRef.current?.stop();

      storeRef.current.startSpeaking({
        caption: params.text,
        animationState: params.animationState,
        sectionId: params.sectionId,
        visemeCues: cues,
      });

      await audioRef.current?.play({
        text: params.text,
        audioUrl: params.audioUrl,
        durationFallbackMs: params.durationFallbackMs,
        muted: storeRef.current.state.isMuted,
        onEnd: () => {
          storeRef.current.finishSpeaking();
        },
        onError: (message) => {
          storeRef.current.setError(message);
        },
      });
    },
    [audioRef],
  );

  const triggerSectionExplanation = useCallback(
    (sectionId: string, forceReplay = false) => {
      if (!forceReplay && lastAutoSectionRef.current === sectionId) {
        return;
      }
      const explanation = getSectionExplanation(sectionId);
      if (!explanation) return;

      lastAutoSectionRef.current = sectionId;
      void speakScript({
        text: explanation.script,
        animationState: explanation.animationState,
        sectionId: explanation.sectionId,
        audioUrl: explanation.voiceoverUrl,
        durationFallbackMs: explanation.estimatedDurationMs,
      });
    },
    [speakScript],
  );

  useSectionObserver(
    store.state.mode === 'manual' && !store.state.isMinimized,
    useCallback(
      (sectionId: string) => {
        triggerSectionExplanation(sectionId, false);
      },
      [triggerSectionExplanation],
    ),
  );

  const handleSelectMode = useCallback(
    (mode: PresenterEntryMode) => {
      store.cancelPendingRequest();
      audioRef.current?.stop();
      lastAutoSectionRef.current = null;
      store.setMode(mode);

      if (mode === 'manual') {
        const firstSection = SECTION_EXPLANATIONS[0];
        if (firstSection) {
          triggerSectionExplanation(firstSection.sectionId, true);
        }
      }
    },
    [audioRef, store, triggerSectionExplanation],
  );

  const handleSelectSection = useCallback(
    (sectionId: string) => {
      if (store.state.mode !== 'manual') {
        store.setMode('manual');
      }
      triggerSectionExplanation(sectionId, true);
    },
    [store, triggerSectionExplanation],
  );

  const handleReplaySection = useCallback(() => {
    const activeId =
      store.state.activeSectionId ?? SECTION_EXPLANATIONS[0]?.sectionId ?? null;
    if (activeId) {
      triggerSectionExplanation(activeId, true);
    }
  }, [store.state.activeSectionId, triggerSectionExplanation]);

  const handleSendChat = useCallback(
    async (message: string) => {
      audioRef.current?.stop();
      const signal = store.createRequestSignal();

      store.appendMessage({
        id: `user-${Date.now()}`,
        role: 'user',
        content: message,
        timestamp: new Date().toISOString(),
      });
      store.setError(null);
      store.setLoadingReply(true);

      try {
        const history = store.state.messages.slice(-8).map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const response = await sendPresenterChatMessage(
          {
            message,
            currentSectionId: store.state.activeSectionId ?? undefined,
            conversationHistory: history,
          },
          signal,
        );

        store.setLoadingReply(false);
        store.appendMessage({
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: response.reply,
          timestamp: new Date().toISOString(),
          matchedTopicId: response.matchedTopicId,
        });

        await speakScript({
          text: response.reply,
          animationState: response.suggestedState,
          visemeCues: response.visemeCues,
        });
      } catch (error) {
        if (
          (error instanceof DOMException && error.name === 'AbortError') ||
          (error instanceof Error && error.message.toLowerCase().includes('abort'))
        ) {
          store.setLoadingReply(false);
          store.setAnimationState('listening');
          return;
        }
        store.setError(
          error instanceof Error
            ? error.message
            : 'Unable to reach AI presenter service.',
        );
      }
    },
    [audioRef, speakScript, store],
  );

  const handleCancelChat = useCallback(() => {
    store.cancelPendingRequest();
    audioRef.current?.stop();
    store.setLoadingReply(false);
    store.setAnimationState('listening');
  }, [audioRef, store]);

  const handleToggleMute = useCallback(() => {
    const nextMuted = !store.state.isMuted;
    audioRef.current?.setMuted(nextMuted);
    store.toggleMute();
  }, [audioRef, store]);

  const handleTogglePause = useCallback(() => {
    const nextPaused = !store.state.isAudioPaused;
    if (nextPaused) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.resume();
    }
    store.setAudioPaused(nextPaused);
  }, [audioRef, store]);

  const handleDismiss = useCallback(() => {
    store.cancelPendingRequest();
    audioRef.current?.stop();
    store.setMode('dismissed');
  }, [audioRef, store]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      storeRef.current.cancelPendingRequest();
      audio?.stop();
    };
  }, [audioRef]);

  return {
    state: store.state,
    handleSelectMode,
    handleSelectSection,
    handleReplaySection,
    handleSendChat,
    handleCancelChat,
    handleToggleMute,
    handleTogglePause,
    handleMinimize: store.setMinimized,
    handleDismiss,
  };
}
