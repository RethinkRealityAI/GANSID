/**
 * Congress hub. Source: inheritedblooddisorders.world /congress-2026 and its
 * sub-pages (co-chairs, host venue, opportunities, committees, sponsors) plus
 * the 2023-2025 Congress pages, captured 19 Nov 2026. Copy is condensed but the
 * facts are the site's own.
 */
const WP = 'https://inheritedblooddisorders.world/wp-content/uploads';

export const congressHero = {
  eyebrow: '4th GANSID Congress · 23–25 October 2026',
  title: ['Thank you,', 'Hyderabad'],
  lede: 'Clinicians, researchers, patient organizations, industry partners, policymakers and global health agencies met at HICC for the first in-person GANSID Congress: a cross-disease platform for inherited blood disorders.',
  photo: '/photos/congress-stage.webp',
  photoAlt: 'The main stage at the GANSID Congress 2026 in Hyderabad',
};

export const congressFacts = [
  { value: '4th', label: 'GANSID Congress' },
  { value: '1st', label: 'held in person' },
  { value: '3', label: 'days at HICC, Hyderabad' },
  { value: '4', label: 'scientific and health system priorities' },
];

export const theme =
  'From Innovation to Implementation: Bridging Science and Access in Inherited Blood Disorders.';

export const focus = [
  { icon: 'Dna', title: 'Emerging therapies', body: 'Curative approaches, including gene and cellular therapies.', tone: 'red' },
  { icon: 'Droplets', title: 'Transfusion & comprehensive care', body: 'Advances in transfusion medicine and comprehensive care.', tone: 'coral' },
  { icon: 'Globe', title: 'Implementation science', body: 'Health system integration in low- and middle-income countries.', tone: 'teal' },
  { icon: 'HeartHandshake', title: 'Patient-centred outcomes', body: 'Quality of life and community engagement.', tone: 'navy' },
] as const;

export const coChairs = {
  intro:
    'This Congress represents more than a scientific meeting. It is a strategic platform for advancing equity, accelerating innovation, and strengthening health systems, especially in regions where the burden of hemoglobinopathies remains significant.',
  pillars: [
    {
      title: 'Scientific excellence',
      body: 'Cutting-edge research across clinical care, implementation science, novel therapeutics, gene and cell therapies, diagnostics, and health systems innovation, with global experts alongside emerging investigators.',
    },
    {
      title: 'Equity and access',
      body: 'Addressing disparities in diagnosis, treatment, and long-term care, with special focus on scalable care models aligned with the WHO Universal Health Coverage frameworks.',
    },
    {
      title: 'Collaboration and impact',
      body: 'Convening clinicians, researchers, policymakers, public health leaders, patient advocates, and industry innovators, and strengthening South–South and North–South collaboration.',
    },
  ],
  people: [
    { name: 'Dr. Dipty Jain', role: 'Congress Co-Chair', photo: `${WP}/2026/03/Dr.-Dipty-Jain-150x150.jpeg` },
    { name: 'Dr. Jameela Sathar', role: 'Congress Co-Chair', photo: `${WP}/2026/03/Dr.-Jameela-Sathar-150x150.jpg` },
  ],
};

export const whyIndia = {
  lede: 'The WHO South-East Asia Region carries one of the highest global burdens of hemoglobinopathies, particularly sickle cell disease and thalassemia. Hosting in India was grounded in scientific urgency and regional relevance.',
  points: [
    'India has one of the largest populations affected by sickle cell disease in the world.',
    'High-prevalence states include Maharashtra, Madhya Pradesh, Chhattisgarh, Odisha, Gujarat, and parts of Telangana.',
    'Sickle cell disease disproportionately affects tribal and underserved populations.',
    'Thailand, Myanmar, Bangladesh, Indonesia and Sri Lanka carry a significant thalassemia burden.',
  ],
  missions: [
    { year: '2047', label: 'National Sickle Cell Elimination Mission' },
    { year: '2035', label: 'Thalassemia-free India' },
  ],
  venue:
    'The Hyderabad International Convention Centre is one of India’s premier convention facilities, in a city that is a global hub for life sciences, biotechnology, pharmaceuticals and clinical research.',
};

export const features = [
  {
    tag: 'Exhibition hall',
    title: 'Knowledge on Display',
    body: 'A showcase of textbooks, treatment protocols, registry reports, patient education materials and memoirs authored by registered delegates.',
    icon: 'Layers',
  },
  {
    tag: 'Photography exhibition',
    title: 'Through the Lens',
    body: 'Delegates’ photographs in three categories: The Microscopic Canvas, Faces of Resilience, and Advocacy in Action. Delegates voted for the People’s Choice award.',
    icon: 'Eye',
  },
  {
    tag: 'Industry',
    title: 'Exhibition & VIP suites',
    body: 'Space-only and shell scheme booths, plus private meeting suites on the exhibition floor for executive and investigator meetings.',
    icon: 'Building2',
  },
  {
    tag: 'Media',
    title: 'Press room',
    body: 'Complimentary press registration for professional journalists, reporters and videographers, up to two per outlet.',
    icon: 'Megaphone',
  },
] as const;

export const gallery = [
  { src: '/photos/d1-gansid2026.webp', alt: 'Delegates gathered behind the GANSID 2026 letters' },
  { src: '/photos/congress-keynote.webp', alt: 'A keynote speaker at the podium' },
  { src: '/photos/congress-welcome-arch.webp', alt: 'The welcome arch at HICC' },
  { src: '/photos/d2-speakers.webp', alt: 'Speakers on a panel' },
  { src: '/photos/congress-exhibition-tscs.webp', alt: 'An exhibition booth on the Congress floor' },
  { src: '/photos/d1-launch.webp', alt: 'A launch moment on stage' },
  { src: '/photos/d2-question.webp', alt: 'A delegate asking a question from the floor' },
  { src: '/photos/congress-leaders.webp', alt: 'GANSID leaders together at the Congress' },
  { src: '/photos/d1-booth.webp', alt: 'Delegates at a booth in the exhibition room' },
  { src: '/photos/congress-registration.webp', alt: 'The registration desk' },
];

export const committees = {
  scientific: [
    'Hanny Al-Samkari', 'Kareem Karassery', 'Dr. Bhupesh Jain', 'Dr. Caterina Minniti', 'Kristin Reinhart',
    'Carl Lander', 'Prof. Adekunle Adekile', 'Dr. Andrea Cervi', 'Alejandra Watson', 'Dr. G Padma', 'Dr. Suman Jain',
  ],
  local: ['Dr. Suman Jain', 'Chandra Kant Agarwal', 'Ravi Kumar Allam', 'Ratnavali Kottapalli', 'Manoj Rupani'],
};

export const sponsors = [
  { tier: 'Gold sponsor', name: 'Pfizer', href: 'https://www.pfizer.ca/en' },
  { tier: 'Bronze sponsor', name: 'Agios', href: 'https://www.agios.com' },
];

export const editions = [
  {
    year: '2023',
    name: 'Inaugural Congress',
    format: 'Virtual · 20–21 October',
    body: 'Two days of presentations under the theme “There is Power in the Collective”, co-chaired by Lanre Tunji-Ajayi and Dr. Adekunle Adekile.',
  },
  {
    year: '2024',
    name: '2nd Congress',
    format: 'Virtual · two days',
    body: 'Focused on equitable access to new therapies: gene therapy, registries, clotting factors, iron chelators, and a WHO day for inherited blood disorders.',
  },
  {
    year: '2025',
    name: '3rd Congress',
    format: 'Virtual · 14–15 November',
    body: 'Gene therapy, sickle cell pain, bleeding disorders, PKD, transition of care, Fanconi and aplastic anemia, and a global sickle cell registry.',
  },
  {
    year: '2026',
    name: '4th Congress',
    format: 'In person · 23–25 October · HICC, Hyderabad',
    body: 'From Innovation to Implementation: Bridging Science and Access in Inherited Blood Disorders.',
  },
];

/** Picflow galleries shared by GANSID (Day 1-3 halls and exhibition room). */
export const photosUrl = '/media/albums/congress-2026';
