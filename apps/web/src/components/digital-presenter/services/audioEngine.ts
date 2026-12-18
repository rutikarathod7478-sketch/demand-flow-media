export interface AudioPlaybackRequest {
  text: string;
  audioUrl?: string;
  durationFallbackMs?: number;
  muted?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

export class PresenterAudioEngine {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private analyserData: Uint8Array<ArrayBuffer> | null = null;
  private activeAudioElement: HTMLAudioElement | null = null;
  private mediaSource: MediaElementAudioSourceNode | null = null;
  private fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  private activeRunId = 0;
  private startedAtMs = 0;
  private pausedElapsedMs = 0;
  private isPaused = false;
  private isMuted = false;

  public getElapsedMs(): number {
    if (this.startedAtMs === 0) return 0;
    if (this.isPaused) return this.pausedElapsedMs;
    return Math.max(0, performance.now() - this.startedAtMs);
  }

  public getAmplitude(): number {
    if (this.isMuted || this.isPaused) return 0;

    if (this.analyser && this.analyserData) {
      this.analyser.getByteFrequencyData(this.analyserData);
      let sum = 0;
      for (let i = 0; i < this.analyserData.length; i += 1) {
        sum += this.analyserData[i] ?? 0;
      }
      return Math.min(1, sum / (this.analyserData.length * 140));
    }

    // Smooth speech envelope when Web Speech API or timed fallback drives playback
    const t = this.getElapsedMs() / 1000;
    return 0.35 + 0.25 * Math.abs(Math.sin(t * 11));
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.activeAudioElement) {
      this.activeAudioElement.muted = muted;
    }
    if (
      muted &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.speechSynthesis.cancel === 'function'
    ) {
      window.speechSynthesis.cancel();
    }
  }

  public pause(): void {
    if (this.isPaused) return;
    this.pausedElapsedMs = this.getElapsedMs();
    this.isPaused = true;

    if (this.activeAudioElement) {
      this.activeAudioElement.pause();
    }
    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.speechSynthesis.pause === 'function'
    ) {
      window.speechSynthesis.pause();
    }
  }

  public resume(): void {
    if (!this.isPaused) return;
    this.startedAtMs = performance.now() - this.pausedElapsedMs;
    this.isPaused = false;

    if (this.activeAudioElement) {
      void this.activeAudioElement.play().catch(() => undefined);
    }
    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.speechSynthesis.resume === 'function'
    ) {
      window.speechSynthesis.resume();
    }
  }

  public stop(): void {
    this.activeRunId += 1;
    this.startedAtMs = 0;
    this.pausedElapsedMs = 0;
    this.isPaused = false;

    if (this.fallbackTimer) {
      clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }

    if (this.activeAudioElement) {
      this.activeAudioElement.pause();
      this.activeAudioElement.currentTime = 0;
      this.activeAudioElement.onended = null;
      this.activeAudioElement.onerror = null;
      this.activeAudioElement = null;
    }

    if (this.mediaSource) {
      this.mediaSource.disconnect();
      this.mediaSource = null;
    }

    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.speechSynthesis.cancel === 'function'
    ) {
      window.speechSynthesis.cancel();
    }
  }

  public async play(request: AudioPlaybackRequest): Promise<void> {
    this.stop();
    const runId = this.activeRunId;
    this.isMuted = Boolean(request.muted);
    this.startedAtMs = performance.now();
    this.isPaused = false;

    if (request.audioUrl && typeof Audio !== 'undefined') {
      try {
        await this.playAudioUrl(request.audioUrl, runId, request);
        return;
      } catch {
        if (runId !== this.activeRunId) return;
      }
    }

    if (
      !this.isMuted &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    ) {
      try {
        this.playSpeechSynthesis(request.text, runId, request);
        return;
      } catch {
        if (runId !== this.activeRunId) return;
      }
    }

    // Deterministic timed fallback (also used when muted or SpeechSynthesis unavailable)
    const fallbackMs =
      request.durationFallbackMs ??
      Math.max(2200, Math.min(9000, request.text.length * 55));
    request.onStart?.();
    this.fallbackTimer = setTimeout(() => {
      if (runId !== this.activeRunId) return;
      this.startedAtMs = 0;
      request.onEnd?.();
    }, fallbackMs);
  }

  private async playAudioUrl(
    audioUrl: string,
    runId: number,
    request: AudioPlaybackRequest,
  ): Promise<void> {
    const audio = new Audio(audioUrl);
    audio.crossOrigin = 'anonymous';
    audio.muted = this.isMuted;
    this.activeAudioElement = audio;

    if (typeof AudioContext !== 'undefined') {
      if (!this.audioContext) {
        this.audioContext = new AudioContext();
      }
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 128;
      const buffer = new ArrayBuffer(this.analyser.frequencyBinCount);
      this.analyserData = new Uint8Array(buffer);
      this.mediaSource = this.audioContext.createMediaElementSource(audio);
      this.mediaSource.connect(this.analyser);
      this.analyser.connect(this.audioContext.destination);
    }

    await new Promise<void>((resolve, reject) => {
      audio.onended = () => {
        if (runId === this.activeRunId) {
          this.startedAtMs = 0;
          request.onEnd?.();
        }
        resolve();
      };
      audio.onerror = () => {
        reject(new Error(`Failed to play voiceover asset: ${audioUrl}`));
      };
      request.onStart?.();
      void audio.play().catch(reject);
    });
  }

  private playSpeechSynthesis(
    text: string,
    runId: number,
    request: AudioPlaybackRequest,
  ): void {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.98;
    utterance.pitch = 1.04;

    const voices = window.speechSynthesis.getVoices();
    const indianFemaleVoice = voices.find(
      (v) =>
        /en[-_]in/i.test(v.lang) &&
        /neerja|heera|raveena|priya|aditi|kavya|veena|female|india|google/i.test(v.name),
    );
    const anyIndianEnglish = voices.find((v) => /en[-_]in/i.test(v.lang));
    const fallbackFemaleEnglish = voices.find(
      (v) =>
        v.lang.startsWith('en') &&
        /female|samantha|victoria|karen|zira|aria|jenny|natural/i.test(v.name),
    );
    const preferredVoice = indianFemaleVoice ?? anyIndianEnglish ?? fallbackFemaleEnglish;
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    let ended = false;
    const finish = () => {
      if (ended || runId !== this.activeRunId) return;
      ended = true;
      if (this.fallbackTimer) {
        clearTimeout(this.fallbackTimer);
        this.fallbackTimer = null;
      }
      this.startedAtMs = 0;
      request.onEnd?.();
    };

    utterance.onstart = () => {
      if (runId === this.activeRunId) {
        request.onStart?.();
      }
    };
    utterance.onend = finish;
    utterance.onerror = () => {
      finish();
    };

    // Safety ceiling in case browser SpeechSynthesis fails to fire onend
    const maxDurationMs = Math.max(3500, text.length * 80);
    this.fallbackTimer = setTimeout(finish, maxDurationMs);

    request.onStart?.();
    window.speechSynthesis.speak(utterance);
  }

  public dispose(): void {
    this.stop();
    if (this.analyser) {
      this.analyser.disconnect();
      this.analyser = null;
    }
    this.analyserData = null;
    if (this.audioContext) {
      void this.audioContext.close().catch(() => undefined);
      this.audioContext = null;
    }
  }
}
