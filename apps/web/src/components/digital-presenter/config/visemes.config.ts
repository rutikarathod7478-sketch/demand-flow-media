import type { PresenterAnimationState, VisemeId } from '../types/presenter.types';

export const REQUIRED_VISEME_TARGETS: readonly VisemeId[] = [
  'Rest',
  'AA',
  'E',
  'I',
  'O',
  'U',
  'FV',
  'L',
  'MBP',
  'WQ',
  'TH',
];

export const VISEME_TO_MORPH_NAME: Record<VisemeId, string> = {
  Rest: 'viseme_Rest',
  AA: 'viseme_AA',
  E: 'viseme_E',
  I: 'viseme_I',
  O: 'viseme_O',
  U: 'viseme_U',
  FV: 'viseme_FV',
  L: 'viseme_L',
  MBP: 'viseme_MBP',
  WQ: 'viseme_WQ',
  TH: 'viseme_TH',
};

export const VISEME_JAW_OPEN_FACTOR: Record<VisemeId, number> = {
  Rest: 0,
  AA: 0.72,
  E: 0.45,
  I: 0.35,
  O: 0.58,
  U: 0.42,
  FV: 0.14,
  L: 0.25,
  MBP: 0.05,
  WQ: 0.26,
  TH: 0.2,
};

export const REQUIRED_EXPRESSION_TARGETS: readonly string[] = [
  'jawOpen',
  'eyeBlinkLeft',
  'eyeBlinkRight',
  'mouthSmileLeft',
  'mouthSmileRight',
  'browInnerUp',
];

export const REQUIRED_ANIMATION_CLIPS: readonly PresenterAnimationState[] = [
  'idle_standing',
  'welcome_wave',
  'speaking_neutral',
  'speaking_expressive',
  'explaining_left',
  'explaining_right',
  'pointing',
  'listening',
  'thinking',
  'goodbye',
];

export const MODULAR_OUTFIT_MATERIAL_NAMES = {
  blazer: 'Mat_Blazer',
  trousers: 'Mat_Trousers',
  blouse: 'Mat_Blouse',
  accent: 'Mat_Accessories',
} as const;
