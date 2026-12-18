export interface MqlHeroContent {
  readonly badge: string;
  readonly heading: string;
  readonly subheading: string;
  readonly primaryCta: string;
  readonly secondaryCta: string;
  readonly storySummary: readonly string[];
}

export interface MqlProblemContent {
  readonly pill: string;
  readonly heading: string;
  readonly description: string;
  readonly items: readonly string[];
}

export interface MqlEngineStage {
  readonly code: string;
  readonly title: string;
  readonly iconType: 'people' | 'target' | 'shield' | 'analytics';
}

export interface MqlWhatWeDoContent {
  readonly pill: string;
  readonly heading: string;
  readonly description: string;
  readonly stages: readonly MqlEngineStage[];
  readonly benefits: readonly string[];
  readonly appointmentLabel: string;
}

export interface MqlWhatYouGetContent {
  readonly pill: string;
  readonly heading: string;
  readonly description: string;
  readonly highlights: readonly string[];
}

export interface MqlKpiMetric {
  readonly valueNumber: number;
  readonly suffix: string;
  readonly decimals?: number;
  readonly label: string;
}

export interface MqlResultContent {
  readonly pill: string;
  readonly heading: string;
  readonly description: string;
  readonly kpis: readonly MqlKpiMetric[];
  readonly referenceNote: string;
}

export interface MqlMeasureContent {
  readonly pill: string;
  readonly heading: string;
  readonly description: string;
  readonly checklist: readonly string[];
  readonly qualityScore: number;
  readonly qualityLabel: string;
}

export interface MqlTestimonialSlide {
  readonly id: string;
  readonly quote: string;
  readonly name: string;
  readonly designation: string;
  readonly initials: string;
}

export interface MqlTestimonialsContent {
  readonly pill: string;
  readonly note: string;
  readonly slides: readonly MqlTestimonialSlide[];
}

export interface MqlCtaContent {
  readonly pill: string;
  readonly heading: string;
  readonly description: string;
  readonly buttonLabel: string;
}

export interface MqlFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface MqlFaqContent {
  readonly pill: string;
  readonly heading: string;
  readonly items: readonly MqlFaqItem[];
}

export const MQL_HERO_CONTENT: MqlHeroContent = {
  badge: 'MQL Services',
  heading: 'The Lead Qualification Journey',
  subheading: 'From Awareness to Appointment with Precision.',
  primaryCta: 'Explore Our Approach',
  secondaryCta: 'Watch Story',
  storySummary: [
    'We replace unfiltered form-fill volume with multi-stage intent and ICP screening.',
    'Every prospect advances cleanly through MQL -> HQL -> BANT -> SQL -> Qualified Appointment.',
    'Verified contacts and intent context sync directly into your CRM for sales readiness.',
  ],
};

export const MQL_PROBLEM_CONTENT: MqlProblemContent = {
  pill: '2. The Problem',
  heading: 'Too Many Unqualified Leads?',
  description:
    "In today's digital world, businesses face a flood of unqualified leads, wasting time and resources.",
  items: ['Low-quality leads', 'Leaky pipeline', 'Missed revenue opportunities'],
};

export const MQL_WHAT_WE_DO_CONTENT: MqlWhatWeDoContent = {
  pill: '3. What We Do',
  heading: 'Our MQL Qualification Engine',
  description:
    'A smart, data-driven approach to identify and nurture the right leads at every stage.',
  stages: [
    {
      code: 'MQL',
      title: 'MQL – Marketing Qualified Lead',
      iconType: 'people',
    },
    {
      code: 'HQL',
      title: 'HQL – Highly Qualified Lead',
      iconType: 'target',
    },
    {
      code: 'BANT',
      title: 'BANT – Budget, Authority, Need, Timeline',
      iconType: 'shield',
    },
    {
      code: 'SQL',
      title: 'SQL – Sales Qualified Lead',
      iconType: 'analytics',
    },
  ],
  benefits: ['Intent-based targeting', 'Multi-channel outreach', 'Smart qualification'],
  appointmentLabel: 'Appointment',
};

export const MQL_WHAT_YOU_GET_CONTENT: MqlWhatYouGetContent = {
  pill: '4. What You Get',
  heading: 'A Complete MQL Package',
  description: 'Get verified, high-intent leads with rich insights.',
  highlights: ['Verified MQLs', 'Detailed insights', 'Custom reports'],
};

export const MQL_RESULT_CONTENT: MqlResultContent = {
  pill: '5. The Result',
  heading: 'More Qualified Leads. More Revenue.',
  description: 'Turn your pipeline into real business growth.',
  kpis: [
    { valueNumber: 3.5, decimals: 1, suffix: 'x', label: 'More MQLs' },
    { valueNumber: 60, decimals: 0, suffix: '%', label: 'Higher Pipeline' },
    { valueNumber: 200, decimals: 0, suffix: '%', label: 'ROI' },
  ],
  referenceNote:
    'Visual reference figures illustrating benchmark outcomes; not an independently guaranteed return.',
};

export const MQL_MEASURE_CONTENT: MqlMeasureContent = {
  pill: '6. How We Measure',
  heading: 'Track Every Stage',
  description: 'Measure performance with precision and transparency.',
  checklist: ['MQL Volume', 'Conversion Rate', 'Cost per MQL', 'Pipeline Impact'],
  qualityScore: 92,
  qualityLabel: 'MQL Quality',
};

export const MQL_TESTIMONIAL_CONTENT: MqlTestimonialsContent = {
  pill: '7. One Testimonial',
  note: 'Sample testimonial shown while verified client feedback is finalized.',
  slides: [
    {
      id: 'alex-johnson',
      quote:
        'DemandFlow Media helped us achieve 3x more MQLs with high-quality leads. Their strategy is a game-changer!',
      name: 'Alex Johnson',
      designation: 'Head of Growth, TechCorp',
      initials: 'AJ',
    },
    {
      id: 'bant-velocity',
      quote:
        'Structured MQL-to-BANT qualification stopped sales teams from chasing mismatched contacts and accelerated enterprise discovery calls.',
      name: 'Maya Patel',
      designation: 'VP Revenue Operations (Sample)',
      initials: 'MP',
    },
    {
      id: 'multi-channel-roi',
      quote:
        'Having transparent reporting from MQL volume down to Cost per MQL made quarterly pipeline forecasting predictable.',
      name: 'Daniel Reed',
      designation: 'Director Demand Gen (Sample)',
      initials: 'DR',
    },
  ],
};

export const MQL_CTA_CONTENT: MqlCtaContent = {
  pill: '8. CTA',
  heading: 'Ready to Supercharge Your Pipeline?',
  description: "Let's turn more prospects into opportunities.",
  buttonLabel: 'Book a Meeting',
};

export const MQL_FAQ_CONTENT: MqlFaqContent = {
  pill: '9. FAQ',
  heading: 'Frequently Asked Questions',
  items: [
    {
      question: 'What is an MQL?',
      answer:
        'A Marketing Qualified Lead is an ICP-matched prospect who has shown active buying engagement and verified readiness criteria before advancing toward deeper HQL, BANT, and SQL stages.',
    },
    {
      question: 'How do you qualify leads?',
      answer:
        'We combine intent-based targeting, multi-channel engagement, and multi-pass contact verification before validating against your ICP, role seniority, and qualification criteria.',
    },
    {
      question: 'What industries do you work with?',
      answer:
        'We support B2B technology, enterprise SaaS, cybersecurity, cloud infrastructure, FinTech, telecom, and IT services teams selling to multi-stakeholder committees.',
    },
    {
      question: 'What results can I expect?',
      answer:
        'Clean, sales-accepted MQL flow tailored to your ICP, transparent reporting across MQL quality, conversion rate, and Cost per MQL, and faster progression to qualified sales appointments.',
    },
  ],
};
