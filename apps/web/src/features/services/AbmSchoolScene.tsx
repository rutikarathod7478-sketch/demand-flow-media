'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './AbmSchoolScene.module.css';

interface CommitteeFishRole {
  readonly id: 'economic-buyer' | 'technical-evaluator' | 'champion' | 'blocker';
  readonly label: string;
  readonly lightColor: string;
  readonly beamGradient: string;
  readonly channel: string;
  readonly message: string;
}

const COMMITTEE_ROLES: readonly CommitteeFishRole[] = [
  {
    id: 'economic-buyer',
    label: 'Economic Buyer',
    lightColor: '#fbbf24',
    beamGradient:
      'linear-gradient(180deg, rgba(251, 191, 36, 0.52) 0%, rgba(251, 191, 36, 0) 100%)',
    channel: 'LinkedIn + Executive Display',
    message:
      'Pipeline ROI modeling, budget predictability, and payback benchmarks framed for financial sign-off.',
  },
  {
    id: 'technical-evaluator',
    label: 'Technical Evaluator',
    lightColor: '#38bdf8',
    beamGradient:
      'linear-gradient(180deg, rgba(56, 189, 248, 0.52) 0%, rgba(56, 189, 248, 0) 100%)',
    channel: 'Programmatic Native + Retargeting',
    message:
      'CRM schema integrity, API routing verification, and security posture details for system fit.',
  },
  {
    id: 'champion',
    label: 'Champion',
    lightColor: '#2dd4bf',
    beamGradient:
      'linear-gradient(180deg, rgba(45, 212, 191, 0.52) 0%, rgba(45, 212, 191, 0) 100%)',
    channel: 'LinkedIn + Sales Follow-Up',
    message:
      'Account momentum proof and ready-to-share committee talking points to align internal peers.',
  },
  {
    id: 'blocker',
    label: 'Blocker',
    lightColor: '#a78bfa',
    beamGradient:
      'linear-gradient(180deg, rgba(167, 139, 250, 0.52) 0%, rgba(167, 139, 250, 0) 100%)',
    channel: 'Targeted Display + Compliance Proof',
    message:
      'Regional consent compliance, suppression controls, and risk-free deployment documentation.',
  },
];

function FishShapeSvg({
  role,
  lit,
}: {
  readonly role: CommitteeFishRole;
  readonly lit: boolean;
}) {
  const fill = lit ? role.lightColor : '#475569';
  const accent = lit ? '#f8fafc' : '#94a3b8';

  if (role.id === 'economic-buyer') {
    return (
      <svg viewBox="0 0 64 38" fill="none" className={styles.fishSvg} aria-hidden="true">
        <path
          d="M12 19C12 10 25 5 39 7C47 8 53 13 57 19C53 25 47 30 39 31C25 33 12 28 12 19Z"
          fill={fill}
        />
        <path d="M13 19L3 10V28L13 19Z" fill={fill} opacity="0.86" />
        <circle cx="46" cy="17" r="2.2" fill={accent} />
      </svg>
    );
  }

  if (role.id === 'technical-evaluator') {
    return (
      <svg viewBox="0 0 64 38" fill="none" className={styles.fishSvg} aria-hidden="true">
        <path d="M14 19L32 8L58 19L32 30L14 19Z" fill={fill} />
        <path d="M15 19L4 12L8 19L4 26L15 19Z" fill={fill} opacity="0.85" />
        <circle cx="46" cy="19" r="2" fill={accent} />
      </svg>
    );
  }

  if (role.id === 'champion') {
    return (
      <svg viewBox="0 0 64 38" fill="none" className={styles.fishSvg} aria-hidden="true">
        <path d="M15 19C19 10 35 8 57 19C35 30 19 28 15 19Z" fill={fill} />
        <path d="M27 11L35 4L38 12" fill={fill} opacity="0.9" />
        <path d="M16 19L4 11L9 19L4 27L16 19Z" fill={fill} opacity="0.82" />
        <circle cx="47" cy="18.5" r="2" fill={accent} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 38" fill="none" className={styles.fishSvg} aria-hidden="true">
      <rect x="16" y="10" width="38" height="18" rx="9" fill={fill} />
      <path d="M16 19L5 11V27L16 19Z" fill={fill} opacity="0.85" />
      <circle cx="46" cy="18" r="2" fill={accent} />
    </svg>
  );
}

/**
 * Interactive Buying Group Marketing & Programmatic ABM hero scene:
 * one school made of distinct fish shapes representing buying-committee roles,
 * reached by role-colored light before turning together. Selecting any role
 * reveals the tailored message it receives.
 */
export function AbmSchoolScene() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<CommitteeFishRole['id']>('economic-buyer');
  const [litCount, setLitCount] = useState<number>(COMMITTEE_ROLES.length);
  const [schoolTurned, setSchoolTurned] = useState<boolean>(true);

  useEffect(() => {
    if (reducedMotion) {
      setLitCount(COMMITTEE_ROLES.length);
      setSchoolTurned(true);
      return;
    }

    let step = 1;
    setLitCount(1);
    setSchoolTurned(false);

    const timer = window.setInterval(() => {
      step = (step + 1) % 6;
      if (step === 0) {
        step = 1;
      }
      if (step <= COMMITTEE_ROLES.length) {
        setLitCount(step);
        setSchoolTurned(false);
      } else {
        setLitCount(COMMITTEE_ROLES.length);
        setSchoolTurned(true);
      }
    }, 1150);

    return () => {
      window.clearInterval(timer);
    };
  }, [reducedMotion]);

  const activeRole =
    COMMITTEE_ROLES.find((role) => role.id === selectedId) ?? COMMITTEE_ROLES[0]!;

  return (
    <figure
      id="abm-buying-group-map"
      className={styles.sceneCard}
      aria-label="A school of four differently shaped fish representing buying committee roles, lit by distinct colored beams before turning together"
      data-testid="abm-school-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Buying Committee School</span>
        <span className={styles.barHint}>
          {schoolTurned
            ? 'All Roles Lit · School Turning Together'
            : 'Illuminating Each Role'}
        </span>
      </div>

      <div className={styles.schoolStage}>
        <div className={styles.schoolCanvas}>
          <div
            className={`${styles.schoolFormation} ${
              schoolTurned ? styles.schoolFormationTurned : ''
            }`}
          >
            {COMMITTEE_ROLES.map((role, idx) => {
              const isLit = idx < litCount || role.id === selectedId;
              const isSelected = role.id === selectedId;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedId(role.id)}
                  aria-pressed={isSelected}
                  data-testid={`abm-role-${role.id}`}
                  className={`${styles.fishButton} ${
                    isLit ? styles.fishButtonActive : ''
                  } ${isSelected ? styles.fishButtonSelected : ''}`}
                  style={isSelected ? { borderColor: role.lightColor } : undefined}
                >
                  <span
                    aria-hidden="true"
                    className={`${styles.lightBeam} ${isLit ? styles.lightBeamLit : ''}`}
                    style={{ background: role.beamGradient }}
                  />
                  <FishShapeSvg role={role} lit={isLit} />
                  <span className={styles.fishRoleLabel}>{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={activeRole.id}
          className={styles.messageCard}
          data-testid="abm-role-message"
          role="region"
          aria-label={`${activeRole.label} role message`}
        >
          <div className={styles.messageHeader}>
            <strong
              className={styles.messageRole}
              style={{ color: activeRole.lightColor }}
            >
              {activeRole.label}
            </strong>
            <span className={styles.messageChannel}>{activeRole.channel}</span>
          </div>
          <p className={styles.messageText}>{activeRole.message}</p>
        </div>
      </div>
    </figure>
  );
}
