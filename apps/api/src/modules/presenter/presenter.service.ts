import type {
  PresenterChatRequest,
  PresenterChatResponse,
  VisemeCue,
  VisemeId,
} from '@demandflow/shared';
import {
  APPROVED_DEMANDFLOW_KNOWLEDGE,
  UNAPPROVED_TOPIC_FALLBACK,
  type ApprovedKnowledgeEntry,
} from './presenter.knowledge.js';

const CHAR_TO_VISEME: Record<string, VisemeId> = {
  a: 'AA',
  e: 'E',
  i: 'I',
  o: 'O',
  u: 'U',
  b: 'MBP',
  m: 'MBP',
  p: 'MBP',
  f: 'FV',
  v: 'FV',
  l: 'L',
  w: 'WQ',
  q: 'WQ',
  t: 'TH',
  d: 'TH',
  n: 'L',
  s: 'E',
  z: 'E',
  c: 'E',
  j: 'I',
  k: 'AA',
  g: 'AA',
  r: 'WQ',
};

export function generateVisemeCuesFromText(text: string): VisemeCue[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const cues: VisemeCue[] = [];
  let cursorMs = 0;

  for (const word of words) {
    const clean = word.toLowerCase().replace(/[^a-z]/g, '');
    if (clean.length === 0) {
      cursorMs += 120;
      continue;
    }

    const stepMs = Math.max(
      55,
      Math.min(95, Math.round(280 / Math.max(1, clean.length))),
    );
    for (let idx = 0; idx < clean.length; idx += 1) {
      const pair = clean.slice(idx, idx + 2);
      let viseme: VisemeId;
      if (pair === 'th') {
        viseme = 'TH';
        idx += 1;
      } else {
        const ch = clean[idx] ?? 'a';
        viseme = CHAR_TO_VISEME[ch] ?? 'AA';
      }
      cues.push({
        timeMs: cursorMs,
        viseme,
        weight: 0.78,
      });
      cursorMs += stepMs;
    }

    cues.push({ timeMs: cursorMs, viseme: 'Rest', weight: 0 });
    cursorMs += 80;
  }

  cues.push({ timeMs: cursorMs + 40, viseme: 'Rest', weight: 0 });
  return cues;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function matchApprovedKnowledge(
  input: PresenterChatRequest,
): ApprovedKnowledgeEntry {
  const normalized = input.message.toLowerCase();

  let bestMatch: ApprovedKnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of APPROVED_DEMANDFLOW_KNOWLEDGE) {
    let score = 0;
    for (const kw of entry.keywords) {
      const pattern = new RegExp(`\\b${escapeRegex(kw)}\\b`, 'i');
      if (pattern.test(normalized)) {
        score += 2;
      }
    }
    if (
      input.currentSectionId &&
      entry.sectionId === input.currentSectionId &&
      score > 0
    ) {
      score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  return bestMatch ?? UNAPPROVED_TOPIC_FALLBACK;
}

export async function generatePresenterReply(
  input: PresenterChatRequest,
): Promise<PresenterChatResponse> {
  const entry = matchApprovedKnowledge(input);
  return {
    reply: entry.answer,
    suggestedState: entry.suggestedState,
    matchedTopicId: entry.id,
    groundedOnApprovedKnowledge: true,
    visemeCues: generateVisemeCuesFromText(entry.answer),
  };
}
