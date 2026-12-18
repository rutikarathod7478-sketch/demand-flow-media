'use client';

import { useCallback, useRef, useState } from 'react';
import type {
  PresenterAnimationState,
  PresenterConversationMessage,
  PresenterEntryMode,
  PresenterRuntimeState,
  VisemeCue,
} from '../types/presenter.types';

const INITIAL_STATE: PresenterRuntimeState = {
  mode: 'undecided',
  isOpen: true,
  isMinimized: false,
  animationState: 'idle_standing',
  activeSectionId: null,
  currentCaption: null,
  isSpeaking: false,
  isMuted: false,
  isAudioPaused: false,
  isLoadingReply: false,
  errorMessage: null,
  messages: [],
  activeVisemeCues: [],
};

export function usePresenterStore() {
  const [state, setState] = useState<PresenterRuntimeState>(INITIAL_STATE);
  const abortControllerRef = useRef<AbortController | null>(null);

  const setMode = useCallback((mode: PresenterEntryMode) => {
    setState((prev) => ({
      ...prev,
      mode,
      isOpen: mode !== 'dismissed',
      isMinimized: false,
      errorMessage: null,
      animationState:
        mode === 'manual'
          ? 'welcome_wave'
          : mode === 'ai'
            ? 'listening'
            : 'idle_standing',
    }));
  }, []);

  const setMinimized = useCallback((isMinimized: boolean) => {
    setState((prev) => ({ ...prev, isMinimized }));
  }, []);

  const setAnimationState = useCallback((animationState: PresenterAnimationState) => {
    setState((prev) => {
      if (prev.animationState === animationState) return prev;
      return { ...prev, animationState };
    });
  }, []);

  const startSpeaking = useCallback(
    (params: {
      caption: string;
      animationState: PresenterAnimationState;
      sectionId?: string | null;
      visemeCues: VisemeCue[];
    }) => {
      setState((prev) => ({
        ...prev,
        isSpeaking: true,
        isAudioPaused: false,
        errorMessage: null,
        currentCaption: params.caption,
        animationState: params.animationState,
        activeSectionId:
          params.sectionId !== undefined ? params.sectionId : prev.activeSectionId,
        activeVisemeCues: params.visemeCues,
      }));
    },
    [],
  );

  const finishSpeaking = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isSpeaking: false,
      isAudioPaused: false,
      animationState: prev.mode === 'ai' ? 'listening' : 'idle_standing',
      activeVisemeCues: [],
    }));
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => ({ ...prev, isMuted: !prev.isMuted }));
  }, []);

  const setAudioPaused = useCallback((isAudioPaused: boolean) => {
    setState((prev) => ({ ...prev, isAudioPaused }));
  }, []);

  const setLoadingReply = useCallback((isLoadingReply: boolean) => {
    setState((prev) => ({
      ...prev,
      isLoadingReply,
      animationState: isLoadingReply ? 'thinking' : prev.animationState,
    }));
  }, []);

  const setError = useCallback((errorMessage: string | null) => {
    setState((prev) => ({
      ...prev,
      errorMessage,
      isLoadingReply: false,
      isSpeaking: false,
      animationState: 'idle_standing',
    }));
  }, []);

  const appendMessage = useCallback((msg: PresenterConversationMessage) => {
    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, msg],
    }));
  }, []);

  const cancelPendingRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const createRequestSignal = useCallback((): AbortSignal => {
    cancelPendingRequest();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    return controller.signal;
  }, [cancelPendingRequest]);

  return {
    state,
    setMode,
    setMinimized,
    setAnimationState,
    startSpeaking,
    finishSpeaking,
    toggleMute,
    setAudioPaused,
    setLoadingReply,
    setError,
    appendMessage,
    cancelPendingRequest,
    createRequestSignal,
  };
}
