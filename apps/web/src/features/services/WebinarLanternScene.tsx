'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './WebinarLanternScene.module.css';

interface CountdownStage {
  readonly id: '21d' | '7d' | '1d' | 'live';
  readonly label: string;
  readonly filledSeats: number;
  readonly statusTag: string;
  readonly highlightRole: string;
  readonly highlightDetail: string;
}

const SEAT_ROLES = [
  'VP Finance',
  'Chief Architect',
  'Director Ops',
  'CISO',
  'RevOps Lead',
  'IT Director',
] as const;

const COUNTDOWN_STAGES: readonly CountdownStage[] = [
  {
    id: '21d',
    label: '21 Days Out',
    filledSeats: 2,
    statusTag: '2 / 6 Target Seats Reserved',
    highlightRole: 'VP Finance & Chief Architect',
    highlightDetail: 'Early target account invites confirmed',
  },
  {
    id: '7d',
    label: '7 Days Out',
    filledSeats: 4,
    statusTag: '4 / 6 Target Seats Reserved',
    highlightRole: 'Director Ops & CISO',
    highlightDetail: 'Multi-channel outreach draws buying committee in',
  },
  {
    id: '1d',
    label: '24 Hours Out',
    filledSeats: 5,
    statusTag: '5 / 6 Seats Confirmed · Host Brief Ready',
    highlightRole: 'RevOps Lead',
    highlightDetail: 'Timed reminders and personal confirmation sent',
  },
  {
    id: 'live',
    label: 'Event Day · Live',
    filledSeats: 6,
    statusTag: 'Room Full · Target Accounts Attending',
    highlightRole: 'Full Buying Group Attending',
    highlightDetail: 'Q&A questions routed into CRM with role context',
  },
];

/**
 * Interactive Webinar & Event Attendance hero scene: night on the water with a
 * glowing lantern drawing target-account roles into seats as the countdown progresses.
 */
export function WebinarLanternScene() {
  const reducedMotion = useReducedMotion();
  const [stageId, setStageId] = useState<CountdownStage['id']>('live');
  const [manualLock, setManualLock] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion || manualLock) {
      return;
    }

    let idx = 0;
    setStageId(COUNTDOWN_STAGES[0]!.id);
    const timer = window.setInterval(() => {
      idx = (idx + 1) % COUNTDOWN_STAGES.length;
      setStageId(COUNTDOWN_STAGES[idx]!.id);
    }, 1500);

    return () => {
      window.clearInterval(timer);
    };
  }, [reducedMotion, manualLock]);

  const currentStage =
    COUNTDOWN_STAGES.find((stage) => stage.id === stageId) ?? COUNTDOWN_STAGES[3]!;

  return (
    <figure
      id="sample-attendee-report"
      className={styles.sceneCard}
      aria-label="Night lantern on a boat drawing target buying roles as seats fill before the event date"
      data-testid="webinar-lantern-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Night Lantern · ICP Room</span>
        <span className={styles.barHint}>{currentStage.statusTag}</span>
      </div>

      <div className={styles.nightStage}>
        <div
          className={styles.countdownBar}
          role="group"
          aria-label="Event countdown stages"
        >
          {COUNTDOWN_STAGES.map((stage) => {
            const isActive = stage.id === stageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setManualLock(true);
                  setStageId(stage.id);
                }}
                aria-pressed={isActive}
                data-testid={`webinar-countdown-${stage.id}`}
                className={`${styles.countdownBtn} ${
                  isActive ? styles.countdownBtnActive : ''
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        <div className={styles.lanternDeck}>
          <div className={styles.lanternAura} aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M10 7H18L19 20H9L10 7Z" fill="#fbbf24" />
              <path d="M11 5H17M10 21H18" stroke="#fde68a" strokeWidth="1.8" />
            </svg>
          </div>

          <div className={styles.seatsRing} aria-label="Target attendee seats">
            {SEAT_ROLES.map((roleName, idx) => {
              const isFilled = idx < currentStage.filledSeats;
              return (
                <div
                  key={roleName}
                  className={`${styles.seatPill} ${
                    isFilled ? styles.seatPillFilled : ''
                  }`}
                >
                  {isFilled ? `✓ ${roleName}` : 'Open Seat'}
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={styles.rolesPanel}
          data-testid="webinar-attendee-roles"
          role="region"
          aria-label="Live attendee roles summary"
        >
          <div className={styles.rolesHeader}>
            <strong className={styles.rolesTitle}>
              {currentStage.label} · Attendee Roles
            </strong>
            <span className={styles.rolesStatus}>
              {currentStage.filledSeats} / {SEAT_ROLES.length} ICP Roles
            </span>
          </div>
          <div className={styles.roleRow}>
            <span className={styles.roleName}>{currentStage.highlightRole}</span>
            <span className={styles.roleAction}>{currentStage.highlightDetail}</span>
          </div>
          <div className={styles.roleRow}>
            <span className={styles.roleName}>CRM Follow-Up</span>
            <span className={styles.roleAction}>
              Attendees, no-shows, and questions synced by role
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
