import type { AnimationAction, AnimationClip, AnimationMixer, Object3D } from 'three';
import type { PresenterAnimationState } from './types/presenter.types';

const TRANSITION_DURATION_SEC = 0.28;

export class PresenterAnimationController {
  private mixer: AnimationMixer | null = null;
  private actions = new Map<PresenterAnimationState, AnimationAction>();
  private currentState: PresenterAnimationState = 'idle_standing';

  public attach(
    mixer: AnimationMixer,
    clips: readonly AnimationClip[],
    _root?: Object3D,
  ): void {
    this.dispose();
    this.mixer = mixer;

    for (const clip of clips) {
      const normalized = clip.name.toLowerCase() as PresenterAnimationState;
      const action = mixer.clipAction(clip);
      this.actions.set(normalized, action);
    }

    const idleAction = this.actions.get('idle_standing');
    if (idleAction) {
      idleAction.reset().play();
      this.currentState = 'idle_standing';
    }
  }

  public getState(): PresenterAnimationState {
    return this.currentState;
  }

  public transitionTo(nextState: PresenterAnimationState): void {
    if (this.currentState === nextState) {
      return;
    }

    const prevAction = this.actions.get(this.currentState);
    const nextAction = this.actions.get(nextState) ?? this.actions.get('idle_standing');

    if (prevAction && nextAction && prevAction !== nextAction) {
      prevAction.fadeOut(TRANSITION_DURATION_SEC);
      nextAction.reset().fadeIn(TRANSITION_DURATION_SEC).play();
    } else if (nextAction && !prevAction) {
      nextAction.reset().fadeIn(TRANSITION_DURATION_SEC).play();
    }

    this.currentState = nextState;
  }

  public update(deltaSeconds: number): void {
    this.mixer?.update(deltaSeconds);
  }

  public dispose(): void {
    for (const action of this.actions.values()) {
      action.stop();
    }
    this.actions.clear();
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.mixer = null;
    }
    this.currentState = 'idle_standing';
  }
}

export function computeProceduralPoseTargets(
  state: PresenterAnimationState,
  elapsedSec: number,
  reducedMotion: boolean,
) {
  if (reducedMotion) {
    return {
      headYaw: 0,
      headPitch: 0,
      torsoBob: 0,
      leftArmAngle: 0.14,
      rightArmAngle: -0.14,
      rightForearmLift: 0.1,
    };
  }

  const sway = Math.sin(elapsedSec * 1.4);
  const breath = Math.sin(elapsedSec * 2.0) * 0.008;

  switch (state) {
    case 'welcome_wave':
      return {
        headYaw: sway * 0.06,
        headPitch: -0.03,
        torsoBob: breath,
        leftArmAngle: 0.16,
        rightArmAngle: -0.75,
        rightForearmLift: 0.95 + Math.sin(elapsedSec * 6.0) * 0.18,
      };
    case 'explaining_left':
      return {
        headYaw: 0.1 + sway * 0.04,
        headPitch: Math.sin(elapsedSec * 2.4) * 0.04,
        torsoBob: breath,
        leftArmAngle: 0.48 + Math.sin(elapsedSec * 2.8) * 0.1,
        rightArmAngle: -0.18,
        rightForearmLift: 0.2,
      };
    case 'explaining_right':
      return {
        headYaw: -0.1 + sway * 0.04,
        headPitch: Math.sin(elapsedSec * 2.4) * 0.04,
        torsoBob: breath,
        leftArmAngle: 0.18,
        rightArmAngle: -0.48 - Math.cos(elapsedSec * 2.8) * 0.12,
        rightForearmLift: 0.52,
      };
    case 'pointing':
      return {
        headYaw: -0.14,
        headPitch: 0.02,
        torsoBob: breath,
        leftArmAngle: 0.14,
        rightArmAngle: -0.72,
        rightForearmLift: 0.65,
      };
    case 'speaking_expressive':
      return {
        headYaw: sway * 0.1,
        headPitch: Math.sin(elapsedSec * 3.2) * 0.05,
        torsoBob: breath,
        leftArmAngle: 0.34 + Math.sin(elapsedSec * 2.8) * 0.1,
        rightArmAngle: -0.36 - Math.cos(elapsedSec * 2.8) * 0.1,
        rightForearmLift: 0.42,
      };
    case 'speaking_neutral':
      return {
        headYaw: sway * 0.06,
        headPitch: Math.sin(elapsedSec * 2.5) * 0.03,
        torsoBob: breath,
        leftArmAngle: 0.2 + Math.sin(elapsedSec * 2.0) * 0.04,
        rightArmAngle: -0.22 - Math.sin(elapsedSec * 2.0) * 0.04,
        rightForearmLift: 0.22,
      };
    case 'listening':
      return {
        headYaw: 0.05,
        headPitch: 0.04 + Math.sin(elapsedSec * 1.1) * 0.02,
        torsoBob: breath,
        leftArmAngle: 0.14,
        rightArmAngle: -0.14,
        rightForearmLift: 0.12,
      };
    case 'thinking':
      return {
        headYaw: -0.08,
        headPitch: -0.05,
        torsoBob: breath * 0.5,
        leftArmAngle: 0.14,
        rightArmAngle: -0.45,
        rightForearmLift: 0.85,
      };
    case 'goodbye':
      return {
        headYaw: sway * 0.05,
        headPitch: 0.03,
        torsoBob: breath,
        leftArmAngle: 0.15,
        rightArmAngle: -0.7,
        rightForearmLift: 0.9 + Math.sin(elapsedSec * 5.0) * 0.15,
      };
    case 'idle_standing':
    default:
      return {
        headYaw: sway * 0.04,
        headPitch: Math.cos(elapsedSec * 0.9) * 0.02,
        torsoBob: breath,
        leftArmAngle: 0.14,
        rightArmAngle: -0.14,
        rightForearmLift: 0.1,
      };
  }
}
