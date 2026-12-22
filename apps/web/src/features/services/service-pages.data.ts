export type ServiceCategoryGroup = 'Pipeline' | 'Programs' | 'Channels & Data';

export interface ServiceProblemPoint {
  readonly title: string;
  readonly detail: string;
}

export interface ServiceWorkflowStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface ServiceDeliverableItem {
  readonly title: string;
  readonly spec: string;
}

export interface ServicePayloadField {
  readonly key: string;
  readonly value: string;
}

export interface ServiceResultStat {
  readonly value: string;
  readonly label: string;
  readonly context: string;
}

export interface ServiceMeasureMetric {
  readonly metric: string;
  readonly cadence: string;
  readonly benchmark: string;
  readonly meaning: string;
}

export interface ServiceProofTestimonial {
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly company: string;
  readonly outcome: string;
}

export interface ServiceFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface ServiceHeroProofPoint {
  readonly value: string;
  readonly label: string;
}

export interface ServiceOfferingPageConfig {
  readonly slug: string;
  readonly group: ServiceCategoryGroup;
  readonly shortName: string;
  readonly title: string;
  readonly tagline: string;
  readonly seo?: {
    readonly title: string;
    readonly description: string;
    readonly keywords?: readonly string[];
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    readonly highlight: string;
    readonly subtitle: string;
    readonly primaryCtaLabel?: string;
    readonly secondaryCtaLabel?: string;
    readonly secondaryCtaHref?: string;
    readonly heroScene?:
      | 'iqa-sonar'
      | 'pql-reef'
      | 'sbo-signal'
      | 'sal-handoff'
      | 'abm-school'
      | 'full-funnel-depth'
      | 'abx-reef-paths'
      | 'signal-tide'
      | 'data-verification'
      | 'email-bottles'
      | 'webinar-lantern'
      | 'crm-aquarium';
    readonly proofPoints?: readonly ServiceHeroProofPoint[];
    readonly snapshotMetric: {
      readonly value: string;
      readonly label: string;
      readonly note: string;
    };
  };
  readonly problem: {
    readonly kicker: string;
    readonly heading: string;
    readonly lead: string;
    readonly painPoints: readonly ServiceProblemPoint[];
  };
  readonly whatWeDo: {
    readonly kicker: string;
    readonly heading: string;
    readonly intro: string;
    readonly steps: readonly ServiceWorkflowStep[];
  };
  readonly whatWeGet: {
    readonly kicker: string;
    readonly heading: string;
    readonly intro: string;
    readonly deliverables: readonly ServiceDeliverableItem[];
    readonly payloadPreview: {
      readonly label: string;
      readonly fields: readonly ServicePayloadField[];
    };
  };
  readonly result: {
    readonly kicker: string;
    readonly heading: string;
    readonly summary: string;
    readonly outcomeBullets?: readonly string[];
    readonly stats: readonly ServiceResultStat[];
  };
  readonly howWeMeasure: {
    readonly kicker: string;
    readonly heading: string;
    readonly intro: string;
    readonly metrics: readonly ServiceMeasureMetric[];
  };
  readonly proof: {
    readonly kicker: string;
    readonly heading: string;
    readonly note: string;
    readonly testimonials: readonly ServiceProofTestimonial[];
  };
  readonly cta: {
    readonly headingLine: string;
    readonly headingHighlight: string;
    readonly copy: string;
    readonly ctaLabel: string;
  };
  readonly faq: {
    readonly kicker: string;
    readonly heading: string;
    readonly items: readonly ServiceFaqItem[];
  };
}

export const SERVICE_OFFERING_PAGES: readonly ServiceOfferingPageConfig[] = [
  /* ========================================================================
   * PIPELINE (IQA, PQL, SBO, SAL)
   * ====================================================================== */
  {
    slug: 'iqa',
    group: 'Pipeline',
    shortName: 'IQA',
    title: 'Intent-Qualified Accounts (IQA)',
    tagline: 'See which accounts are in market, and who is in the buying group.',
    hero: {
      eyebrow: '',
      title: 'See which accounts are in market, and who is in the',
      highlight: 'buying group',
      subtitle:
        'A form fill tells you one person was curious. We show you which target accounts are researching your category, who is involved and what they care about.',
      primaryCtaLabel: 'Map 10 of my accounts',
      secondaryCtaLabel: 'See a sample account brief',
      secondaryCtaHref: '#what-we-get',
      heroScene: 'iqa-sonar',
      proofPoints: [
        { value: '99.8%', label: 'contact verification rate.' },
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: '$18M+', label: 'verified pipeline delivered.' },
        { value: 'Native delivery', label: 'into your CRM.' },
      ],
      snapshotMetric: {
        value: '99.8%',
        label: 'Contact verification rate',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: '',
      painPoints: [
        {
          title: '',
          detail:
            'Buyers research before they raise a hand, and most programs only see the hand. It shows up in your numbers.',
        },
        {
          title: '',
          detail:
            'Lead volume rises while sales acceptance stays flat, because one contact rarely speaks for the whole account.',
        },
        {
          title: '',
          detail:
            'Reps call accounts weeks after the research began, when a competitor has already shaped the shortlist.',
        },
        {
          title: '',
          detail:
            'Intent data arrives as a topic score, with no names, no roles and no next step.',
        },
        {
          title: '',
          detail:
            'Marketing and sales disagree about lead quality because nobody agreed what a good account looks like.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Calibrate to your ICP.',
          description:
            'We agree the firmographic, technology and regional criteria with your team, so only accounts you want to win reach the list.',
        },
        {
          number: '02',
          title: 'Monitor intent signals.',
          description:
            'We track research topics, competitor comparisons, pricing page visits, hiring and technology changes, and score each account on strength, recency and velocity.',
        },
        {
          number: '03',
          title: 'Map the buying group.',
          description:
            'We identify the economic buyer, technical evaluators, champions and blockers, and verify direct-dial and email for each.',
        },
        {
          number: '04',
          title: 'Validate before sales sees it.',
          description:
            'Every IQA is checked against your ICP and buying committee, and signals that do not point to a problem you solve are dropped.',
        },
        {
          number: '05',
          title: 'Deliver a brief with a first move.',
          description:
            'Sales gets the signal, the people and a recommended first conversation in your CRM.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'A ranked list of in-market accounts, refreshed as signals change',
          spec: '',
        },
        {
          title: 'Buying group maps with verified contacts and roles',
          spec: '',
        },
        {
          title:
            'An account brief for every IQA: the signal, the topics, the timing and a recommended first move',
          spec: '',
        },
        {
          title: 'IQAs delivered into your CRM with full context',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Sales accepts more of what marketing sends, because each account arrives with a reason and the people to call.',
        'Conversations start while the account is still researching, not after the shortlist is set.',
        'Forecasts steady out, because pipeline traces back to signals you can inspect.',
        'Marketing and sales work from one definition of a good account.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on sales-accepted accounts, opportunities created, signal-to-meeting conversion rate and pipeline velocity. We do not report on opens, clicks or lead counts.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'DemandFlow Media reached our buying groups the moment they started researching, not weeks later when a form fill came in. Our pipeline moved faster and we could see why.',
          author: 'VP of Demand Generation, Mid-Market',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Map 10 of',
      headingHighlight: 'my accounts',
      copy: 'We map ten of your target accounts, show the signals and the buying group behind each, and you decide what to do with it before you commit to a retainer.',
      ctaLabel: 'Map 10 of my accounts',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'Which signals do you use?',
          answer:
            'Research topics, competitor comparisons, pricing page visits, hiring, funding, leadership and technology changes. We layer them and tie them to your ICP before an account counts as an IQA.',
        },
        {
          question: 'Where does the contact data come from?',
          answer:
            'From our own first-party data infrastructure, verified in multiple passes for direct-dial phone and email. We follow the consent rules of each market we work in.',
        },
        {
          question: 'How do IQAs reach our reps?',
          answer:
            'Directly into your CRM with the signal, the buying group and a recommended first move. Sales accepts or rejects each one against criteria you agreed with us.',
        },
        {
          question: 'What do you need from us to start?',
          answer:
            'Your ideal customer profile, a target account list if you have one, and the SAL criteria your sales team wants to use. If any of those are unclear, we help you define them first.',
        },
      ],
    },
  },
  {
    slug: 'pql',
    group: 'Pipeline',
    shortName: 'PQL',
    title: 'Product-Qualified Leads (PQL)',
    tagline: 'Find the accounts already getting value from your product.',
    seo: {
      title: 'PQL Capture for Product-Led SaaS | Product-Qualified Leads',
      description:
        'Turn product usage into sales-ready context. We define PQLs, score them with fit and intent, and route the right users to sales.',
      keywords: [
        'product-qualified leads',
        'PQL scoring',
        'product-led growth sales',
        'product usage signals',
        'PLG lead qualification',
        'PQL definition',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Find the accounts already getting',
      highlight: 'value from your product',
      subtitle:
        'We turn product usage into sales-ready context by combining it with account fit and intent.',
      primaryCtaLabel: 'Define my PQLs',
      secondaryCtaLabel: 'See a sample PQL record',
      secondaryCtaHref: '#what-we-get',
      heroScene: 'pql-reef',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: 'Usage context', label: 'attached to every record.' },
        {
          value: 'Delivered to your sales team',
          label: 'with full context.',
        },
      ],
      snapshotMetric: {
        value: '100%',
        label: 'ICP-calibrated targeting',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: '',
      painPoints: [
        {
          title: '',
          detail:
            'Strong buying signals sit in product analytics where sales never looks.',
        },
        {
          title: '',
          detail:
            'Free and trial users upgrade, stall or leave while sales has no view of what they did.',
        },
        {
          title: '',
          detail:
            'Every user with a work email gets treated the same way, whether or not the account fits.',
        },
        {
          title: '',
          detail:
            'Usage data lives with the product team and never reaches sales.',
        },
        {
          title: '',
          detail:
            'Reps contact users with a generic pitch instead of what they have been using.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Agree the usage milestones that matter.',
          description:
            'We work with product and sales to define activation, team invites and premium feature use.',
        },
        {
          number: '02',
          title: 'Connect usage to accounts.',
          description: 'Product events are tied to the account and the people in it.',
        },
        {
          number: '03',
          title: 'Score with fit and intent.',
          description:
            'Usage alone is not enough, so we layer ICP fit and outside intent signals on top.',
        },
        {
          number: '04',
          title: 'Route with context.',
          description:
            'The right rep gets the record with what the user did and what to say.',
        },
        {
          number: '05',
          title: 'Learn from outcomes.',
          description: 'Accepted and rejected PQLs update the scoring each cycle.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'A written PQL definition agreed by product, sales and marketing',
          spec: '',
        },
        {
          title: 'A scoring model that combines usage, fit and intent',
          spec: '',
        },
        {
          title: 'Routing rules',
          spec: '',
        },
        {
          title: 'A PQL report with acceptance and conversion',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Sales contacts users when they are getting value.',
        'Outreach refers to real product use.',
        'Expansion opportunities surface earlier.',
        'Product and sales work from one definition.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on PQL acceptance rate, conversion to opportunity, time from milestone to first contact and expansion pipeline.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'Product usage used to sit with the product team. Now sales sees who is getting value and reaches out with real context.',
          author: 'VP, Demand Generation',
          role: '',
          company: 'Enterprise HRMS Software Provider',
          outcome: '',
        },
        {
          quote:
            'We have a free tier and a small sales team. A clear PQL definition told us which users deserved a call this week.',
          author: 'Lead Generation Manager',
          role: '',
          company: 'SMB ERP Software Provider',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Define my',
      headingHighlight: 'PQLs',
      copy: 'Tell us how your product is used today. We will propose the milestones and the score that would send the right accounts to sales.',
      ctaLabel: 'Define my PQLs',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'What product data do you need?',
          answer:
            'Event data such as sign-ups, activations, invites and feature use, shared through a tool you already use or a data export. We agree the list with your product team.',
        },
        {
          question: 'How is a PQL different from an MQL?',
          answer:
            'An MQL reflects marketing activity, such as a download. A PQL reflects what someone did in your product.',
        },
        {
          question: 'Do you work with free trials and freemium?',
          answer: 'Yes, with different milestones for each.',
        },
        {
          question: 'Who contacts the users?',
          answer:
            'Your sales team does, using the usage context we attach. We can run outreach on your behalf if you prefer.',
        },
      ],
    },
  },
  {
    slug: 'sbo',
    group: 'Pipeline',
    shortName: 'SBO',
    title: 'Signal-Based Outbound (SBO)',
    tagline: 'Meetings with executives who have a reason to talk now.',
    seo: {
      title: 'B2B Appointment Setting | Signal-Based Outbound',
      description:
        'Book meetings with executives who have a reason to talk now. Signal-based outbound and appointment setting for enterprise and SMB teams.',
      keywords: [
        'B2B appointment setting',
        'executive appointment setting',
        'signal-based outbound',
        'B2B sales meetings',
        'outbound prospecting services',
        'decision-maker outreach',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Meetings with executives who have a',
      highlight: 'reason to talk now',
      subtitle:
        'We contact decision-makers when their account shows a relevant change, and we open the conversation with that reason.',
      primaryCtaLabel: 'Book qualified meetings',
      secondaryCtaLabel: 'See a sample meeting brief',
      secondaryCtaHref: '#what-we-get',
      heroScene: 'sbo-signal',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: '99.8%', label: 'contact verification rate.' },
        {
          value: 'Every meeting confirmed',
          label: 'against criteria you approve.',
        },
      ],
      snapshotMetric: {
        value: '99.8%',
        label: 'Contact verification rate',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Outbound from a static list reaches people at the wrong time with a message that could go to anyone.',
      painPoints: [
        {
          title: '',
          detail:
            'Executives ignore messages that could have been sent to anyone in their role.',
        },
        {
          title: '',
          detail: 'Sequences run on a calendar, not on what is happening at the account.',
        },
        {
          title: '',
          detail: 'SDRs spend their week on research instead of conversations.',
        },
        {
          title: '',
          detail:
            'Meetings get booked, then declined by sales because the person had no problem you solve.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Watch for signals.',
          description:
            'We track funding, hiring, leadership changes and technology shifts at your target accounts.',
        },
        {
          number: '02',
          title: 'Layer and qualify.',
          description:
            'One signal is a hint. We act when several line up with your ICP and a problem you solve.',
        },
        {
          number: '03',
          title: 'Write around the trigger.',
          description:
            'Every message opens with the specific reason we are reaching out.',
        },
        {
          number: '04',
          title: 'Reach executives directly.',
          description:
            'We use email, phone and LinkedIn, in the order that suits each person and region.',
        },
        {
          number: '05',
          title: 'Confirm before we book.',
          description:
            'Each meeting is checked against criteria you approve before it reaches your calendar.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: "Confirmed meetings on your account executives' calendars",
          spec: '',
        },
        {
          title:
            'A briefing note for each meeting with the signal, the person and suggested topics',
          spec: '',
        },
        {
          title: 'Outreach activity logged and shared with your team',
          spec: '',
        },
        {
          title: 'A weekly view of accounts that signaled and what we did about them',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Reps join calls with a reason for the conversation.',
        'Meetings take place and sales accepts them.',
        'Executives respond because the timing is right.',
        'Your SDRs spend more time selling and less time researching.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on meetings held, meetings accepted by sales, opportunities opened and signal-to-meeting conversion rate. We do not report on dials or emails sent.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'Every meeting came with the reason behind it. Our account executives walked in knowing what had changed at the account and why the conversation mattered.',
          author: 'VP, Lead Generation, Enterprise ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'We booked fewer meetings than a volume vendor would have promised, but more of them turned into real conversations.',
          author: 'Director, Lead Generation, SMB HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Book qualified',
      headingHighlight: 'meetings',
      copy: 'Tell us who you want to meet. We will show you the signals we would watch and the first accounts we would contact.',
      ctaLabel: 'Book qualified meetings',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'Which signals start outreach?',
          answer:
            'Funding, hiring, leadership changes, technology changes and research activity. We layer them and check them against your ICP before anyone is contacted.',
        },
        {
          question: 'Who contacts the executives?',
          answer: 'Our team contacts them on your behalf, with messaging you approve.',
        },
        {
          question: 'What counts as a qualified meeting?',
          answer:
            'The definition you set: the right role, a company that fits and a stated need. We agree the criteria with you before the first meeting is booked.',
        },
        {
          question: 'How do you handle consent and do-not-contact rules?',
          answer:
            'We follow the consent and suppression rules for each market we work in, and we honor your own do-not-contact lists.',
        },
      ],
    },
  },
  {
    slug: 'sal',
    group: 'Pipeline',
    shortName: 'SAL',
    title: 'Sales Accepted Leads (SAL)',
    tagline: 'Hand sales the opportunities they agreed to work.',
    seo: {
      title: 'SAL Handoff & Sales-Accepted Pipeline Delivery',
      description:
        'Agree what a sales-accepted lead means, then get every qualified account delivered with context. SAL handoff and pipeline delivery.',
      keywords: [
        'sales accepted lead',
        'SAL handoff',
        'sales and marketing alignment',
        'lead handoff process',
        'sales-accepted pipeline',
        'SAL criteria',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Hand sales the opportunities',
      highlight: 'they agreed to work',
      subtitle:
        'We agree the acceptance criteria with your sales team first, then deliver every qualified account to your team with its full context.',
      primaryCtaLabel: 'Fix my sales handoff',
      secondaryCtaLabel: 'See a sample account record',
      secondaryCtaHref: '#sal-sample-record',
      heroScene: 'sal-handoff',
      proofPoints: [
        {
          value: 'Delivered to your sales team',
          label: 'with full context.',
        },
        { value: '$18M+', label: 'verified pipeline delivered.' },
        { value: 'Every record carries', label: 'its signal source and buying group.' },
      ],
      snapshotMetric: {
        value: '$18M+',
        label: 'Verified pipeline delivered',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Marketing and sales argue about quality when nobody wrote down what qualified means.',
      painPoints: [
        {
          title: '',
          detail:
            'Records reach reps with no context, so they do not know why they were sent.',
        },
        {
          title: '',
          detail: 'Rejected records disappear without a reason, so nothing improves.',
        },
        {
          title: '',
          detail: 'Follow-up is slow because nobody owns the first call.',
        },
        {
          title: '',
          detail:
            'Pipeline cannot be traced back to its source when the forecast is questioned.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Agree SAL criteria first.',
          description:
            'We write down with your sales team what Sales Accepted Lead means, before the first record is delivered.',
        },
        {
          number: '02',
          title: 'Qualify against those criteria.',
          description:
            'Every account is checked on fit, signal and buying group before it moves.',
        },
        {
          number: '03',
          title: 'Deliver with context.',
          description:
            'Each record carries the signal source, the buying group and a suggested first move.',
        },
        {
          number: '04',
          title: 'Route to the right owner.',
          description: 'Territory, segment and account rules decide who gets the record.',
        },
        {
          number: '05',
          title: 'Log accepts and rejects.',
          description:
            'Sales marks each record, we capture the reason, and we tighten the criteria each cycle.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'Written SAL criteria agreed by sales and marketing',
          spec: '',
        },
        {
          title: 'Ready-to-work records with full context',
          spec: '',
        },
        {
          title: 'A handoff playbook with follow-up timing',
          spec: '',
        },
        {
          title: 'A rejection report with reasons',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Sales accepts what it receives because it helped define it.',
        'Follow-up starts faster.',
        'The argument about lead quality ends.',
        'Pipeline traces back to its source in the forecast review.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on sales acceptance rate, time to first follow-up, rejection reasons and pipeline value from accepted opportunities.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'We agreed on SAL criteria up front, and the lead quality arguments between sales and marketing stopped. We track pipeline velocity now, not lead counts.',
          author: 'Director, Demand Generation, SMB HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'Sales and marketing finally worked from one written definition of an accepted lead. Handoffs got faster, and every rejection came with a reason we could act on.',
          author: 'Senior Director, Lead Generation, Enterprise HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Fix my',
      headingHighlight: 'sales handoff',
      copy: 'Share your current handoff process. We will show you where records lose context and what acceptance criteria could replace it.',
      ctaLabel: 'Fix my sales handoff',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'What is a SAL, and how is it different from an MQL?',
          answer:
            'A Sales Accepted Lead is a record your sales team has agreed to work, against criteria they helped write. An MQL is a marketing score that sales may never have agreed to.',
        },
        {
          question: 'How do records reach our sales team?',
          answer:
            'We agree the delivery format with your team before the first record is sent, such as a shared workbook or a scheduled file.',
        },
        {
          question: 'Who sets the criteria?',
          answer:
            'Your sales team does, with our help. We start with a working session and write the criteria down.',
        },
        {
          question: 'What happens to rejected records?',
          answer:
            'Sales marks each one with a reason. We review the reasons with you and adjust targeting and criteria.',
        },
      ],
    },
  },

  /* ========================================================================
   * PROGRAMS
   * ====================================================================== */
  {
    slug: 'buying-group-marketing-programmatic-abm',
    group: 'Programs',
    shortName: 'Programmatic ABM + BGM',
    title: 'Buying Group Marketing + Programmatic ABM',
    tagline: 'Reach every person who has a say in the deal.',
    seo: {
      title: 'Account-Based Marketing | Buying Group ABM',
      description:
        'Reach every role in the buying committee with programmatic ABM. Cover 100 to 1,000 accounts without adding SDR headcount.',
      keywords: [
        'buying group marketing',
        'programmatic ABM',
        'account-based marketing services',
        'B2B buying committee',
        'ABM for enterprise',
        'ABM for SMB',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Reach every person who',
      highlight: 'has a say in the deal',
      subtitle:
        'Most ABM stops at the account name. We plan around the buying group, so the budget owner, the technical evaluator and the end user each see a message written for their role.',
      primaryCtaLabel: 'Plan my buying group campaign',
      secondaryCtaLabel: 'See a sample buying group map',
      secondaryCtaHref: '#abm-buying-group-map',
      heroScene: 'abm-school',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: '100 to 1,000', label: 'accounts per program.' },
        { value: 'No added', label: 'SDR headcount.' },
        { value: 'Account engagement', label: 'shared with your sales team.' },
      ],
      snapshotMetric: {
        value: '100–1,000',
        label: 'Accounts per program',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Your target list says which companies matter. It does not say who inside them decides, and that gap is where deals get lost.',
      painPoints: [
        {
          title: '',
          detail:
            'One contact sees your ads while the rest of the committee forms an opinion without you.',
        },
        {
          title: '',
          detail:
            'Display and social run against account lists with no tie to the roles that influence the deal.',
        },
        {
          title: '',
          detail:
            'Sales hears about engagement from a single person and never sees the wider picture.',
        },
        {
          title: '',
          detail:
            'Programs that depend on more SDR headcount stall once the target list grows past a few dozen accounts.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Map the committee.',
          description:
            'We identify the economic buyer, technical evaluators, champions and blockers in each target account.',
        },
        {
          number: '02',
          title: 'Write for each role.',
          description:
            'Every role gets a message built around what it cares about and the stage the account is in.',
        },
        {
          number: '03',
          title: 'Reach them programmatically.',
          description:
            'We run display, LinkedIn, retargeting and native media against the roles, not just the company name.',
        },
        {
          number: '04',
          title: 'Share what we see with sales.',
          description:
            'Account engagement by role goes to your sales team, so reps know who is paying attention before they call.',
        },
        {
          number: '05',
          title: 'Review and adjust.',
          description:
            'Each cycle we look at engagement by role and move budget to the accounts and roles that respond.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'A role-based media plan for every target account',
          spec: '',
        },
        {
          title: 'Messaging and creative for each role in the committee',
          spec: '',
        },
        {
          title: 'An account engagement view that shows engagement by role',
          spec: '',
        },
        {
          title: 'Engagement alerts sent to your sales team',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'More of the committee engaged in each target account, not one contact.',
        'Sales walks into accounts that already know your name.',
        'Programs reach 100 to 1,000 accounts without adding SDR headcount.',
        'Fewer deals stall because someone in the room never heard from you.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on buying group coverage, account engagement, meetings from target accounts and pipeline from target accounts. We do not report on impressions alone.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'Buying group mapping and programmatic ABM got us in front of every stakeholder in the account, not just the person who downloaded a whitepaper.',
          author: 'Director, Demand Generation, Enterprise ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'We could not afford a manual ABM program. Programmatic reach across the whole buying group gave us enterprise-level coverage on a small-team budget.',
          author: 'Director, Demand Generation, SMB ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Plan my',
      headingHighlight: 'buying group campaign',
      copy: 'Send us your target account list. We will show you the committee we would reach in your first accounts and the message each role would see.',
      ctaLabel: 'Plan my buying group campaign',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'Which channels do you use?',
          answer:
            'Display, LinkedIn, retargeting and native media, with email and sales follow-up where it helps. We choose channels by where each role spends its time.',
        },
        {
          question: 'Do we need our own target account list?',
          answer:
            'It helps, and we will use it. If you do not have one, we build it with you from your ideal customer profile.',
        },
        {
          question: 'How many accounts can a program cover?',
          answer: 'Between 100 and 1,000 accounts, depending on your market and budget.',
        },
        {
          question: 'How does sales see what is happening?',
          answer:
            'Engagement by account and role is shared with your sales team, with alerts when an account passes the level you agreed with us.',
        },
      ],
    },
  },
  {
    slug: 'full-funnel-signal-program',
    group: 'Programs',
    shortName: 'Full-Funnel Signal Program',
    title: 'Full-Funnel Signal Program',
    tagline: 'One program from first research to sales conversation.',
    seo: {
      title: 'Full-Funnel Demand Generation for Enterprise SaaS',
      description:
        'One program from first research to sales conversation. Full-funnel signal programs for B2B teams that want one plan and one view of pipeline.',
      keywords: [
        'full-funnel demand generation',
        'B2B demand generation services',
        'signal-based demand generation',
        'full-funnel B2B marketing',
        'demand generation programs',
        'pipeline velocity',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'One program from first research',
      highlight: 'to sales conversation',
      subtitle:
        'We connect content distribution, nurture, outreach and sales handoff so each stage uses what the previous one learned.',
      primaryCtaLabel: 'Plan my funnel',
      secondaryCtaLabel: 'See a sample funnel report',
      secondaryCtaHref: '#full-funnel-report',
      heroScene: 'full-funnel-depth',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: 'One plan, one set', label: 'of accounts, one view of pipeline.' },
        {
          value: 'Delivered to your sales team',
          label: 'with full context.',
        },
      ],
      snapshotMetric: {
        value: '100%',
        label: 'ICP-calibrated targeting',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Separate vendors for each stage produce separate reports and lose the account history between them.',
      painPoints: [
        {
          title: '',
          detail:
            'Each vendor reports its own numbers, and none of them add up to pipeline.',
        },
        {
          title: '',
          detail:
            'An account that engaged in one channel gets treated as new in the next.',
        },
        {
          title: '',
          detail: 'Content, outreach and sales follow-up run on different calendars.',
        },
        {
          title: '',
          detail: 'Nobody can say which stage is leaking.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Plan by buying stage.',
          description:
            'We map content and channels to awareness, evaluation and decision for the accounts and roles that matter.',
        },
        {
          number: '02',
          title: 'Start from the signal.',
          description:
            'Intent and engagement signals decide who enters the program and when.',
        },
        {
          number: '03',
          title: 'Share your content with accounts that fit.',
          description:
            'We put your content in front of target accounts and roles, not a general audience.',
        },
        {
          number: '04',
          title: 'Move accounts forward as signals change.',
          description:
            'Nurture, outreach and sales follow-up pick up from what the account just did.',
        },
        {
          number: '05',
          title: 'Report one funnel.',
          description:
            'One dashboard shows reach, engagement, accepted accounts and pipeline.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'A program plan by stage, channel and role',
          spec: '',
        },
        {
          title: 'Channel execution run by one team',
          spec: '',
        },
        {
          title: 'Handoffs to your sales team at each stage',
          spec: '',
        },
        {
          title: 'One shared dashboard from reach to pipeline',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Accounts do not repeat steps they have already taken.',
        'Sales sees the whole history before the first call.',
        'You can see which stage is slowing pipeline.',
        'One set of numbers replaces several vendor reports.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on movement between stages, accepted accounts, pipeline created and pipeline velocity.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'One plan and one dashboard replaced three vendor reports. For the first time we could see where pipeline was slowing down.',
          author: 'VP, Demand Generation, Enterprise ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'We are a small team. Having one partner run the funnel from the first signal to the handoff saved us from stitching vendors together.',
          author: 'Manager, Demand Generation, SMB ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Plan my',
      headingHighlight: 'funnel',
      copy: 'Tell us what you run today. We will show you where the handoffs break and how one program would connect them.',
      ctaLabel: 'Plan my funnel',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'Do we need to drop our other vendors?',
          answer:
            'Not necessarily. We can work alongside your current partners or take over the stages that are not performing. We review what you have first.',
        },
        {
          question: 'How is this different from running separate campaigns?',
          answer:
            'Separate campaigns each optimize their own results. One program uses the same signals and account history at every stage.',
        },
        {
          question: 'Which stages are covered?',
          answer:
            'From first research through sales acceptance. You can start with the stages that need the most help.',
        },
        {
          question: 'How soon will we see pipeline?',
          answer:
            'It depends on your sales cycle. We agree stage targets in the first plan, so you see movement before closed revenue arrives.',
        },
      ],
    },
  },
  {
    slug: 'buying-group-experience-abx',
    group: 'Programs',
    shortName: 'ABX',
    title: 'Buying Group Experience – ABX',
    tagline: 'Give each buying group one consistent experience.',
    seo: {
      title: 'Account-Based Experience for Enterprise Buying Groups',
      description:
        'Give each person in the buying group an experience built for their role. Account-based experience across web, content and sales follow-up.',
      keywords: [
        'account-based experience',
        'ABX',
        'buying group experience',
        'role-based content',
        'personalized B2B journeys',
        'B2B buyer experience',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Give each buying group one',
      highlight: 'consistent experience',
      subtitle:
        'We shape what an account sees across your site, content and sales follow-up, so every role finds what it needs and hears the same story.',
      primaryCtaLabel: 'Design my account experience',
      secondaryCtaLabel: 'See a sample role journey',
      secondaryCtaHref: '#abx-role-journey',
      heroScene: 'abx-reef-paths',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: 'Role-based journeys', label: 'for every stakeholder.' },
        { value: 'Engagement shared', label: 'with your sales team.' },
      ],
      snapshotMetric: {
        value: '100%',
        label: 'ICP-calibrated targeting',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Ads, web pages and sales messages often contradict each other, and the buying group notices.',
      painPoints: [
        {
          title: '',
          detail: 'A CFO lands on a page written for a practitioner.',
        },
        {
          title: '',
          detail: 'Sales follow-up repeats what the account has already read.',
        },
        {
          title: '',
          detail:
            'Content is organized by product, while buyers think in terms of their own problems.',
        },
        {
          title: '',
          detail:
            "Each team sees its own channel, and nobody sees the account's whole path.",
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Map the questions each role asks.',
          description:
            'We list what the economic buyer, the evaluator and the champion need answered at each stage.',
        },
        {
          number: '02',
          title: 'Build account and role content hubs.',
          description:
            'Each target account gets a place where every role finds the right material.',
        },
        {
          number: '03',
          title: 'Align the touchpoints.',
          description:
            'Web, email, media and sales outreach tell the same story in the right order.',
        },
        {
          number: '04',
          title: 'Share what the account does.',
          description: 'Sales sees which roles visited what, so follow-up builds on it.',
        },
        {
          number: '05',
          title: 'Review and adjust.',
          description:
            'We read engagement with your team and change the path where accounts get stuck.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'An experience map by role and stage',
          spec: '',
        },
        {
          title: 'Content hubs for priority accounts',
          spec: '',
        },
        {
          title: 'Follow-up guides for sales',
          spec: '',
        },
        {
          title: 'An engagement view by account and role',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Every role finds answers without waiting for a call.',
        'Sales follow-up matches what the account has already seen.',
        'Accounts progress with fewer stalls.',
        'Buyers hear one story from your company.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on roles engaged per account, return visits, content use by role and stage progression.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'Each person on the buying committee found content written for their role. Our sales team stopped repeating what the account had already read.',
          author: 'Director, Demand Generation, Enterprise HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'Role-based paths helped us look bigger than we are. Prospects told us the experience felt consistent across our site, email and sales calls.',
          author: 'Demand Generation Manager, SMB HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Design my',
      headingHighlight: 'account experience',
      copy: 'Pick five target accounts. We will map the roles in each and show you the path we would build.',
      ctaLabel: 'Design my account experience',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'How is this different from ABM?',
          answer:
            'ABM decides who to reach. Account experience decides what they see, and in what order, once they arrive.',
        },
        {
          question: 'Do we need a new website?',
          answer:
            'No. We build account and role hubs that sit alongside your current site and link from it.',
        },
        {
          question: 'Which teams are involved?',
          answer:
            'Marketing and sales, plus anyone who owns web or content. We agree owners at the start.',
        },
        {
          question: 'How do you personalize without adding headcount?',
          answer:
            'We build reusable content by role and stage, then assemble it for each account. You do not write a new asset for every account.',
        },
      ],
    },
  },
  {
    slug: 'signal-triggered-nurture',
    group: 'Programs',
    shortName: 'Signal Nurture',
    title: 'Signal-Triggered Nurture',
    tagline: 'Follow up when the account is paying attention.',
    seo: {
      title: 'B2B Lead Nurturing Services | Signal-Triggered Nurture',
      description:
        'Follow up when the account is paying attention. Signal-triggered nurture replaces fixed drip calendars with journeys that respond to activity.',
      keywords: [
        'B2B lead nurturing',
        'signal-based nurture',
        'intent-based nurturing',
        'lead nurturing services',
        'B2B nurture programs',
        'drip campaign alternative',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Follow up when the account',
      highlight: 'is paying attention',
      subtitle:
        'We replace fixed drip calendars with journeys that respond to what an account is doing.',
      primaryCtaLabel: 'Wake up my pipeline',
      secondaryCtaLabel: 'See a sample journey map',
      secondaryCtaHref: '#nurture-journey-map',
      heroScene: 'signal-tide',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: 'Journeys tied to', label: 'live account signals.' },
        { value: 'Sales alerts sent', label: 'to your team.' },
      ],
      snapshotMetric: {
        value: '100%',
        label: 'ICP-calibrated targeting',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'A scheduled sequence keeps sending after interest has faded, and stays quiet when research picks up.',
      painPoints: [
        {
          title: '',
          detail:
            'Contacts get the fifth email in a series they stopped reading after the second.',
        },
        {
          title: '',
          detail: 'Accounts that return to your pricing page hear nothing for a week.',
        },
        {
          title: '',
          detail: 'Everyone gets the same content, whatever their role or stage.',
        },
        {
          title: '',
          detail: 'Sales finds out about re-engagement after the moment has passed.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Define the signals.',
          description: 'We agree which behaviors start, pause and stop a journey.',
        },
        {
          number: '02',
          title: 'Match content to role and stage.',
          description: 'Each message answers the question that role has at that point.',
        },
        {
          number: '03',
          title: 'Respond as activity happens.',
          description:
            'When an account shows new activity, the next step follows while it is still paying attention.',
        },
        {
          number: '04',
          title: 'Alert sales at the right moment.',
          description: 'Reps hear when engagement passes the level you agreed.',
        },
        {
          number: '05',
          title: 'Test and refine.',
          description:
            'We compare messages and timing and keep what moves accounts forward.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'Journey maps tied to signals',
          spec: '',
        },
        {
          title: 'Nurture content by role and stage',
          spec: '',
        },
        {
          title: 'Sales alerts sent to your team',
          spec: '',
        },
        {
          title: 'A monthly review of which accounts re-engaged and why',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Follow-up arrives when it is relevant.',
        'Quiet accounts wake up when they have a reason to.',
        'Sales calls accounts at the moment of interest.',
        'Messages pause when interest fades, which protects your list and your sender reputation.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on re-engaged accounts, progression to qualified, sales follow-up on alerts and unsubscribe rate.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'Our nurture stopped feeling like a calendar. Follow-up landed when the account was active, and sales got an alert at the right moment.',
          author: 'VP, Lead Generation, Enterprise HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'We woke up accounts that had been quiet for months, and our reps knew exactly why they were reaching out.',
          author: 'Lead Generation Manager, SMB HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Wake up',
      headingHighlight: 'my pipeline',
      copy: 'Send us a list of accounts that went quiet. We will show you which ones have started researching again and what we would send.',
      ctaLabel: 'Wake up my pipeline',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'What counts as a signal?',
          answer:
            'Visits to key pages, content use, third-party intent activity and replies, tied to the roles involved.',
        },
        {
          question: 'How is this different from a drip campaign?',
          answer:
            "A drip follows a calendar. A journey follows the account, and it speeds up, slows down or stops with the account's activity.",
        },
        {
          question: 'Which channels do journeys use?',
          answer:
            'Email first, with display and sales outreach where the account and the consent rules allow.',
        },
        {
          question: 'How does sales know when to step in?',
          answer:
            'Alerts reach your sales team when engagement passes the level you set with us.',
        },
      ],
    },
  },

  /* ========================================================================
   * CHANNELS & DATA
   * ====================================================================== */
  {
    slug: 'prospect-data-verification',
    group: 'Channels & Data',
    shortName: 'Data Verification',
    title: 'Prospect Data Verification',
    tagline: 'Know who to contact before you spend on reaching them.',
    seo: {
      title: 'Verified B2B Contact Data & Buying Group Enrichment',
      description:
        'Verified buying group data for your target accounts. Multi-pass direct-dial and email checks, role labels and check dates on every record.',
      keywords: [
        'B2B contact data',
        'buying group data',
        'data enrichment services',
        'verified B2B contacts',
        'decision-maker data',
        'B2B data verification',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Know who to contact before',
      highlight: 'you spend on reaching them',
      subtitle:
        'We map and enrich the buying group at your target accounts with verified contacts, role labels and the date each record was checked.',
      primaryCtaLabel: 'Request a data sample',
      secondaryCtaLabel: 'See a sample buying group record',
      secondaryCtaHref: '#sample-buying-group-record',
      heroScene: 'data-verification',
      proofPoints: [
        { value: '99.8%', label: 'contact verification rate.' },
        { value: 'Our own first-party', label: 'data infrastructure.' },
        { value: 'Multi-pass direct-dial', label: 'and email verification.' },
        {
          value: 'Delivery in a format',
          label: 'your team can use.',
        },
      ],
      snapshotMetric: {
        value: '99.8%',
        label: 'Contact verification rate',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Bought lists age quickly and rarely show who does what in the buying group.',
      painPoints: [
        {
          title: '',
          detail: 'Contacts bounce, and phone numbers reach the switchboard.',
        },
        {
          title: '',
          detail: 'Titles are out of date, so reps call the wrong person.',
        },
        {
          title: '',
          detail:
            "Records show a name and an email but not the person's role in the decision.",
        },
        {
          title: '',
          detail: 'Nobody can tell where a record came from or when it was last checked.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Start from your ICP.',
          description:
            'We build around the accounts and roles you want to win, not a generic database.',
        },
        {
          number: '02',
          title: 'Verify in multiple passes.',
          description:
            'Direct-dial phone numbers and business email addresses are checked more than once before a record is delivered.',
        },
        {
          number: '03',
          title: 'Assign buying roles.',
          description:
            'Each contact is labeled as economic buyer, evaluator, champion or blocker.',
        },
        {
          number: '04',
          title: 'Add intent context.',
          description:
            'Records carry the signal that makes the account worth contacting now.',
        },
        {
          number: '05',
          title: 'Record the source and check date.',
          description:
            'Every record shows where it came from and when we last verified it.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'An enriched account and contact file for your team',
          spec: '',
        },
        {
          title: 'Buying group maps with role labels',
          spec: '',
        },
        {
          title: 'A source and verification date on every record',
          spec: '',
        },
        {
          title: 'A refresh schedule for priority accounts',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Fewer bounces and wasted calls.',
        'Reps reach the right person first.',
        'Campaigns target the whole committee, not one name.',
        'Teams trust the data because they can see where it came from.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on bounce rate, connect rate, role coverage per account and data age.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'We now get a steady flow of signal-qualified opportunities, and the contact data holds up at 99.8% verified. It is a different experience from our last MQL-based vendor.',
          author: 'Director, Lead Generation, Enterprise HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'Every contact came with a role and a check date. Our reps stopped guessing who to call first.',
          author: 'Lead Generation Manager, SMB ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Request a',
      headingHighlight: 'data sample',
      copy: 'Send us ten target accounts. We will return the buying group for each, with verified contacts, roles and check dates.',
      ctaLabel: 'Request a data sample',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'Where does your data come from?',
          answer:
            'From our own first-party data infrastructure, verified in multiple passes. We do not resell aggregator data.',
        },
        {
          question: 'Do you sell lists?',
          answer:
            'No. We map and verify the buying group at the accounts you choose and deliver the records to your sales team.',
        },
        {
          question: 'How often is the data refreshed?',
          answer:
            'Priority accounts are re-checked on a schedule we agree with you, and every record shows the date of its last check.',
        },
        {
          question: 'How do you handle privacy and consent?',
          answer:
            'We follow the privacy and consent rules for each market we work in, including the US, Canada, the EU and the UK, and we honor opt-out requests.',
        },
      ],
    },
  },
  {
    slug: 'signal-triggered-email-outreach',
    group: 'Channels & Data',
    shortName: 'Email Outreach',
    title: 'Signal-Triggered Email Outreach',
    tagline: 'Say something relevant in the inbox.',
    seo: {
      title: 'B2B Email Outreach for Enterprise SaaS',
      description:
        'Short, role-specific B2B email outreach tied to a real account signal, with consent, suppression and sender health managed by market.',
      keywords: [
        'B2B email outreach',
        'signal-based email',
        'B2B email deliverability',
        'email outreach for enterprise',
        'B2B email marketing services',
        'role-based email',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Say something relevant',
      highlight: 'in the inbox',
      subtitle:
        'We write short outreach tied to a real account signal and run it within the consent rules of each market.',
      primaryCtaLabel: 'Review my outreach',
      secondaryCtaLabel: 'See a sample sequence',
      secondaryCtaHref: '#sample-email-sequence',
      heroScene: 'email-bottles',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: '99.8%', label: 'contact verification rate.' },
        { value: 'Consent and suppression', label: 'managed by market.' },
      ],
      snapshotMetric: {
        value: '99.8%',
        label: 'Contact verification rate',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'High-volume sends hurt deliverability and teach buyers to ignore your name.',
      painPoints: [
        {
          title: '',
          detail: 'The same message goes to every title on a purchased list.',
        },
        {
          title: '',
          detail:
            'Bounces and complaints damage your sender reputation, and the next campaign pays for it.',
        },
        {
          title: '',
          detail: 'Messages arrive with no connection to anything the account is doing.',
        },
        {
          title: '',
          detail: 'Replies sit in a shared inbox with no owner.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Segment by signal, role and region.',
          description: 'Each send goes to a small group with a shared reason to care.',
        },
        {
          number: '02',
          title: 'Write short, specific messages.',
          description: 'Every email names the signal and offers one clear next step.',
        },
        {
          number: '03',
          title: 'Test what works.',
          description:
            'We test subject lines, openings and timing, and keep what earns replies.',
        },
        {
          number: '04',
          title: 'Manage consent, suppression and sender health.',
          description:
            'We apply the rules for each market, keep suppression lists current and watch deliverability.',
        },
        {
          number: '05',
          title: 'Route replies to an owner.',
          description:
            'Positive replies reach the right person on your team with the context attached.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'Message sequences by role and signal',
          spec: '',
        },
        {
          title: 'Send management and deliverability monitoring',
          spec: '',
        },
        {
          title: 'Reply routing to the right owner',
          spec: '',
        },
        {
          title: 'A report on replies and meetings by segment',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Buyers see messages that match their situation.',
        'Your sender reputation stays healthy.',
        'Replies reach the right owner with context.',
        'Your list stays clean as you scale.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on delivery rate, positive replies, meetings from replies, and unsubscribe and complaint rates. We do not lead with open rates.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'The messages read like a person wrote them for a specific situation. Our sender reputation stayed healthy while our volume grew.',
          author: 'Director, Demand Generation, Enterprise ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'Short emails tied to a real signal earned better replies from the right people than our old blast sends.',
          author: 'Demand Generation Manager, SMB ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Review my',
      headingHighlight: 'outreach',
      copy: 'Send us two of your current emails. We will show you how we would rewrite them around a real signal.',
      ctaLabel: 'Review my outreach',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'Do you send from our domain?',
          answer:
            'We can send from your domains or from dedicated sending domains, depending on your setup and risk tolerance. We agree this before launch.',
        },
        {
          question: 'How do you protect deliverability?',
          answer:
            'We keep volume per sender modest, verify addresses before sending, honor suppression lists, and monitor bounces and complaints.',
        },
        {
          question: 'Which regions and consent rules do you work with?',
          answer:
            'We follow the consent rules for each market we send into, including the US, Canada, the EU and the UK, and we keep a record of suppression requests.',
        },
        {
          question: 'What happens to replies?',
          answer:
            'Positive replies go to the owner you name, with the signal and account context attached.',
        },
      ],
    },
  },
  {
    slug: 'webinar-event-attendance',
    group: 'Channels & Data',
    shortName: 'Webinar & Events',
    title: 'Webinar & Event Attendance',
    tagline: 'Fill the room with people from your target accounts.',
    seo: {
      title: 'B2B Webinar Audience Generation | Event Attendance Services',
      description:
        'Fill your webinar or event with executives from target accounts. We invite, remind and follow up, then hand sales the attendee record.',
      keywords: [
        'B2B webinar audience generation',
        'webinar registration services',
        'B2B event attendance',
        'executive event marketing',
        'webinar promotion',
        'virtual event audience',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Fill the room with people from',
      highlight: 'your target accounts',
      subtitle:
        'We invite the right roles, remind them and hand sales a record of who attended and what they asked.',
      primaryCtaLabel: 'Fill my next webinar',
      secondaryCtaLabel: 'See a sample attendee report',
      secondaryCtaHref: '#sample-attendee-report',
      heroScene: 'webinar-lantern',
      proofPoints: [
        { value: '100%', label: 'ICP-calibrated targeting.' },
        { value: '99.8%', label: 'contact verification rate.' },
        { value: 'Attendee records delivered', label: 'to your sales team.' },
      ],
      snapshotMetric: {
        value: '99.8%',
        label: 'Contact verification rate',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Registration counts look healthy while few target accounts show up.',
      painPoints: [
        {
          title: '',
          detail:
            'Registrants come from anywhere, and many are students, competitors or consultants.',
        },
        {
          title: '',
          detail: 'Registration is high, but attendance drops once the date arrives.',
        },
        {
          title: '',
          detail: 'Sales gets a spreadsheet of names with no sense of who matters.',
        },
        {
          title: '',
          detail: 'Nobody follows up on what attendees asked or watched.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Build the invite list from target accounts and roles.',
          description:
            'We start with accounts that fit and the people who would use or buy.',
        },
        {
          number: '02',
          title: 'Promote by email, LinkedIn and phone.',
          description: 'Invitations reach executives through the channel they answer.',
        },
        {
          number: '03',
          title: 'Run reminders that protect attendance.',
          description:
            'Timed reminders and personal follow-up bring registrants into the room.',
        },
        {
          number: '04',
          title: 'Brief your host.',
          description:
            'You see who is registered by account and role before you go live.',
        },
        {
          number: '05',
          title: 'Follow up on participation.',
          description:
            'Attendees, no-shows and people who asked questions each get a different next step.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'Registrants from your target accounts',
          spec: '',
        },
        {
          title: 'Attendee records delivered to your sales team with role and engagement',
          spec: '',
        },
        {
          title: 'Follow-up sequences by attendance',
          spec: '',
        },
        {
          title: 'A post-event report by account',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'The room is full of people you want to sell to.',
        'Hosts speak to the audience that matters.',
        'Sales follows up on real conversations.',
        'Target accounts that attend are easy to see.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on attendance rate, target accounts attending, questions and engagement by role, and meetings after the event.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'The room was full of the accounts and roles we wanted to reach, and sales got a clear record of who attended and what they asked.',
          author: 'VP, Demand Generation, Enterprise HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'We stopped counting registrants and started counting target accounts in the room. That changed how we follow up.',
          author: 'Demand Generation Manager, SMB HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Fill my',
      headingHighlight: 'next webinar',
      copy: 'Tell us the date and topic. We will show you the accounts and roles we would invite.',
      ctaLabel: 'Fill my next webinar',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'Do you host the webinar?',
          answer:
            'Typically you host on your own platform. We bring the right audience to it and hand back the attendee data.',
        },
        {
          question: 'Can you support in-person events?',
          answer:
            'Yes. The approach is the same: invite the right accounts and roles, then follow up on who came.',
        },
        {
          question: 'How do you keep irrelevant registrants out?',
          answer:
            'We invite from your target accounts and check registrants against your ICP before the event.',
        },
        {
          question: 'When should we start?',
          answer:
            'As early as you can. The earlier we start, the more time we have to reach the right executives.',
        },
      ],
    },
  },
  {
    slug: 'crm-data-health',
    group: 'Channels & Data',
    shortName: 'CRM Data Health',
    title: 'CRM Data Health',
    tagline: 'Make your contact data something your team can trust.',
    seo: {
      title: 'B2B Data Cleansing Services | Contact Data Health',
      description:
        'Clean, verify and enrich the contact data your team works from. Remove duplicates, fix gaps and set rules that keep it clean.',
      keywords: [
        'B2B data cleansing',
        'contact data hygiene',
        'database cleansing services',
        'data deduplication',
        'B2B data enrichment',
        'data quality services',
      ],
    },
    hero: {
      eyebrow: '',
      title: 'Make your contact data something',
      highlight: 'your team can trust',
      subtitle:
        'We remove duplicates, correct outdated records and fill the gaps that break routing and reporting.',
      primaryCtaLabel: 'Audit my contact data',
      secondaryCtaLabel: 'See a sample audit report',
      secondaryCtaHref: '#sample-audit-report',
      heroScene: 'crm-aquarium',
      proofPoints: [
        { value: '99.8%', label: 'contact verification rate.' },
        {
          value: 'Cleanup that ties every record',
          label: 'to its account and buying group.',
        },
      ],
      snapshotMetric: {
        value: '99.8%',
        label: 'Contact verification rate',
        note: '',
      },
    },
    problem: {
      kicker: 'The problem',
      heading: '',
      lead: 'Stale and duplicate records send leads to the wrong owner and distort your forecast.',
      painPoints: [
        {
          title: '',
          detail: 'The same person appears three times with three owners.',
        },
        {
          title: '',
          detail: 'Missing fields break routing, scoring and territory rules.',
        },
        {
          title: '',
          detail: 'Reps do not trust the data, so they keep their own spreadsheets.',
        },
        {
          title: '',
          detail: 'Bounces and wrong numbers waste outreach and hurt sender reputation.',
        },
      ],
    },
    whatWeDo: {
      kicker: 'What we do',
      heading: '',
      intro: '',
      steps: [
        {
          number: '01',
          title: 'Audit the database.',
          description:
            'We measure duplicates, missing fields, bounce risk and ownership gaps.',
        },
        {
          number: '02',
          title: 'Merge and standardize.',
          description:
            'We merge duplicate records and standardize fields so reports line up.',
        },
        {
          number: '03',
          title: 'Refresh and enrich.',
          description:
            'We update contacts and company details and tie each person to the account and buying group.',
        },
        {
          number: '04',
          title: 'Set rules that stop bad data returning.',
          description:
            'Entry rules, matching rules and routing checks keep your contact data clean.',
        },
        {
          number: '05',
          title: 'Keep watching.',
          description: 'We review data health on a schedule and report what changed.',
        },
      ],
    },
    whatWeGet: {
      kicker: 'What you get',
      heading: '',
      intro: '',
      deliverables: [
        {
          title: 'A cleansed database',
          spec: '',
        },
        {
          title: 'An audit report with before and after numbers',
          spec: '',
        },
        {
          title: 'Matching and routing rules',
          spec: '',
        },
        {
          title: 'A data health report on a schedule you choose',
          spec: '',
        },
      ],
      payloadPreview: {
        label: '',
        fields: [],
      },
    },
    result: {
      kicker: 'The results',
      heading: '',
      summary: '',
      outcomeBullets: [
        'Leads reach the right owner.',
        'Forecasts rest on records that are correct.',
        'Reps trust the data and stop keeping side lists.',
        'Outreach reaches real people.',
      ],
      stats: [],
    },
    howWeMeasure: {
      kicker: 'How we measure',
      heading: '',
      intro:
        'We report on duplicate rate, field completeness, bounce rate and routing accuracy.',
      metrics: [],
    },
    proof: {
      kicker: 'Proof',
      heading: '',
      note: '',
      testimonials: [
        {
          quote:
            'The audit showed us how many duplicates were sending leads to the wrong owner. After the cleanup, our routing and our reports finally matched.',
          author: 'Director, Lead Generation, Enterprise ERP Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
        {
          quote:
            'We had three versions of the same contact across our files. One clean, verified set made our outreach easier to trust.',
          author: 'Lead Generation Manager, SMB HRMS Software Provider',
          role: '',
          company: '',
          outcome: '',
        },
      ],
    },
    cta: {
      headingLine: 'Audit my',
      headingHighlight: 'contact data',
      copy: 'Give us read access to a sample of your records. We will return an audit showing duplicates, gaps and the routing problems they cause.',
      ctaLabel: 'Audit my contact data',
    },
    faq: {
      kicker: 'FAQ',
      heading: '',
      items: [
        {
          question: 'What systems and file types do you work with?',
          answer:
            'Spreadsheets, exports and the sales tools your team already uses. Tell us what you have and we will confirm how we work with it.',
        },
        {
          question: 'Will you change records without approval?',
          answer:
            'No. We agree the merge and update rules with you first, and we keep a log of every change.',
        },
        {
          question: 'How long does a cleanse take?',
          answer:
            'It depends on the size of the database and the number of issues. The audit gives you a timeline before any changes are made.',
        },
        {
          question: 'How do you keep data clean afterward?',
          answer:
            'Entry and matching rules stop new duplicates and gaps, and a scheduled data health report shows where problems return.',
        },
      ],
    },
  },
] as const;

export const SERVICE_OFFERING_SLUGS: readonly string[] = SERVICE_OFFERING_PAGES.map(
  (page) => page.slug,
);

export function getServiceOfferingBySlug(
  slug: string,
): ServiceOfferingPageConfig | undefined {
  return SERVICE_OFFERING_PAGES.find((page) => page.slug === slug);
}
