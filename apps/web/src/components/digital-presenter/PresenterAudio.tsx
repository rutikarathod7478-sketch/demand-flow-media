'use client';

import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import { PresenterAudioEngine, type AudioPlaybackRequest } from './services/audioEngine';

export interface PresenterAudioHandle {
  play: (req: AudioPlaybackRequest) => Promise<void>;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setMuted: (muted: boolean) => void;
  getElapsedMs: () => number;
  getAmplitude: () => number;
}

export const PresenterAudio = forwardRef<PresenterAudioHandle>(
  function PresenterAudio(_props, ref) {
    const engineRef = useRef<PresenterAudioEngine | null>(null);

    if (!engineRef.current) {
      engineRef.current = new PresenterAudioEngine();
    }

    useEffect(() => {
      const engine = engineRef.current;
      return () => {
        engine?.dispose();
        engineRef.current = null;
      };
    }, []);

    useImperativeHandle(ref, () => ({
      play: (req) => engineRef.current?.play(req) ?? Promise.resolve(),
      pause: () => engineRef.current?.pause(),
      resume: () => engineRef.current?.resume(),
      stop: () => engineRef.current?.stop(),
      setMuted: (muted) => engineRef.current?.setMuted(muted),
      getElapsedMs: () => engineRef.current?.getElapsedMs() ?? 0,
      getAmplitude: () => engineRef.current?.getAmplitude() ?? 0,
    }));

    return null;
  },
);
