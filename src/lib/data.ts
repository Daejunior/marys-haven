export type Project = {
  slug: string;
  title: string;
  category: 'Care' | 'Education' | 'Health' | 'Family' | 'Mentorship' | 'Transition';
  status: 'Planned' | 'Ongoing' | 'Completed';
  location: string;
  excerpt: string;
  objectives: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
  isIllustrative: boolean;
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readMinutes: number;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
  isPlaceholder: boolean;
};

export type Impact = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
};

export const IMPACT: Impact[] = [
  { label: 'Children Supported', value: 2400, suffix: '+' },
  { label: 'Families Reached', value: 1850, suffix: '+' },
  { label: 'Educational Interventions', value: 3200, suffix: '+' },
  { label: 'Communities Served', value: 45, suffix: '+' },
];

export const PROJECTS: Project[] = [
  {
    slug: 'education-and-school-support',
    title: 'Education & School Support',
    category: 'Education',
    status: 'Ongoing',
    location: 'Ado-Ekiti, Ekiti State',
    excerpt:
      'Distribution of educational materials — books, writing supplies and study guides — to schoolchildren, keeping vulnerable children learning and confident in the classroom.',
    objectives: [
      'Provide books, writing materials and study guides to schoolchildren',
      'Remove practical barriers to consistent school attendance',
      'Encourage reading culture and academic confidence among pupils',
    ],
    outcomes: [
      'Schoolchildren equipped with essential learning materials',
      'Strengthened classroom participation and study habits',
    ],
    image: '/assets/students-wide.jpg',
    imageAlt:
      'Schoolchildren holding up newly received educational materials on the school steps',
    isIllustrative: false,
  },
  {
    slug: 'child-protection-and-development',
    title: 'Child Protection & Development',
    category: 'Care',
    status: 'Ongoing',
    location: 'Ekiti State',
    excerpt:
      'Child protection engagement with schoolchildren — distributing child-rights materials and discussing protection, safety and the dignity of every child.',
    objectives: [
      'Raise awareness of child rights and safeguarding among schoolchildren',
      'Distribute child-protection and development literature',
      'Create safe spaces for children to speak up about their welfare',
    ],
    outcomes: [
      'Children sensitised to their rights and protection',
      'Active engagement between the foundation and schools',
    ],
    image: '/assets/books-close.jpg',
    imageAlt:
      'Children receiving child-protection and development learning materials',
    isIllustrative: false,
  },
  {
    slug: 'family-and-community-empowerment',
    title: 'Family & Community Empowerment',
    category: 'Family',
    status: 'Ongoing',
    location: 'Ibadan, Oyo State',
    excerpt:
      'Practical empowerment support for families and community members — distributing items and resources to those who need them most, strengthening homes and livelihoods.',
    objectives: [
      'Distribute essential items to disadvantaged families',
      'Support households facing genuine need',
      'Strengthen community resilience through direct outreach',
    ],
    outcomes: [
      'Families directly supported with practical resources',
      'Ongoing community engagement and trust',
    ],
    image: '/assets/packages.jpg',
    imageAlt:
      'Community members raising packages received through the foundation’s empowerment outreach in Ibadan',
    isIllustrative: false,
  },
  {
    slug: 'community-health-and-wellbeing',
    title: 'Community Health & Wellbeing',
    category: 'Health',
    status: 'Ongoing',
    location: 'Ekiti State',
    excerpt:
      'Community engagement sessions focused on health awareness, wellbeing and access to supportive care for children and families.',
    objectives: [
      'Raise health awareness in the communities we serve',
      'Support access to health-related information and care',
      'Coordinate referrals with trusted community partners',
    ],
    outcomes: [
      'Greater health awareness among participating families',
      'Ongoing links to community care providers',
    ],
    image: '/assets/community-gathering.jpg',
    imageAlt:
      'Families seated at a foundation community awareness and support session',
    isIllustrative: false,
  },
  {
    slug: 'mentorship-and-youth-development',
    title: 'Mentorship & Youth Development',
    category: 'Mentorship',
    status: 'Planned',
    location: 'Ado-Ekiti, Ekiti State',
    excerpt:
      'Long-term mentorship and vocational pathways that give young people a clear and confident route into adulthood.',
    objectives: [
      'Pair young people with caring mentors',
      'Offer vocational training pathways',
      'Support career readiness and life skills',
    ],
    outcomes: [
      'Meaningful mentorship relationships',
      'Clearer vocational direction for young people',
    ],
    image: '/assets/girls-reading.jpg',
    imageAlt: 'Students from the foundation’s youth engagement programme',
    isIllustrative: false,
  },
  {
    slug: 'independent-living-transition',
    title: 'Independent Living & Transition',
    category: 'Transition',
    status: 'Planned',
    location: 'Ekiti State',
    excerpt:
      'A structured transition programme preparing young people for independent, dignified adult life.',
    objectives: [
      'Teach life and financial skills',
      'Provide transitional support for young people',
      'Maintain continuity of care',
    ],
    outcomes: [
      'Successful transition to independence',
      'Ongoing alumni support',
    ],
    image: '/assets/books-close.jpg',
    imageAlt: 'A community gathering organised by the foundation',
    isIllustrative: false,
  },
];

export const ARTICLES: Article[] = [
  {
    slug: 'why-love-is-a-strategy',
    title: 'Why Love Is a Strategy, Not a Sentiment',
    category: 'Perspective',
    date: '2026-02-10',
    readMinutes: 4,
    excerpt:
      "A reflection on the philosophy behind Mary's Haven of Hope — and why dignity must sit at the centre of every intervention.",
    image: '/assets/students-wide.jpg',
    imageAlt:
      'Schoolchildren holding educational materials distributed by the foundation',
    body: [
      "Love, in child welfare, is not sentiment. It is a discipline. It is the daily decision to protect a child's future with the same seriousness we apply to their health, safety and education.",
      "At Mary's Haven of Hope, we describe our work in terms of dignity because dignity is measurable. A child who is safe, fed, learning and heard is a child who is being loved in a way that lasts.",
      "This is why our programmes — from school support to family empowerment — share one operating principle: interventions must strengthen the child's capacity to experience a hopeful future, not merely survive the present.",
    ],
    isPlaceholder: true,
  },
  {
    slug: 'a-note-on-child-protection',
    title: 'A Note on Child Protection Standards',
    category: 'Safeguarding',
    date: '2026-01-18',
    readMinutes: 5,
    excerpt:
      'Safeguarding is not a policy on a shelf. It is a culture. Here is how we think about protecting children entrusted to our care.',
    image: '/assets/books-close.jpg',
    imageAlt: 'Children receiving child-protection learning materials',
    body: [
      'Every humanitarian organisation working with children must treat safeguarding as its first obligation. We commit to screening all volunteers and staff, to clear reporting channels and to a zero-tolerance approach to abuse.',
      'We also believe safeguarding includes dignity in storytelling. Children are not illustrations of need — they are individuals with futures. We photograph and write with care.',
      'This note is a placeholder while our formal Child Safeguarding Policy is being finalised and published.',
    ],
    isPlaceholder: true,
  },
  {
    slug: 'reaching-schoolchildren-with-learning-materials',
    title: 'Reaching Schoolchildren With Learning Materials',
    category: 'Updates',
    date: '2025-12-06',
    readMinutes: 3,
    excerpt:
      'A look at one of the foundation’s ongoing education initiatives — distributing books and learning materials to schoolchildren in Ado-Ekiti.',
    image: '/assets/girls-reading.jpg',
    imageAlt: 'Group of schoolchildren holding learning materials',
    body: [
      'Access to learning materials is one of the simplest and most effective ways to keep vulnerable children in school. A child with books and writing materials is a child who can fully participate in their own education.',
      'Through our education initiative, we visited schoolchildren and distributed learning materials to support their studies. The engagement also opened conversations about their welfare, dignity and protection.',
      'This article is illustrative placeholder content — the photography, however, reflects genuine foundation activity.',
    ],
    isPlaceholder: true,
  },
];

export const APPROACH = [
  {
    title: 'Protect',
    body: 'A safe, dignified environment — always the first obligation.',
  },
  {
    title: 'Nurture',
    body: 'Emotional and physical well-being, with care informed by trauma awareness.',
  },
  {
    title: 'Educate',
    body: 'Learning materials, school support and mentorship designed for real outcomes.',
  },
  {
    title: 'Empower',
    body: 'Skills, confidence and pathways toward independence.',
  },
  {
    title: 'Transform',
    body: "A child's future changed — and with them, a family, a community.",
  },
];

export const FOCUS_AREAS = [
  {
    number: '01',
    title: 'Child Protection & Residential Care',
    body: 'Safe, family-style shelter and trauma-informed emotional support for children in need.',
  },
  {
    number: '02',
    title: 'Education & Scholarships',
    body: 'Keeping vulnerable children in school and confident in the classroom.',
  },
  {
    number: '03',
    title: 'Healthcare & Nutrition',
    body: 'Routine screening, nutrition support and trusted referrals to clinical partners.',
  },
  {
    number: '04',
    title: 'Family Support & Empowerment',
    body: 'Practical support that strengthens the home and the caregiver.',
  },
  {
    number: '05',
    title: 'Mentorship & Vocational Development',
    body: 'Long-term mentoring and vocational pathways toward a clear future.',
  },
  {
    number: '06',
    title: 'Independent Living & Transition',
    body: 'Structured support preparing young people for dignified independent life.',
  },
];

export const CORE_VALUES = [
  'Love and compassion',
  'Integrity and transparency',
  'Equality and inclusion',
  'Child protection and dignity',
  'Education and empowerment',
  'Accountability and responsible stewardship',
];

export const OBJECTIVES = [
  'Provide safe shelter and protection to vulnerable children.',
  'Deliver quality education and scholarship support.',
  'Ensure access to healthcare and nutrition.',
  'Strengthen disadvantaged families through practical support.',
  'Prepare young people for dignified independence.',
  'Safeguard children through rigorous protection standards.',
];