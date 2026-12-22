export interface FaqItemData {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItemData[] = [
  {
    id: 'iqa-vs-mql',
    question: 'What is an IQA, and how is it different from an MQL?',
    answer:
      'An Intent-Qualified Account is identified by active research signals, such as pricing page visits, competitor comparisons, and hiring patterns, before a form fill. An MQL is usually triggered by a content download or webinar. IQAs are further along in the buying journey, even though they have not raised their hand yet.',
  },
  {
    id: 'bant-framework',
    question: 'Do you still use BANT?',
    answer:
      'We use BANT as one input, not the whole answer. For modern buying groups, we layer signal context on top of qualification frameworks: why is this account in-market now? Some teams call this signal-qualified or context-qualified. The label matters less than the discipline of asking whether this signal points to a problem we solve.',
  },
  {
    id: 'sal-importance',
    question: 'What is a SAL, and why does it matter?',
    answer:
      'A Sales Accepted Lead is the handoff point where sales reviews a lead from marketing and explicitly accepts it for follow-up. It creates accountability on both sides. Marketing knows whether leads are actually accepted. Sales knows what qualified means.',
  },
  {
    id: 'programmatic-abm',
    question: 'What is Programmatic ABM, and how is it different from regular ABM?',
    answer:
      'Regular ABM often means one-to-one manual outreach to a short list. Programmatic ABM uses data and automation to deliver role-specific ads and messages to every stakeholder inside 100 to 1,000 target accounts, across display, LinkedIn, retargeting, and native channels. You get ABM precision at scale, without adding SDR headcount.',
  },
  {
    id: 'smb-fit',
    question: 'We are an SMB. Is this overkill?',
    answer:
      'No. Signal-based targeting matters more for SMB teams with limited sales capacity, because you cannot afford to chase accounts that are not in-market. IQA and PQL frameworks help your reps focus on the accounts most likely to convert this quarter.',
  },
];

