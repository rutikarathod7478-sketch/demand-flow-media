import type { PresenterAnimationState } from '@demandflow/shared';

export interface ApprovedKnowledgeEntry {
  id: string;
  keywords: string[];
  sectionId?: string;
  answer: string;
  suggestedState: PresenterAnimationState;
}

/**
 * Approved DemandFlow Media information catalog.
 * Only verified, company-approved copy belongs here. Unanswered or
 * unapproved topics fall back safely without inventing company facts.
 */
export const APPROVED_DEMANDFLOW_KNOWLEDGE: readonly ApprovedKnowledgeEntry[] = [
  {
    id: 'overview',
    keywords: ['demandflow', 'company', 'about', 'overview', 'hello', 'welcome'],
    sectionId: 'section-overview',
    answer:
      'Welcome to DemandFlow Media. You can explore our guided sections in Manual mode or ask me questions about how to navigate the platform.',
    suggestedState: 'welcome_wave',
  },
  {
    id: 'guide-modes',
    keywords: ['manual', 'ai', 'mode', 'modes', 'guide', 'presenter', 'assistant'],
    sectionId: 'section-modes',
    answer:
      'You can switch between Manual mode for section-by-section approved walkthroughs and AI mode to ask questions based on approved DemandFlow Media information.',
    suggestedState: 'explaining_left',
  },
  {
    id: 'sections-navigation',
    keywords: [
      'section',
      'sections',
      'navigate',
      'navigation',
      'skip',
      'dismiss',
      'browse',
    ],
    sectionId: 'section-navigation',
    answer:
      'You remain in full control of browsing at all times. Selecting a section in Manual mode triggers its explanation, or you can minimize or dismiss this guide whenever you prefer.',
    suggestedState: 'pointing',
  },
  {
    id: 'architecture-foundation',
    keywords: [
      'architecture',
      'technology',
      'stack',
      'security',
      'performance',
      'accessibility',
    ],
    sectionId: 'section-foundation',
    answer:
      'DemandFlow Media runs on a modular Next.js and Express TypeScript architecture with PostgreSQL storage, scoped component styling, reduced-motion support, and graceful fallbacks.',
    suggestedState: 'explaining_right',
  },
];

export const UNAPPROVED_TOPIC_FALLBACK: ApprovedKnowledgeEntry = {
  id: 'unapproved-fallback',
  keywords: [],
  answer:
    'I can only share approved DemandFlow Media information that has been published for this guide. Detailed service offerings and custom inquiries will be available once the full website sections are finalized.',
  suggestedState: 'speaking_neutral',
};
