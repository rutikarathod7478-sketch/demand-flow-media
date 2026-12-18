'use client';

import { MotionConfig, motion } from 'motion/react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { HomeIqaSectionBackdrop } from './HomeIqaSectionBackdrop';
import styles from './ServicesSection.module.css';

type ServiceId =
  | 'abm'
  | 'email-marketing'
  | 'content-syndication'
  | 'b2b-lead-generation'
  | 'demand-generation'
  | 'lead-nurturing';

interface ServiceItem {
  id: ServiceId;
  stampLabel: string;
  tiltClass: string;
  title: string;
  description: string;
  icon: ReactNode;
}

const SERVICES_MAP: Record<ServiceId, ServiceItem> = {
  abm: {
    id: 'abm',
    stampLabel: 'IQA & Intent',
    tiltClass: styles.tiltNegThree ?? '',
    title: 'IQA Identification & Intent Mapping',
    description:
      'We define Intent-Qualified Accounts (IQAs) beyond traditional MQLs by monitoring intent signals across the whole buying group, not just who filled out a form. Pricing page visits, competitor comparisons, tech stack changes, and hiring surges show us which accounts are in-market, and every IQA is checked against your ICP and buying committee before it reaches sales.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="12" cy="12" r="3.5" stroke="#06b6d4" strokeWidth="1.9" />
        <path
          d="M12 2V5M12 19V22M2 12H5M19 12H22"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  'email-marketing': {
    id: 'email-marketing',
    stampLabel: 'Buying Group ABM',
    tiltClass: styles.tiltPosTwo ?? '',
    title: 'Buying Group Marketing + Programmatic ABM',
    description:
      'We build Buying Group Marketing (BGM) beyond traditional ABM by engaging every role in the buying committee, not just the account name on a target list. We map the economic buyer, technical evaluators, champions, and blockers, then reach each of them through programmatic ABM across display, LinkedIn, retargeting, and native, with messaging built for their role. That covers 100 to 1,000 accounts without adding SDR headcount.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path
          d="M4.5 7.5L12 13L19.5 7.5"
          stroke="#06b6d4"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'content-syndication': {
    id: 'content-syndication',
    stampLabel: 'Signal Outbound',
    tiltClass: styles.tiltNegTwo ?? '',
    title: 'Signal-Based Outbound & Executive Appointment Setting',
    description:
      'We run Signal-Based Outbound beyond traditional telemarketing by reaching out only when layered signals show an account is ready, such as funding, hiring, tech stack shifts, and leadership changes, not off a static list and a generic sequence. When several signals line up with your ICP, we book meetings with the decision-makers who have a current problem you solve.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 19V5C6 3.9 6.9 3 8 3H16L19 6V19C19 20.1 18.1 21 17 21H8C6.9 21 6 20.1 6 19Z"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path
          d="M9.5 11H15.5M9.5 15H13.5"
          stroke="#06b6d4"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  'b2b-lead-generation': {
    id: 'b2b-lead-generation',
    stampLabel: 'Buying Enrichment',
    tiltClass: styles.tiltPosThree ?? '',
    title: 'Verified Prospect Data & Buying Group Enrichment',
    description:
      'We deliver Buying Group Enrichment beyond traditional list buying by verifying the whole committee on first-party data, not just appending a name and an email to an account. Multi-pass direct-dial and email verification means every record carries a working contact, a role classification, and the intent context behind it.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 5H20L14 12.5V18L10 20V12.5L4 5Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'demand-generation': {
    id: 'demand-generation',
    stampLabel: 'PQL Capture',
    tiltClass: styles.tiltNegOne ?? '',
    title: 'PQL Capture for Product-Led Motions',
    description:
      'We capture Product-Qualified Leads (PQLs) beyond traditional content syndication by tracking what users actually do in your product, not just who downloaded an asset. We flag users who hit activation milestones, invite teammates, or try premium features, layer that on top of intent data, and route them to sales with the usage context attached.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 17L9.5 11.5L13.5 15L20 7.5"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 7.5H20V12"
          stroke="#06b6d4"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'lead-nurturing': {
    id: 'lead-nurturing',
    stampLabel: 'SAL Handoff',
    tiltClass: styles.tiltPosTwo ?? '',
    title: 'SAL Handoff & CRM Pipeline Delivery',
    description:
      'We run SAL handoff beyond the traditional MQL-to-SQL handoff by agreeing on Sales Accepted Lead (SAL) criteria with your sales team up front, not after leads have already stalled. Every IQA, PQL, and signal-qualified account goes into your CRM through one delivery path, with the signal source and buying group context attached, so there are no black holes between marketing and sales.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="12" cy="12" r="2.5" stroke="#06b6d4" strokeWidth="1.9" />
        <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M7.8 16.2L10.2 13.8M13.8 10.2L16.2 7.8"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
};

const INITIAL_SLOTS: readonly (ServiceId | null)[] = [
  'abm',
  'email-marketing',
  'content-syndication',
  'b2b-lead-generation',
  'demand-generation',
  'lead-nurturing',
];

interface DropConnectorDesign {
  readonly id: string;
  readonly pathD: string;
  readonly arrowPoints: string;
  readonly dashArray: string;
}

const CONNECTOR_VARIANTS: readonly DropConnectorDesign[] = [
  {
    id: 'wave-s-right',
    pathD: 'M 44 2 C 88 22, 90 48, 56 62 C 26 74, 30 96, 60 112',
    arrowPoints: '60,119 55.5,109 60,111.5 64.5,109',
    dashArray: '4 6',
  },
  {
    id: 'wave-s-left',
    pathD: 'M 76 2 C 32 22, 30 48, 64 62 C 94 74, 90 96, 60 112',
    arrowPoints: '60,119 55.5,109 60,111.5 64.5,109',
    dashArray: '5 5',
  },
  {
    id: 'wave-double-arc',
    pathD: 'M 48 2 C 80 20, 36 44, 62 62 C 86 78, 44 96, 60 112',
    arrowPoints: '60,119 55.5,109 60,111.5 64.5,109',
    dashArray: '3.5 6.5',
  },
  {
    id: 'wave-wide-crescent',
    pathD: 'M 70 2 C 28 28, 28 78, 60 112',
    arrowPoints: '60,119 55,109.5 59.5,111.5 64.5,108.5',
    dashArray: '4 6',
  },
  {
    id: 'wave-deep-s',
    pathD: 'M 50 2 C 98 26, 86 58, 54 70 C 32 78, 42 98, 60 112',
    arrowPoints: '60,119 55.5,109 60,111.5 64.5,109',
    dashArray: '5 5',
  },
  {
    id: 'wave-tilted-glide',
    pathD: 'M 84 2 C 56 24, 90 48, 56 66 C 34 78, 44 98, 60 112',
    arrowPoints: '60,119 55.5,109 60,111.5 64.5,109',
    dashArray: '3.5 6.5',
  },
] as const;

export function ServicesSection() {
  const [slots, setSlots] = useState<(ServiceId | null)[]>([...INITIAL_SLOTS]);
  const [revealedIds, setRevealedIds] = useState<ServiceId[]>([]);
  const [draggedFromIndex, setDraggedFromIndex] = useState<number | null>(null);
  const [activeHoverIndex, setActiveHoverIndex] = useState<number | null>(null);
  const [selectedMoveIndex, setSelectedMoveIndex] = useState<number | null>(null);

  const handleDropIntoSlot = (fromIndex: number, toIndex: number) => {
    const movedServiceId = slots[fromIndex] ?? null;
    if (!movedServiceId) return;

    if (fromIndex !== toIndex) {
      setSlots((prev) => {
        const next = [...prev];
        const targetContent = next[toIndex] ?? null;
        next[toIndex] = movedServiceId;
        next[fromIndex] = targetContent;
        return next;
      });
    }

    setRevealedIds((prev) =>
      prev.includes(movedServiceId) ? prev : [...prev, movedServiceId],
    );
  };

  const handleResetBoard = () => {
    setSlots([...INITIAL_SLOTS]);
    setRevealedIds([]);
    setSelectedMoveIndex(null);
    setDraggedFromIndex(null);
    setActiveHoverIndex(null);
  };

  const hasInteractions =
    revealedIds.length > 0 || slots.some((val, idx) => val !== INITIAL_SLOTS[idx]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.servicesSection}
        aria-labelledby="services-heading"
        data-testid="services-section"
      >
        <HomeIqaSectionBackdrop variant="waveB" />
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <div className={styles.headerText}>
              <p className={styles.kicker}>Services</p>
              <h2 id="services-heading" className={styles.heading}>
                Six Ways We Build Pipeline. One Signal.
              </h2>
              <p className={styles.subtitle}>Drag and explore</p>
            </div>

            <div className={styles.headerActions}>
              {hasInteractions ? (
                <button
                  type="button"
                  onClick={handleResetBoard}
                  className={styles.resetBtn}
                  data-testid="services-reset-board"
                >
                  Reset Board
                </button>
              ) : null}

              <Link href="/services" className={styles.exploreCta}>
                <span>Explore All Services</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12H19M13 6L19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>

          <div
            className={styles.stickerBoard}
            data-testid="services-sticker-grid"
            role="region"
            aria-label="Interactive B2B Services Board"
          >
            {slots.map((serviceId, slotIndex) => {
              const service = serviceId ? SERVICES_MAP[serviceId] : null;
              const isRevealed = service ? revealedIds.includes(service.id) : false;
              const isDropTarget = activeHoverIndex === slotIndex;
              const isSelected = selectedMoveIndex === slotIndex;

              return (
                <div
                  key={`slot-${slotIndex}`}
                  className={`${styles.gridCell} ${
                    isDropTarget ? styles.gridCellDropTarget : ''
                  }`}
                  data-testid={`service-grid-cell-${slotIndex}`}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setActiveHoverIndex(slotIndex);
                  }}
                  onDragLeave={() => {
                    if (activeHoverIndex === slotIndex) {
                      setActiveHoverIndex(null);
                    }
                  }}
                  onDrop={(event) => {
                    event.preventDefault();
                    setActiveHoverIndex(null);
                    if (draggedFromIndex !== null) {
                      handleDropIntoSlot(draggedFromIndex, slotIndex);
                      setDraggedFromIndex(null);
                    }
                  }}
                >
                  {service ? (
                    isRevealed ? (
                      <article
                        className={styles.revealedCard}
                        data-testid={`service-sticker-${service.id}`}
                        draggable
                        onDragStart={() => {
                          setDraggedFromIndex(slotIndex);
                          setSelectedMoveIndex(null);
                        }}
                        onDragEnd={() => {
                          setDraggedFromIndex(null);
                          setActiveHoverIndex(null);
                        }}
                      >
                        <motion.div
                          className={styles.revealedMotionInner}
                          initial={{ opacity: 0, scale: 0.96, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ duration: 0.28, ease: 'easeOut' }}
                          data-testid={`service-details-${service.id}`}
                        >
                          <div className={styles.revealedBadgeRow}>
                            <div
                              className={`${styles.dieCutSticker} ${service.tiltClass}`}
                            >
                              <span className={styles.stickerIcon}>{service.icon}</span>
                              <span className={styles.stickerStamp}>
                                {service.stampLabel}
                              </span>
                            </div>
                          </div>

                          <div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDesc}>{service.description}</p>
                          </div>

                          <Link
                            href={`/services#${service.id}`}
                            className={styles.cardLink}
                          >
                            <span>Learn more</span>
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M5 12H19M13 6L19 12L13 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Link>
                        </motion.div>
                      </article>
                    ) : (
                      <div className={styles.unrevealedSplit}>
                        <button
                          type="button"
                          draggable
                          className={`${styles.stickerDraggable} ${
                            isSelected ? styles.stickerSelected : ''
                          }`}
                          data-testid={`service-sticker-${service.id}`}
                          aria-label={`${service.stampLabel} — drag or click then select Drop It Here`}
                          onDragStart={() => {
                            setDraggedFromIndex(slotIndex);
                            setSelectedMoveIndex(null);
                          }}
                          onDragEnd={() => {
                            setDraggedFromIndex(null);
                            setActiveHoverIndex(null);
                          }}
                          onClick={() => {
                            setSelectedMoveIndex(isSelected ? null : slotIndex);
                          }}
                        >
                          <span
                            className={`${styles.dieCutSticker} ${service.tiltClass}`}
                          >
                            <span className={styles.stickerIcon}>{service.icon}</span>
                            <span className={styles.stickerStamp}>
                              {service.stampLabel}
                            </span>
                          </span>
                        </button>

                        <div
                          className={`${styles.dropConnectorWrap} ${
                            isSelected ? styles.dropConnectorActive : ''
                          }`}
                          data-testid={`service-drop-connector-${slotIndex}`}
                          data-connector-variant={CONNECTOR_VARIANTS[slotIndex]?.id}
                          aria-hidden="true"
                        >
                          <svg
                            viewBox="0 0 120 124"
                            fill="none"
                            preserveAspectRatio="none"
                            className={styles.dropConnectorSvg}
                          >
                            <path
                              d={CONNECTOR_VARIANTS[slotIndex]?.pathD}
                              className={styles.dropConnectorPath}
                              strokeDasharray={CONNECTOR_VARIANTS[slotIndex]?.dashArray}
                              strokeWidth="1.75"
                              strokeLinecap="round"
                            />
                            <polygon
                              points={CONNECTOR_VARIANTS[slotIndex]?.arrowPoints}
                              className={styles.dropConnectorArrow}
                            />
                          </svg>
                        </div>

                        <button
                          type="button"
                          className={`${styles.dropZoneBtn} ${
                            slotIndex % 2 === 1 ? styles.dropZoneRightTilt : ''
                          } ${selectedMoveIndex !== null ? styles.dropZoneBtnArmed : ''}`}
                          data-testid={`drop-target-slot-${slotIndex}`}
                          onClick={() => {
                            const sourceIdx = selectedMoveIndex ?? slotIndex;
                            handleDropIntoSlot(sourceIdx, slotIndex);
                            setSelectedMoveIndex(null);
                          }}
                        >
                          Drop It Here
                        </button>
                      </div>
                    )
                  ) : (
                    <div className={styles.emptySlotInteractive}>
                      <button
                        type="button"
                        onClick={() => {
                          if (selectedMoveIndex !== null) {
                            handleDropIntoSlot(selectedMoveIndex, slotIndex);
                            setSelectedMoveIndex(null);
                          }
                        }}
                        className={`${styles.dropZoneBtn} ${
                          selectedMoveIndex !== null ? styles.dropZoneBtnArmed : ''
                        }`}
                        data-testid={`drop-target-slot-${slotIndex}`}
                      >
                        Drop It Here
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
