// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
  AnimationClip,
  AnimationMixer,
  BufferGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
} from 'three';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  REQUIRED_ANIMATION_CLIPS,
  REQUIRED_EXPRESSION_TARGETS,
  REQUIRED_VISEME_TARGETS,
  VISEME_TO_MORPH_NAME,
} from './config/visemes.config';
import { DigitalPresenter } from './DigitalPresenter';
import { dispatchPresenterSectionEvent } from './hooks/useSectionObserver';
import { PresenterAnimationController } from './PresenterAnimations';
import { validatePresenterAsset } from './services/assetValidator';
import { PresenterAudioEngine } from './services/audioEngine';
import {
  buildVisemeCuesFromText,
  computeLipSyncWeights,
  sampleVisemeAtTime,
} from './services/lipSyncEngine';

describe('Digital Presenter Subsystems', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('generates timed viseme cues and resets jaw/viseme weights when idle', () => {
    const cues = buildVisemeCuesFromText('Hello DemandFlow');
    expect(cues.length).toBeGreaterThan(6);

    const activeSample = sampleVisemeAtTime(cues, 80);
    expect(activeSample.viseme).toBeDefined();

    const speakingWeights = computeLipSyncWeights({
      isSpeaking: true,
      elapsedMs: 80,
      cues,
      audioAmplitude: 0.6,
      blinkAmount: 0,
    });
    expect(speakingWeights.jawOpen).toBeGreaterThan(0);

    const idleWeights = computeLipSyncWeights({
      isSpeaking: false,
      elapsedMs: 80,
      cues,
      audioAmplitude: 0.6,
      blinkAmount: 0.25,
    });
    expect(idleWeights.jawOpen).toBe(0);
    expect(idleWeights.activeViseme).toBe('Rest');
    expect(idleWeights.eyeBlinkLeft).toBe(0.25);
  });

  it('validates GLB morph targets and animation clips accurately', () => {
    const group = new Group();
    const mesh = new Mesh(new BufferGeometry(), new MeshBasicMaterial());
    const dict: Record<string, number> = {};
    let idx = 0;
    for (const expr of REQUIRED_EXPRESSION_TARGETS) {
      dict[expr] = idx++;
    }
    for (const v of REQUIRED_VISEME_TARGETS) {
      dict[VISEME_TO_MORPH_NAME[v]] = idx++;
    }
    mesh.morphTargetDictionary = dict;
    group.add(mesh);

    const clips = REQUIRED_ANIMATION_CLIPS.map((name) => new AnimationClip(name, 1, []));

    const validResult = validatePresenterAsset(group, clips, false);
    expect(validResult.valid).toBe(true);
    expect(validResult.missingClips).toEqual([]);
    expect(validResult.missingMorphTargets).toEqual([]);

    const incompleteResult = validatePresenterAsset(new Group(), [], false);
    expect(incompleteResult.valid).toBe(false);
    expect(incompleteResult.missingClips.length).toBe(REQUIRED_ANIMATION_CLIPS.length);
  });

  it('transitions animation states cleanly without duplicate mixers', () => {
    const root = new Group();
    const mixer = new AnimationMixer(root);
    const clips = REQUIRED_ANIMATION_CLIPS.map((name) => new AnimationClip(name, 1, []));
    const controller = new PresenterAnimationController();

    controller.attach(mixer, clips, root);
    expect(controller.getState()).toBe('idle_standing');

    controller.transitionTo('welcome_wave');
    expect(controller.getState()).toBe('welcome_wave');

    controller.transitionTo('explaining_left');
    expect(controller.getState()).toBe('explaining_left');

    controller.dispose();
    expect(controller.getState()).toBe('idle_standing');
  });

  it('plays and cleans up audio fallback cleanly', async () => {
    vi.useFakeTimers();
    const engine = new PresenterAudioEngine();
    const onStart = vi.fn();
    const onEnd = vi.fn();

    await engine.play({
      text: 'Welcome to DemandFlow Media',
      durationFallbackMs: 500,
      muted: true,
      onStart,
      onEnd,
    });

    expect(onStart).toHaveBeenCalledTimes(1);
    expect(onEnd).not.toHaveBeenCalled();

    vi.advanceTimersByTime(520);
    expect(onEnd).toHaveBeenCalledTimes(1);

    engine.dispose();
    vi.useRealTimers();
  });
});

describe('DigitalPresenter UI, Modes & Fallback Integration', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('falls back gracefully when WebGL is unavailable and supports Manual, AI, and Dismiss flows', async () => {
    // Force WebGL unavailable so test runs deterministically in jsdom
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          data: {
            reply:
              'You can switch between Manual mode for guided walkthroughs and AI mode for questions.',
            suggestedState: 'explaining_left',
            matchedTopicId: 'guide-modes',
            groundedOnApprovedKnowledge: true,
            visemeCues: [{ timeMs: 0, viseme: 'AA', weight: 0.7 }],
          },
          meta: { requestId: 'req-1', timestamp: '2026-01-01T00:00:00Z', version: 'v1' },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    render(<DigitalPresenter />);

    await waitFor(() => {
      expect(screen.getByTestId('presenter-fallback')).toBeTruthy();
    });
    expect(screen.getByTestId('presenter-mode-selector')).toBeTruthy();

    // Option A: Manual mode
    fireEvent.click(screen.getByTestId('choose-manual-mode'));
    await waitFor(() => {
      expect(screen.getByTestId('presenter-manual-panel')).toBeTruthy();
    });
    expect(screen.getByTestId('presenter-caption').textContent).toContain(
      'Welcome to DemandFlow Media',
    );

    // Navigation event switches section explanation and stops previous script
    act(() => {
      dispatchPresenterSectionEvent('section-modes');
    });
    expect(screen.getByTestId('presenter-caption').textContent).toContain(
      'In Manual mode, I introduce each section automatically',
    );

    // Option B: AI mode
    fireEvent.click(screen.getByRole('button', { name: 'Switch to AI Mode' }));
    await waitFor(() => {
      expect(screen.getByTestId('presenter-ai-panel')).toBeTruthy();
    });

    const input = screen.getByLabelText('Ask DemandFlow AI presenter');
    fireEvent.change(input, { target: { value: 'How do modes work?' } });
    fireEvent.click(screen.getByTestId('send-ai-button'));

    await waitFor(() => {
      expect(screen.getByTestId('presenter-transcript').textContent).toContain(
        'Manual mode for guided walkthroughs',
      );
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Dismiss without blocking navigation & reopen
    fireEvent.click(
      screen.getByRole('button', { name: 'Dismiss guide and continue browsing' }),
    );
    expect(screen.getByTestId('presenter-dismissed-bar')).toBeTruthy();

    fireEvent.click(screen.getByTestId('reopen-presenter-btn'));
    expect(screen.getByTestId('presenter-mode-selector')).toBeTruthy();
  });
});
