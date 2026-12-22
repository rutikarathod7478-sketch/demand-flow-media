export interface ContactFaqItem {
  question: string;
  answer: string;
}

export const CONTACT_FAQ_ITEMS: readonly ContactFaqItem[] = [
  {
    question: 'What is a Signal Audit?',
    answer:
      'A short working session where we map intent signals across a sample of your target accounts and show you the first accounts we would pursue, before you commit to a retainer.',
  },
  {
    question: 'Which team will reply?',
    answer:
      'Service and audit requests go to our sales team. General questions go to the info mailbox. Privacy, data protection and legal matters go to the dedicated addresses above.',
  },
  {
    question: 'How do I ask you to delete or stop using my data?',
    answer:
      'Write to privacy@demandflowmedia.com. You can also reach our Data Protection Officer at dpo@demandflowmedia.com. Your rights are explained in our Privacy Policy.',
  },
] as const;
