const fs = require('fs');
const path = require('path');

const storePath = path.join(__dirname, '../apps/web/.data/cms-store.json');
const store = JSON.parse(fs.readFileSync(storePath, 'utf8'));

const newPost = {
  id: 'art-buying-group-2027',
  slug: 'buying-group-marketing-2027',
  title: 'Thirteen People in the Room: Why Single-Contact Lead Models Break in 2027',
  excerpt:
    'Forrester finds 13 internal stakeholders and nine outside influencers in a typical B2B purchase. See why one-contact lead models fail and what to do instead.',
  categoryId: 'cat-10',
  categoryName: 'Account strategy',
  authorId: 'author-1',
  authorName: 'DemandFlow Editorial Team',
  authorRole: 'Demand Architecture Desk',
  authorPhoto: '/images/brand/demandflow-logo.svg',
  status: 'published',
  publishedAt: '2026-12-19',
  publishedLabel: 'Dec 19, 2026',
  readingTimeMinutes: 7,
  featured: false,
  isSampleContent: false,
  coverImage: '/images/blog/cover-02-buying-group-abm.jpg',
  coverAlt: 'Buying committee roles mapped around an enterprise account',
  tags: ['Buying Groups', 'ABM', 'Stakeholder Mapping'],
  sections: [
    {
      heading: 'Introduction',
      paragraphs: [
        'Think about the last enterprise software deal you lost. Who was the name on your lead record? Probably the person who downloaded something. Who made the decision? Probably someone you never spoke with.',
        "Forrester's State of Business Buying 2026 puts numbers on it. A typical purchase is influenced by 13 internal stakeholders and nine external participants. When the purchase includes generative AI features, the buying group doubles in size, to 14 people from seven. Procurement is a decision maker in 53% of buying cycles and engages from the start, and the C-suite is named as a decision maker in a majority of them. Gartner's longer-running guidance puts a complex solution purchase at six to ten decision makers.",
        'Numbers differ by study and by deal size, but the direction is the same. Buying is a group activity, and the group keeps getting bigger.',
      ],
    },
    {
      heading: 'Why one contact is not enough',
      paragraphs: [
        'A lead model built around one name assumes that person can sell for you inside the account. They cannot. They have to explain your product to finance, security, IT, procurement and the line-of-business owner, and each of those people asks a different question.',
        'Consider what a champion has to do after a great first call. They need to write a business case, answer security questionnaires, get legal comfortable with terms and keep a busy executive engaged. Each of those tasks is easier when the other people in the account already know who you are and have seen material that speaks to their concerns. Without that groundwork, the champion carries the whole deal alone, and most people cannot do that for long.',
        'Group size also changes how deals fail. Intentsify, citing Gartner\'s 2025 research, reports that 74% of buying teams experience unhealthy conflict, and that teams that reach consensus are about 2.5 times more likely to call the outcome a high-quality decision. When your only champion cannot get the group to agree, the deal stalls, and it looks like a no-decision loss to your pipeline report.',
        'The good news from Forrester is that large groups are not all bad news. Among buyers with six or more internal participants, 94% said larger groups delivered clear benefits, such as broader perspectives and a better ability to secure budget. Large groups can be won, but only by engaging more than one person.',
      ],
    },
    {
      heading: 'Who is in the room',
      paragraphs: [
        'The exact cast depends on the purchase. For an ERP or HRMS decision at a mid-sized or enterprise company, the roles often include these.',
        'Economic owner. A CFO or head of finance who tests payback and total cost.',
        'Functional owner. The VP or Director who lives with the system, such as HR, operations or supply chain.',
        'Technical owner. IT, security and architecture leads who review integrations and data handling.',
        'Procurement and legal. The people who review contracts, pricing structure and vendor risk.',
        'End-user champions. Managers and power users who will adopt or resist the change.',
        'External influencers. Peers, analysts, integrators and review communities outside the company.',
      ],
    },
    {
      heading: 'What buying group marketing looks like',
      paragraphs: [
        'Buying group marketing starts with the account, not the lead. We map the roles likely to be involved, find verified contact details for each, and give every role content that answers its own question. A Director of HR Technology cares about adoption. A CFO cares about payback. Security cares about data handling.',
        'Programmatic ABM keeps the whole account seeing consistent messages across channels while sales works the people who are ready to talk. The goal is not to flood the account. It is to make sure that when your champion forwards a link, the next person who opens it finds something written for them.',
        'Sequence matters too. The role that found you first usually needs something they can forward: a short summary, a plain comparison and a clear answer on pricing structure. Technical and procurement roles tend to engage later, so material for them should be ready but not pushed too early. A good program watches which roles are active and adjusts, instead of running every role through the same calendar.',
      ],
    },
    {
      heading: 'How to measure coverage',
      paragraphs: [
        'Contact counts tell you little. These measures tell you more.',
        'Role coverage. Of the roles you expect in this type of deal, how many have you reached at each account?',
        'Engagement depth. How many roles have engaged with content, attended an event or replied to outreach?',
        'Progression. Are more roles engaging over time, and are accounts moving toward opportunity?',
      ],
    },
    {
      heading: 'An illustrative scenario',
      paragraphs: [
        'Picture a hypothetical SMB HRMS provider targeting 200 mid-sized companies. The old approach captured one HR manager per account who downloaded a guide. Sales called that person, got a polite reply and heard nothing for weeks.',
        'The new approach starts by defining five roles for the deal: HR leader, finance approver, IT reviewer, payroll lead and an executive sponsor. The team finds verified contacts for each at the top accounts and sends role-specific content: an adoption guide for HR, a payback model for finance, a data security summary for IT. Sales gets a view showing which roles at each account have engaged.',
        'When the HR manager asks for a demo, the rep already knows the finance lead read the payback model last week and that IT has not engaged. The demo plan changes, and so does the follow-up.',
      ],
    },
    {
      heading: 'What to do next',
      paragraphs: [
        'Map roles before you launch. Define the six to ten roles that usually take part in a purchase for each target account type.',
        'Measure coverage, not contacts. Track how many roles at each account you have reached and how many have engaged.',
        'Write for each role. One message cannot answer the questions of finance, security and operations at once.',
        'Give sales the map. Reps should see who is involved, what each person has read and who is still missing.',
        'Plan for procurement early. Prepare pricing, contract and security materials before the question arrives.',
      ],
    },
    {
      heading: 'Common questions',
      paragraphs: [
        'How many people should we target per account? Start with the six to ten roles your deals usually involve and adjust from there. For SMB accounts the group is often smaller, so three to five roles may be enough.',
        'What if we only have one contact at an account? Use that person as your guide. Ask who else will weigh in, share role-specific material they can forward and look for verified contacts for the missing roles.',
        'Does this work for SMB deals? Yes, with a lighter touch. SMB groups are smaller, but a founder, a finance lead and an operations owner still have to agree. Programmatic reach helps small sales teams cover more roles without adding headcount.',
        'Curious how many roles you reach at your top 25 accounts? Talk to Our Sales Team at sales@demandflowmedia.com.',
      ],
    },
    {
      heading: 'Sources',
      paragraphs: [
        "Forrester, The State of Business Buying 2026 (press release, January 21, 2026); Digital Commerce 360 coverage of the Forrester report; Intentsify, How B2B Buying Groups Are Evolving (December 2025); Gartner buying group guidance.",
      ],
    },
  ],
  updatedAt: '2026-12-19T10:00:00.000Z',
};

if (store.blogs.some((b) => b.slug === newPost.slug)) {
  console.log('already exists, skipping');
  process.exit(0);
}

store.blogs.unshift(newPost);

if (!store.categories.some((c) => c.id === 'cat-10')) {
  store.categories.push({
    id: 'cat-10',
    name: 'Account strategy',
    slug: 'account-strategy',
    description:
      'Buying groups, committee coverage and account-level strategy for complex B2B deals.',
    createdAt: '2026-12-19T10:00:00.000Z',
  });
}

fs.writeFileSync(storePath, JSON.stringify(store, null, 2) + '\n', 'utf8');
console.log('inserted', newPost.slug, '| total blogs:', store.blogs.length);
