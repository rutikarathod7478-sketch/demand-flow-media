import type {
  PresenterAnimationState,
  PresenterMode,
  VisemeId,
} from '../schemas/presenter.schema.js';

export interface VisemeCue {
  timeMs: number;
  viseme: VisemeId;
  weight: number;
}

export interface PresenterChatResponse {
  reply: string;
  suggestedState: PresenterAnimationState;
  matchedTopicId: string;
  groundedOnApprovedKnowledge: boolean;
  visemeCues: VisemeCue[];
}

export interface PresenterConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  matchedTopicId?: string;
}

export interface SectionExplanationConfig {
  sectionId: string;
  title: string;
  script: string;
  animationState: PresenterAnimationState;
  voiceoverUrl?: string;
  estimatedDurationMs: number;
}

export type PresenterEntryMode = PresenterMode | 'undecided' | 'dismissed';
