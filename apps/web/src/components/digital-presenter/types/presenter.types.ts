import type {
  PresenterAnimationState,
  PresenterConversationMessage,
  PresenterEntryMode,
  SectionExplanationConfig,
  VisemeCue,
  VisemeId,
} from '@demandflow/shared';

export type {
  PresenterAnimationState,
  PresenterConversationMessage,
  PresenterEntryMode,
  SectionExplanationConfig,
  VisemeCue,
  VisemeId,
};

export interface ModularOutfitColors {
  blazer?: string;
  trousers?: string;
  blouse?: string;
  accent?: string;
}

export interface MorphTargetWeights {
  jawOpen: number;
  eyeBlinkLeft: number;
  eyeBlinkRight: number;
  mouthSmileLeft: number;
  mouthSmileRight: number;
  activeViseme: VisemeId;
  activeVisemeWeight: number;
}

export interface AssetValidationResult {
  valid: boolean;
  isPlaceholder: boolean;
  missingClips: PresenterAnimationState[];
  missingMorphTargets: string[];
  detectedMorphTargets: string[];
  detectedClips: string[];
  warnings: string[];
}

export interface WebGLCapability {
  supported: boolean;
  isMobile: boolean;
  maxDpr: number;
  reason?: string;
}

export interface PresenterRuntimeState {
  mode: PresenterEntryMode;
  isOpen: boolean;
  isMinimized: boolean;
  animationState: PresenterAnimationState;
  activeSectionId: string | null;
  currentCaption: string | null;
  isSpeaking: boolean;
  isMuted: boolean;
  isAudioPaused: boolean;
  isLoadingReply: boolean;
  errorMessage: string | null;
  messages: PresenterConversationMessage[];
  activeVisemeCues: VisemeCue[];
}
