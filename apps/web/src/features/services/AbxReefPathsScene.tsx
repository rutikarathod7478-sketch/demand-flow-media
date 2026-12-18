'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './AbxReefPathsScene.module.css';

interface AbxRolePath {
  readonly id: 'economic-buyer' | 'evaluator' | 'champion';
  readonly label: string;
  readonly color: string;
  readonly svgPath: string;
  readonly points: readonly { readonly x: number; readonly y: number }[];
  readonly stops: readonly string[];
}

const ABX_ROLE_PATHS: readonly AbxRolePath[] = [
  {
    id: 'economic-buyer',
    label: 'Economic Buyer',
    color: '#fbbf24',
    svgPath: 'M 40 36 C 120 18, 210 38, 294 90',
    points: [
      { x: 40, y: 36 },
      { x: 126, y: 27 },
      { x: 215, y: 48 },
      { x: 294, y: 90 },
    ],
    stops: [
      'Account Story Ad',
      'Executive Role Hub',
      'Payback Case Study',
      'Shared Clearing',
    ],
  },
  {
    id: 'evaluator',
    label: 'Technical Evaluator',
    color: '#38bdf8',
    svgPath: 'M 40 90 C 125 90, 210 90, 294 90',
    points: [
      { x: 40, y: 90 },
      { x: 126, y: 90 },
      { x: 212, y: 90 },
      { x: 294, y: 90 },
    ],
    stops: ['Problem Guide', 'Evaluator Hub', 'Integration Brief', 'Shared Clearing'],
  },
  {
    id: 'champion',
    label: 'Champion',
    color: '#2dd4bf',
    svgPath: 'M 40 144 C 120 162, 210 142, 294 90',
    points: [
      { x: 40, y: 144 },
      { x: 126, y: 153 },
      { x: 215, y: 132 },
      { x: 294, y: 90 },
    ],
    stops: ['Peer Proof', 'Role Content Kit', 'Follow-Up Guide', 'Shared Clearing'],
  },
];

/**
 * Interactive ABX hero scene: a lit reef with distinct role routes that converge
 * into one clearing. Each fish illuminates its own route as it travels; choosing
 * any role follows that stakeholder's path.
 */
export function AbxReefPathsScene() {
  const reducedMotion = useReducedMotion();
  const [selectedRoleId, setSelectedRoleId] =
    useState<AbxRolePath['id']>('economic-buyer');
  const [stepIndex, setStepIndex] = useState<number>(3);

  useEffect(() => {
    if (reducedMotion) {
      setStepIndex(3);
      return;
    }

    setStepIndex(0);
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % 4);
    }, 1200);

    return () => {
      window.clearInterval(timer);
    };
  }, [reducedMotion, selectedRoleId]);

  const activeRole =
    ABX_ROLE_PATHS.find((role) => role.id === selectedRoleId) ?? ABX_ROLE_PATHS[0]!;
  const currentPos = activeRole.points[stepIndex] ?? activeRole.points[3]!;

  return (
    <figure
      id="abx-role-journey"
      className={styles.sceneCard}
      aria-label="A lit reef with separate routes for each buying role converging into a shared clearing"
      data-testid="abx-reef-paths-scene"
    >
      <div className={styles.topBar}>
        <span className={styles.barLabel}>Lit Reef · Role Journeys</span>
        <span className={styles.barHint}>All Routes → Same Clearing</span>
      </div>

      <div className={styles.reefStage}>
        <div className={styles.roleTabs} role="group" aria-label="Choose a buying role">
          {ABX_ROLE_PATHS.map((role) => {
            const isSelected = role.id === selectedRoleId;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRoleId(role.id)}
                aria-pressed={isSelected}
                data-testid={`abx-path-${role.id}`}
                className={`${styles.roleTab} ${isSelected ? styles.roleTabActive : ''}`}
                style={isSelected ? { borderColor: role.color } : undefined}
              >
                {role.label}
              </button>
            );
          })}
        </div>

        <div className={styles.mapCanvas}>
          <svg
            viewBox="0 0 360 180"
            className={styles.reefSvg}
            role="img"
            aria-label={`${activeRole.label} path through the reef into the shared clearing`}
          >
            {/* Reef floor and shared clearing */}
            <circle
              cx="300"
              cy="90"
              r="34"
              fill="rgba(45, 212, 191, 0.16)"
              stroke="rgba(94, 234, 212, 0.55)"
              strokeWidth="1.5"
            />
            <text
              x="300"
              y="93"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="9"
              fontWeight="700"
            >
              Clearing
            </text>

            {/* All reef paths */}
            {ABX_ROLE_PATHS.map((role) => {
              const isSelected = role.id === selectedRoleId;
              return (
                <g key={role.id}>
                  <path
                    d={role.svgPath}
                    fill="none"
                    stroke={isSelected ? role.color : 'rgba(148, 163, 184, 0.28)'}
                    strokeWidth={isSelected ? 3 : 1.5}
                    className={isSelected ? styles.litRouteGlow : undefined}
                  />
                  {role.points.slice(0, 3).map((pt, idx) => (
                    <circle
                      key={`${role.id}-${idx}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected && idx <= stepIndex ? 4.5 : 3}
                      fill={
                        isSelected && idx <= stepIndex
                          ? role.color
                          : 'rgba(148, 163, 184, 0.4)'
                      }
                    />
                  ))}
                </g>
              );
            })}

            {/* Fish moving along the selected route */}
            <g
              className={styles.fishGlide}
              style={{
                transform: `translate(${currentPos.x}px, ${currentPos.y}px)`,
              }}
            >
              <path d="M-10 0C-5 -6 5 -6 12 0C5 6 -5 6 -10 0Z" fill={activeRole.color} />
              <path d="M-9 0L-16 -5V5L-9 0Z" fill={activeRole.color} opacity="0.85" />
              <circle cx="6" cy="-1" r="1.3" fill="#041022" />
            </g>
          </svg>
        </div>

        <div
          key={activeRole.id}
          className={styles.pathInspector}
          data-testid="abx-path-inspector"
          role="region"
          aria-label={`${activeRole.label} journey steps`}
        >
          <div className={styles.inspectorHeader}>
            <strong className={styles.inspectorTitle} style={{ color: activeRole.color }}>
              {activeRole.label} Path
            </strong>
            <span className={styles.inspectorClearing}>Destination: Shared Clearing</span>
          </div>

          <div className={styles.routeStepsRow}>
            {activeRole.stops.map((stop, idx) => (
              <div
                key={stop}
                className={`${styles.routeStepPill} ${
                  idx <= stepIndex ? styles.routeStepActive : ''
                }`}
              >
                {idx + 1}. {stop}
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
