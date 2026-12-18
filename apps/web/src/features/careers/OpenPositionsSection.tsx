'use client';

import { useMemo, useState } from 'react';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
<<<<<<< HEAD
import { usePublicCms } from '@/lib/cms/usePublicCms';
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
import { ApplicationFormSection } from './ApplicationFormSection';
import {
  CAREER_DEPARTMENTS,
  EMPLOYMENT_TYPES,
  SAMPLE_JOB_OPENINGS,
  WORK_LOCATIONS,
  type CareerDepartment,
  type EmploymentType,
  type JobOpening,
  type WorkLocation,
} from './careers.data';
import styles from './OpenPositionsSection.module.css';

export interface OpenPositionsSectionProps {
  selectedDepartment: 'All' | CareerDepartment;
  onDepartmentChange: (value: 'All' | CareerDepartment) => void;
  selectedPosition: string;
  appliedDepartment: string;
  isApplicationOpen: boolean;
  onApplyForPosition: (job: JobOpening) => void;
  onCloseApplication: () => void;
}

export function OpenPositionsSection({
  selectedDepartment,
  onDepartmentChange,
  selectedPosition,
  appliedDepartment,
  isApplicationOpen,
  onApplyForPosition,
  onCloseApplication,
}: OpenPositionsSectionProps) {
<<<<<<< HEAD
  const cms = usePublicCms();
  const activeJobs = cms?.careerPositions ?? SAMPLE_JOB_OPENINGS;
=======
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
  const [selectedJobType, setSelectedJobType] = useState<'All' | EmploymentType>('All');
  const [selectedLocation, setSelectedLocation] = useState<'All' | WorkLocation>('All');
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  const filteredJobs = useMemo(() => {
<<<<<<< HEAD
    return activeJobs.filter((job) => {
=======
    return SAMPLE_JOB_OPENINGS.filter((job) => {
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
      if (selectedDepartment !== 'All' && job.department !== selectedDepartment) {
        return false;
      }
      if (selectedJobType !== 'All' && job.employmentType !== selectedJobType) {
        return false;
      }
      if (selectedLocation !== 'All' && job.location !== selectedLocation) {
        return false;
      }
      return true;
    });
<<<<<<< HEAD
  }, [activeJobs, selectedDepartment, selectedJobType, selectedLocation]);
=======
  }, [selectedDepartment, selectedJobType, selectedLocation]);
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78

  const handleResetFilters = () => {
    onDepartmentChange('All');
    setSelectedJobType('All');
    setSelectedLocation('All');
  };

  return (
    <section
      id="open-positions"
      className={styles.positionsSection}
      aria-labelledby="open-positions-heading"
      data-testid="open-positions-section"
    >
<<<<<<< HEAD
      <HomeIqaSectionBackdrop
        variant="waveB"
        flipX
        testId="careers-iqa-backdrop-positions"
      />
=======
      <HomeIqaSectionBackdrop variant="waveB" flipX testId="careers-iqa-backdrop-positions" />
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div>
            <p className={styles.kicker}>Open Positions</p>
            <h2 id="open-positions-heading" className={styles.heading}>
              Current Career Opportunities
            </h2>
          </div>

          <span className={styles.sampleBanner}>
            Filter by department, role type, or location — click Apply Now to submit
            directly
          </span>
        </div>

        <div className={styles.filtersCard} aria-label="Filter open positions">
          <div className={styles.filterField}>
            <label htmlFor="filter-department" className={styles.filterLabel}>
              Department
            </label>
            <select
              id="filter-department"
              value={selectedDepartment}
              onChange={(event) =>
                onDepartmentChange(event.target.value as 'All' | CareerDepartment)
              }
              className={styles.filterSelect}
              data-testid="careers-filter-department"
            >
              <option value="All">All Departments</option>
              {CAREER_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.filterField}>
            <label htmlFor="filter-job-type" className={styles.filterLabel}>
              Job Type
            </label>
            <select
              id="filter-job-type"
              value={selectedJobType}
              onChange={(event) =>
                setSelectedJobType(event.target.value as 'All' | EmploymentType)
              }
              className={styles.filterSelect}
              data-testid="careers-filter-type"
            >
              <option value="All">All Types</option>
              {EMPLOYMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.filterField}>
            <label htmlFor="filter-location" className={styles.filterLabel}>
              Location
            </label>
            <select
              id="filter-location"
              value={selectedLocation}
              onChange={(event) =>
                setSelectedLocation(event.target.value as 'All' | WorkLocation)
              }
              className={styles.filterSelect}
              data-testid="careers-filter-location"
            >
              <option value="All">All Locations</option>
              {WORK_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleResetFilters}
            className={styles.resetFiltersBtn}
            data-testid="careers-clear-filters"
          >
            Reset Filters
          </button>
        </div>

        {filteredJobs.length === 0 ? (
          <div className={styles.emptyState} data-testid="careers-empty-positions">
            <h3 className={styles.emptyTitle}>
              No current openings match your selection
            </h3>
            <p className={styles.emptyCopy}>
              Try clearing your filters or submit a general candidate profile using the
              application form below so our hiring team can keep you in mind.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className={styles.emptyResetBtn}
              data-testid="careers-empty-reset"
            >
              Show All Sample Roles
            </button>
          </div>
        ) : (
          <div className={styles.jobsList} data-testid="careers-jobs-list">
            {filteredJobs.map((job) => {
              const isExpanded = expandedJobId === job.id;
              return (
                <article
                  key={job.id}
                  className={styles.jobCard}
                  data-testid={`job-card-${job.id}`}
                >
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

                  {isExpanded ? (
                    <div className={styles.detailsPanel}>
                      <div>
                        <p className={styles.detailHeading}>Key Responsibilities</p>
                        <ul className={styles.detailList}>
                          {job.responsibilities.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className={styles.detailHeading}>Qualifications</p>
                        <ul className={styles.detailList}>
                          {job.qualifications.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : null}

                  <div className={styles.actionsRow}>
                    <button
                      type="button"
                      onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                      aria-expanded={isExpanded}
                      className={styles.detailsBtn}
                      data-testid={`job-details-toggle-${job.id}`}
                    >
                      {isExpanded ? 'Hide Details' : 'View Details'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onApplyForPosition(job)}
                      className={styles.applyBtn}
                      data-testid={`job-apply-btn-${job.id}`}
                    >
                      Apply Now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {isApplicationOpen ? (
          <ApplicationFormSection
            embedded
            selectedPosition={selectedPosition}
            selectedDepartment={appliedDepartment}
            onClose={onCloseApplication}
          />
        ) : null}
      </div>
    </section>
  );
}
