'use client';

import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { SECTION_EXPLANATIONS } from './config/sections.config';
import type {
  AssetValidationResult,
  PresenterEntryMode,
  PresenterRuntimeState,
} from './types/presenter.types';
import styles from './PresenterUI.module.css';

export interface PresenterUIProps {
  state: PresenterRuntimeState;
  assetValidation: AssetValidationResult | null;
  onSelectMode: (mode: PresenterEntryMode) => void;
  onSelectSection: (sectionId: string) => void;
  onSendChat: (message: string) => Promise<void>;
  onCancelChat: () => void;
  onToggleMute: () => void;
  onTogglePause: () => void;
  onReplaySection: () => void;
  onMinimize: (minimized: boolean) => void;
  onDismiss: () => void;
}

export function PresenterUI({
  state,
  assetValidation,
  onSelectMode,
  onSelectSection,
  onSendChat,
  onCancelChat,
  onToggleMute,
  onTogglePause,
  onReplaySection,
  onMinimize,
  onDismiss,
}: PresenterUIProps) {
  const [promptInput, setPromptInput] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = promptInput.trim();
    if (!trimmed || state.isLoadingReply) return;
    setPromptInput('');
    void onSendChat(trimmed);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.uiRoot} data-testid="presenter-ui">
        <div className={styles.headerBar}>
          <div className={styles.titleGroup}>
            <h2 className={styles.title}>DemandFlow Digital Brand Presenter</h2>
            <p className={styles.statusMeta} data-testid="presenter-state-label">
              state:{state.animationState} | mode:{state.mode}
              {assetValidation?.isPlaceholder ? ' | placeholder-rig' : ''}
            </p>
          </div>

          <div className={styles.headerActions}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onMinimize(!state.isMinimized)}
              aria-label={state.isMinimized ? 'Expand presenter' : 'Minimize presenter'}
            >
              {state.isMinimized ? 'Expand' : 'Minimize'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDismiss}
              aria-label="Dismiss guide and continue browsing"
            >
              Continue Browsing
            </Button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {state.mode === 'undecided' ? (
            <motion.div
              key="mode-entry"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className={styles.modeCard}
              data-testid="presenter-mode-selector"
            >
              <p className={styles.modePrompt}>
                Choose how you would like to explore DemandFlow Media:
              </p>
              <div className={styles.modeOptions}>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onSelectMode('manual')}
                  data-testid="choose-manual-mode"
                >
                  Option A: Manual Guided Tour
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => onSelectMode('ai')}
                  data-testid="choose-ai-mode"
                >
                  Option B: Interactive AI Guide
                </Button>
              </div>
            </motion.div>
          ) : null}

          {state.mode === 'manual' ? (
            <motion.div
              key="manual-panel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className={styles.uiRoot}
              data-testid="presenter-manual-panel"
            >
              {state.currentCaption ? (
                <div
                  className={styles.captionBox}
                  aria-live="polite"
                  data-testid="presenter-caption"
                >
                  {state.currentCaption}
                </div>
              ) : null}

              <div className={styles.sectionList} aria-label="Guided sections">
                {SECTION_EXPLANATIONS.map((sec) => (
                  <Button
                    key={sec.sectionId}
                    size="sm"
                    variant={
                      state.activeSectionId === sec.sectionId ? 'primary' : 'secondary'
                    }
                    onClick={() => onSelectSection(sec.sectionId)}
                    data-testid={`guide-section-btn-${sec.sectionId}`}
                  >
                    {sec.title}
                  </Button>
                ))}
              </div>

              <div className={styles.controlsRow}>
                <Button variant="secondary" size="sm" onClick={onTogglePause}>
                  {state.isAudioPaused ? 'Resume Audio' : 'Pause Audio'}
                </Button>
                <Button variant="secondary" size="sm" onClick={onToggleMute}>
                  {state.isMuted ? 'Unmute' : 'Mute'}
                </Button>
                <Button variant="secondary" size="sm" onClick={onReplaySection}>
                  Replay Section
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onSelectMode('ai')}>
                  Switch to AI Mode
                </Button>
              </div>
            </motion.div>
          ) : null}

          {state.mode === 'ai' ? (
            <motion.div
              key="ai-panel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className={styles.uiRoot}
              data-testid="presenter-ai-panel"
            >
              <div
                className={styles.transcript}
                aria-live="polite"
                data-testid="presenter-transcript"
              >
                {state.messages.length === 0 ? (
                  <p className={styles.statusMeta}>
                    Ask a question about DemandFlow Media (grounded on approved company
                    information).
                  </p>
                ) : (
                  state.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={
                        msg.role === 'user' ? styles.msgUser : styles.msgAssistant
                      }
                    >
                      {msg.content}
                    </div>
                  ))
                )}
              </div>

              {state.errorMessage ? (
                <p className={styles.errorBanner} role="alert" data-testid="ai-error">
                  {state.errorMessage}
                </p>
              ) : null}

              <form className={styles.chatForm} onSubmit={handleSubmit}>
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="Ask about DemandFlow Media..."
                  aria-label="Ask DemandFlow AI presenter"
                  className={styles.chatInput}
                  disabled={state.isLoadingReply}
                />
                {state.isLoadingReply ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={onCancelChat}
                    data-testid="cancel-ai-button"
                  >
                    Cancel
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={!promptInput.trim()}
                    data-testid="send-ai-button"
                  >
                    Ask
                  </Button>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  disabled
                  title="Microphone input prepared for future voice release"
                  aria-label="Microphone input coming soon"
                >
                  Mic (Soon)
                </Button>
              </form>

              <div className={styles.controlsRow}>
                <Button variant="secondary" size="sm" onClick={onTogglePause}>
                  {state.isAudioPaused ? 'Resume Audio' : 'Pause Audio'}
                </Button>
                <Button variant="secondary" size="sm" onClick={onToggleMute}>
                  {state.isMuted ? 'Unmute' : 'Mute'}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onSelectMode('manual')}>
                  Switch to Manual Mode
                </Button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
