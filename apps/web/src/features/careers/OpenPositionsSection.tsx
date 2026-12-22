'use client';

import { useMemo } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { usePublicCms } from '@/lib/cms/usePublicCms';
import styles from './OpenPositionsSection.module.css';

const NO_ROLES_MESSAGE =
  'We have no open roles listed right now, but we read every application. Write to hr@demandflowmedia.com with your resume and a few lines on the work you want to do.';

export function OpenPositionsSection() {
  const cms = usePublicCms();
  const openRoles = useMemo(
    () =>
      (cms?.careerPositions ?? []).filter((job) => !job.isSampleVacancy),
    [cms?.careerPositions],
  );

  return (
    <section
      id="open-roles"
      className={styles.positionsSection}
      aria-labelledby="open-roles-heading"
      data-testid="open-positions-section"
    >
      <HomeIqaSectionBackdrop
        variant="waveB"
        flipX
        testId="careers-iqa-backdrop-positions"
      />
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div>
            <p className={styles.kicker}>Open roles</p>
            <h2 id="open-roles-heading" className={styles.heading}>
              Open roles
            </h2>
          </div>
        </div>

        <p className={styles.editorNote}>
          Editor note: list each open role here with title, team, location, type and a
          link to the full description.
        </p>

        {openRoles.length === 0 ? (
          <div className={styles.emptyState} data-testid="careers-empty-positions">
            <p className={styles.emptyCopy}>
              {NO_ROLES_MESSAGE.split('hr@demandflowmedia.com')[0]}
              <a href="mailto:hr@demandflowmedia.com">hr@demandflowmedia.com</a>
              {NO_ROLES_MESSAGE.split('hr@demandflowmedia.com')[1]}
            </p>
          </div>
        ) : (
          <div className={styles.jobsList} data-testid="careers-jobs-list">
            {openRoles.map((job) => (
              <article key={job.id} className={styles.jobCard}>
                <div className={styles.jobMetaBadges}>
                  <span className={styles.deptBadge}>{job.department}</span>
                  <span className={styles.metaTag}>{job.employmentType}</span>
                  <span className={styles.metaTag}>{job.location}</span>
                </div>
                <div>
                  <h3 className={styles.jobTitle}>{job.title}</h3>
                  <p className={styles.jobExperience}>{job.experience}</p>
                </div>
                <p className={styles.jobDesc}>{job.shortDescription}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
