'use client';

import { JOB_CATEGORY_SUMMARIES, type CareerDepartment } from './careers.data';
import styles from './JobCategoriesSection.module.css';

export interface JobCategoriesSectionProps {
  activeDepartment: 'All' | CareerDepartment;
  onSelectCategory: (department: CareerDepartment) => void;
}

export function JobCategoriesSection({
  activeDepartment,
  onSelectCategory,
}: JobCategoriesSectionProps) {
  return (
    <section
      className={styles.categoriesSection}
      aria-labelledby="job-categories-heading"
      data-testid="job-categories-section"
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.kicker}>Job Categories</p>
          <h2 id="job-categories-heading" className={styles.heading}>
            Explore Career Teams &amp; Disciplines
          </h2>
          <p className={styles.subtitle}>
            Select any department below to filter open roles across our core capabilities.
          </p>
        </div>

        <div className={styles.grid}>
          {JOB_CATEGORY_SUMMARIES.map((cat) => {
            const isSelected = activeDepartment === cat.department;
            return (
              <button
                key={cat.department}
                type="button"
                onClick={() => onSelectCategory(cat.department)}
                aria-pressed={isSelected}
                className={`${styles.categoryBtn} ${
                  isSelected ? styles.categoryBtnActive : ''
                }`}
                data-testid={`job-category-card-${cat.department}`}
              >
                <span className={styles.tagline}>{cat.tagline}</span>
                <h3 className={styles.deptName}>{cat.department}</h3>
                <p className={styles.focusAreas}>{cat.focusAreas}</p>
                <span className={styles.filterHint}>Filter roles &rarr;</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
