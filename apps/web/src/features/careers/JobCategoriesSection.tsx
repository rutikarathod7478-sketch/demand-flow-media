'use client';

import { MotionConfig, motion } from 'motion/react';
import { HIRING_AREAS } from './careers.data';
import styles from './JobCategoriesSection.module.css';

export function JobCategoriesSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.categoriesSection}
        aria-labelledby="where-we-hire-heading"
        data-testid="where-we-hire-section"
      >
        <div className={styles.inner}>
          <div className={styles.header}>
            <p className={styles.kicker}>Where we hire</p>
            <h2 id="where-we-hire-heading" className={styles.heading}>
              Where we hire
            </h2>
          </div>

          <div className={styles.grid}>
            {HIRING_AREAS.map((area, idx) => (
              <motion.article
                key={area.id}
                className={styles.categoryBtn}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
              >
                <h3 className={styles.deptName}>{area.title}</h3>
                <p className={styles.focusAreas}>{area.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
