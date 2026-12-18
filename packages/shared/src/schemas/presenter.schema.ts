import { z } from 'zod';

export const presenterModeSchema = z.enum(['manual', 'ai']);

export const presenterAnimationStateSchema = z.enum([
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
]);

export const visemeIdSchema = z.enum([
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
]);

export const presenterChatRequestSchema = z.object({
  message: z.string().trim().min(1).max(600),
  currentSectionId: z.string().trim().max(64).optional(),
  conversationHistory: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(1000),
      }),
    )
    .max(12)
    .default([]),
});

export type PresenterMode = z.infer<typeof presenterModeSchema>;
export type PresenterAnimationState = z.infer<typeof presenterAnimationStateSchema>;
export type VisemeId = z.infer<typeof visemeIdSchema>;
export type PresenterChatRequest = z.infer<typeof presenterChatRequestSchema>;
