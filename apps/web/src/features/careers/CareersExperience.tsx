'use client';

import { ApplicationFormSection } from './ApplicationFormSection';
import { CareersFaqSection } from './CareersFaqSection';
import { CareersFinalCtaSection } from './CareersFinalCtaSection';
import { CareersHeroSection } from './CareersHeroSection';
import { HiringProcessSection } from './HiringProcessSection';
import { JobCategoriesSection } from './JobCategoriesSection';
import { OpenPositionsSection } from './OpenPositionsSection';
import { WhatWeLookForSection } from './WhatWeLookForSection';
import { WhyWorkWithUsSection } from './WhyWorkWithUsSection';

function scrollToElement(id: string) {
  if (typeof document === 'undefined') return;
  const target = document.getElementById(id);
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function CareersExperience() {
  return (
    <>
      <CareersHeroSection onSeeHowWeWork={() => scrollToElement('how-we-hire')} />
      <WhyWorkWithUsSection />
      <JobCategoriesSection />
      <OpenPositionsSection />
      <ApplicationFormSection selectedPosition="" selectedDepartment="" />
      <HiringProcessSection />
      <WhatWeLookForSection />
      <CareersFinalCtaSection />
      <CareersFaqSection />
    </>
  );
}
