'use client';

import { useState } from 'react';
import { CareersFaqSection } from './CareersFaqSection';
import { CareersHeroSection } from './CareersHeroSection';
import { LifeAtDemandFlowSection } from './LifeAtDemandFlowSection';
import { OpenPositionsSection } from './OpenPositionsSection';
import { WhyWorkWithUsSection } from './WhyWorkWithUsSection';
import type { CareerDepartment, JobOpening } from './careers.data';

function scrollToElement(id: string) {
  if (typeof document === 'undefined') return;
  const target = document.getElementById(id);
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function CareersExperience() {
  const [selectedDepartment, setSelectedDepartment] = useState<'All' | CareerDepartment>(
    'All',
  );
  const [appliedPosition, setAppliedPosition] = useState('');
  const [appliedDepartment, setAppliedDepartment] = useState('');
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);

  const handleApplyForPosition = (job: JobOpening) => {
    setAppliedPosition(job.title);
    setAppliedDepartment(job.department);
    setIsApplicationOpen(true);
    setTimeout(() => scrollToElement('application-form'), 40);
  };

  return (
    <>
      <CareersHeroSection
        onExploreOpportunities={() => scrollToElement('open-positions')}
      />
      <OpenPositionsSection
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        selectedPosition={appliedPosition}
        appliedDepartment={appliedDepartment}
        isApplicationOpen={isApplicationOpen}
        onApplyForPosition={handleApplyForPosition}
        onCloseApplication={() => setIsApplicationOpen(false)}
      />
      <LifeAtDemandFlowSection />
      <WhyWorkWithUsSection />
      <CareersFaqSection onApplyClick={() => scrollToElement('open-positions')} />
    </>
  );
}
