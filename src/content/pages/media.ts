/**
 * Videos and photo albums. Source: /the-videos and its four listing pages
 * (/advocacy-videos, /congress-videos, /global-meetings-videos,
 * /webinar-videos), /congress-clinician-webcast-videos, /pictures and the
 * photo-gallery pages, captured 19 Nov 2026. Titles are tidied from the
 * YouTube titles; descriptions are condensed from GANSID's own YouTube
 * descriptions. Every video is on GANSID's YouTube channel.
 */

export type VideoKind = 'congress' | 'webinar' | 'meeting' | 'advocacy' | 'awareness';

export const videoKinds: { id: VideoKind; label: string; line: string }[] = [
  { id: 'congress', label: 'Congress sessions', line: 'Plenaries, clinician and community tracks from GANSID’s annual Congress' },
  { id: 'webinar', label: 'Webinars', line: 'The GANSID webinar series and World Inherited Blood Disorders Day webinars' },
  { id: 'meeting', label: 'Global meetings', line: 'Stakeholder meetings and media coverage in the regions' },
  { id: 'advocacy', label: 'Advocacy', line: 'Policy moments, from the Canadian Senate to the WHO' },
  { id: 'awareness', label: 'Awareness days', line: 'Messages and member activities for World Inherited Blood Disorders Day' },
];

export type Video = {
  id: string; // YouTube id
  kind: VideoKind;
  title: string;
  /** Short context line: edition, track or date. */
  meta?: string;
  people?: string;
  summary?: string;
};

export const videos: Video[] = [
  // Congress 2025
  {
    id: 'BM3F9AogQ68',
    kind: 'congress',
    title: 'The future of gene therapy in inherited blood disorders',
    meta: 'Congress 2025 · Plenary',
    people: 'Dr. Julie Kanter and Dr. Sarah Patterson, moderated by Dr. Leonard A. Valentino',
    summary: 'Current innovations and future directions in gene therapy for hemoglobinopathies and bleeding disorders.',
  },
  {
    id: '2lBjUdBo08o',
    kind: 'congress',
    title: 'Transition of care from pediatric to adult services',
    meta: 'Congress 2025 · Plenary',
    summary: 'Clinicians and patient partners on bridging gaps in pediatric-to-adult transition care, psychosocial needs and lived experience.',
  },
  {
    id: 'didhNiqcYQ4',
    kind: 'congress',
    title: 'Comparing guidelines for blood and blood product management',
    meta: 'Congress 2025 · Plenary',
    summary: 'A comparative look at blood and blood product management across Nigeria, Malaysia and Canada, with experts from each country.',
  },
  {
    id: 'hNdjq1UzCfM',
    kind: 'congress',
    title: 'Important advances in the management of bleeding disorders',
    meta: 'Congress 2025 · Clinician track',
    people: 'Dr. Leonard A. Valentino and Dr. Sarah O’Brien, moderated by Prof. Theresa Nwagha',
    summary: 'Global challenges and advances in managing bleeding disorders, including care for women and girls.',
  },
  {
    id: 'qtLjFOF_Ex0',
    kind: 'congress',
    title: 'Aplastic anemia: what is it?',
    meta: 'Congress 2025 · Community track',
    people: 'Dr. Derek Chan and Ms. Kristin Reinhart',
    summary: 'Diagnosis and living with aplastic anemia, with lessons for the next generation.',
  },
  {
    id: 'V8XLViE3sTU',
    kind: 'congress',
    title: 'Creating a novel research program',
    meta: 'Congress 2025 · Community track',
    people: 'Dr. Michael Recht',
    summary: 'A case study from the National Bleeding Disorders Foundation on building innovative research programs.',
  },
  // Congress 2024
  {
    id: 'IaY55Kd-Qvk',
    kind: 'congress',
    title: 'Registries in inherited blood disorders',
    meta: 'Congress 2024',
    people: 'Dr. Titi Adeyemo, Joakim Söderberg and Lanre Tunji-Ajayi, M.S.M',
    summary: 'Registry experience and the importance of data collection in low- and middle-income countries, the phases of a registry, and the registry vision for inherited blood disorders.',
  },
  {
    id: 'DS9a-cVTmFs',
    kind: 'congress',
    title: 'Improving access to non-curative therapies',
    meta: 'Congress 2024',
    people: 'Prof. Leon Tshilolo, Dr. Shipra Kaicker and Dr. Ziad Solh',
    summary: 'Increasing hydroxyurea use worldwide, access to factors in hemophilia, and access to iron chelators in beta-thalassemia major.',
  },
  {
    id: 'nBglkgOyZeE',
    kind: 'congress',
    title: 'WHO guidance framework on sickle cell disease management in sub-Saharan Africa',
    meta: 'Congress 2024',
  },
  {
    id: '9oUBDU-n68g',
    kind: 'congress',
    title: 'Forward together: collective action to amplify impact in research',
    meta: 'Congress · Industry Alliance Symposium',
    people: 'Moderated by Dr. Sandra Newton and Dr. Eydith Ortiz',
    summary: 'Industry partners, clinicians and patient advocates from the inherited blood disorders community.',
  },
  // Congress 2023
  { id: 'hRVyTKl_WKM', kind: 'congress', title: 'The power in the collective: the vision for GANSID', meta: 'Congress 2023' },
  {
    id: 'OYDkXkYU-eY',
    kind: 'congress',
    title: 'Screening and diagnosis: opportunities for cross-country collaboration',
    meta: 'Congress 2023',
  },
  { id: 'HCwu5do8WWA', kind: 'congress', title: 'North America, Latin America and Caribbean capacity-building workshop', meta: 'Congress 2023' },

  // Webinars
  {
    id: 'NUAtY-ShKBc',
    kind: 'webinar',
    title: 'Bridging the gap: advocacy, early diagnosis and equitable access',
    meta: 'World Inherited Blood Disorders Day webinar · 17 Oct 2026',
    people: 'Dr. Alayo Sopekan, Mr. Prem Roop Alva and Dr. Charles Senessie, moderated by Prof. Adekunle Adekile',
    summary: 'Strengthening patient advocacy, promoting early diagnosis and advancing equitable access to emerging therapies. Supported by Vertex Pharmaceuticals.',
  },
  {
    id: 'G_zHyYuesoI',
    kind: 'webinar',
    title: 'Volunteer recruitment, training and retention',
    meta: 'Webinar series · 23 Apr 2026',
    people: 'Mr. Delaney Hines',
    summary: 'Strategies for building a strong, engaged and sustainable volunteer team.',
  },
  {
    id: '7HVKXWgc4MM',
    kind: 'webinar',
    title: 'Effective communication',
    meta: 'Webinar series · 29 Jan 2026',
    people: 'Ms. Chloe Jang',
    summary: 'Practical communication strategies for advocacy with government officials and hospital administrators.',
  },
  {
    id: 'GlFE1e0DFuc',
    kind: 'webinar',
    title: 'The future of advocacy and care for inherited blood disorders',
    meta: 'World Inherited Blood Disorders Day webinar · 16 Oct 2025',
    people: 'Moderated by Ms. Josephine Sirna',
    summary: 'Global advocates, medical experts and policymakers on the future of advocacy and health care for people living with thalassemia, sickle cell disease and other inherited blood disorders.',
  },
  {
    id: 'hBQ2AnmK3WE',
    kind: 'webinar',
    title: 'Effective leadership style',
    meta: 'Webinar series · 24 Jul 2025',
    people: 'Dr. Annette Akinsete, National Director/CEO, Sickle Cell Foundation Nigeria',
    summary: 'The principles of leadership that inspire teams, strengthen organizations and advance advocacy.',
  },
  {
    id: 'NXUpKk_ZiFQ',
    kind: 'webinar',
    title: 'Developing impactful strategic workplans',
    meta: 'Webinar series · 24 Apr 2025',
    people: 'Andrew Zapfel, MPH, PMP, American Society of Hematology',
    summary: 'Creating effective, actionable workplans and aligning initiatives with organizational goals.',
  },

  // Global meetings
  {
    id: 'weNAR9P9-X8',
    kind: 'meeting',
    title: 'GANSID interview with Nigeria Television Authority',
    meta: 'Abuja, Nigeria · 2 Jun 2025',
    summary: 'Coverage of GANSID’s meeting with Nigerian stakeholders in Abuja, attended by close to 100 participants.',
  },
  {
    id: 'f8c7ELUOTxY',
    kind: 'meeting',
    title: 'Meeting on sickle cell and other inherited blood disorders',
    meta: 'Maiduguri, Nigeria · Feb 2025',
    summary: 'Held with the University of Maiduguri Teaching Hospital for government officials, clinicians, patient organizations, patients and families. Over 100 participants.',
  },
  {
    id: 'XEggoe2IUEA',
    kind: 'meeting',
    title: 'NTA coverage of the Maiduguri meeting',
    meta: 'Maiduguri, Nigeria · Feb 2025',
  },
  {
    id: 'thqmM_hzk6s',
    kind: 'meeting',
    title: 'Pre-launch consultation with patient organizations and clinicians',
    meta: 'Lagos, Nigeria · 2023',
    summary: 'One of GANSID’s consultations before its launch, held at the Sickle Cell Foundation of Nigeria’s campus in Lagos State.',
  },

  // Congress 2023 and other sessions (from /gansid-videos, /congress-videos-2, /access-the-patients-webcasts)
  { id: '3HmYBwcTEJA', kind: 'congress', title: 'Official opening and the GANSID strategic plan framework', meta: 'Congress 2023 · Day 1 plenary' },
  { id: '2wjOjbUoPoU', kind: 'congress', title: 'The power in the collective: the vision for GANSID', meta: 'Congress 2023 · Day 1 plenary', people: 'Moderated by Dr. Jennifer Bryan, University Health Network, Canada' },
  { id: 'XJ6YGzzKb28', kind: 'congress', title: 'Making the promise of innovation a reality for all: global access to gene therapy and other new therapeutic approaches', meta: 'Congress 2023 · Day 1 plenary', people: 'Moderated by Dr. Mariangella Pellegrini, ERN-EuroBloodNet' },
  { id: 'qEgIdTqJZJ0', kind: 'congress', title: 'Screening and diagnosis of inherited blood disorders: opportunities for cross-country collaborations', meta: 'Congress 2023 · Day 1 plenary', people: 'Moderated by Mr. Andrew Zapfel, American Society of Hematology' },
  { id: 'GJlPvj2BiEE', kind: 'congress', title: 'Regional workshop: North America', meta: 'Congress 2023 · Day 1 workshop', people: 'Dr. Titilope Fasipe, Dr. Leonard Valentino and Dr. Carolyn Rowley' },
  { id: 'cDlu7jQhQbE', kind: 'congress', title: 'Regional workshop: Latin America', meta: 'Congress 2023 · Day 1 workshop', people: 'Dr. Marimilia Pita and Ms. Caroline Campinas' },
  { id: 'Zs54NQA3OPE', kind: 'congress', title: 'Regional workshop: Caribbean', meta: 'Congress 2023 · Day 1 workshop', people: 'Dr. Felicia Ikolo and Dr. Jennifer Knight-Madden' },
  { id: 'DGtAMYNkKwU', kind: 'congress', title: 'Regional workshop: Asia Pacific', meta: 'Congress 2023 · Day 2 workshop', people: 'Vinita Srivastava and Prabhat Sinha' },
  { id: 'K2jIQTlOguU', kind: 'congress', title: 'Regional workshop: Europe', meta: 'Congress 2023 · Day 2 workshop', people: 'Clive Smith, Chair, National Hemophilia Society, UK' },
  { id: '5EJPV7D2lzc', kind: 'congress', title: 'Regional workshop: Middle East', meta: 'Congress 2023 · Day 2 workshop', people: 'Mr. Khaled Warwar and Mr. Zakaria Alkadhem' },
  { id: 'uiMLwBvHeJM', kind: 'congress', title: 'Regional workshop: Africa', meta: 'Congress 2023 · Day 2 workshop' },
  { id: 'BONb5C1JdJc', kind: 'congress', title: 'Expanding global data collection and clinical research: addressing gaps through collaborative initiatives', meta: 'Congress 2023 · Day 2 plenary', people: 'Moderated by Dr. Donnell Edward Ivy' },
  { id: 'w9k73aR-Pv4', kind: 'congress', title: 'Strengthening the infrastructure for care and treatment of inherited blood disorders', meta: 'Congress 2023 · Day 2 plenary', people: 'Moderated by Dr. Annette Akinsete' },
  { id: 'J1V2jvJa430', kind: 'congress', title: 'Industry Alliance Symposium: Forward Together', meta: 'Congress 2023 · Day 2 symposium', people: 'Moderated by Dr. Sandra Newton and Dr. Eydith Ortiz' },
  { id: 'dB3c1bEQUW0', kind: 'congress', title: 'Benefits and risks of curative therapies in inherited blood disorders', meta: 'Congress · Clinician track' },
  { id: 'C7QgEfNyMP0', kind: 'congress', title: 'Working together: building an interconnected alliance to advance inherited blood disorders', meta: 'Congress 2024 · Patients’ webcast' },
  { id: 'V9ypM-sOGUc', kind: 'congress', title: 'Patients’ webcast session', meta: 'Congress · Patients’ webcast' },

  // World Inherited Blood Disorders Day messages (/world-inherited-blood-disorders-day-video)
  { id: 'HsLuC_axYLw', kind: 'awareness', title: 'WIBDs Day awareness', meta: 'World Inherited Blood Disorders Day' },
  { id: 'wnyFkTbFdKc', kind: 'awareness', title: 'Thalassemia & Sickle Cell Society, India', meta: 'World Inherited Blood Disorders Day' },
  { id: 'ZQGgDW-8Zh8', kind: 'awareness', title: 'Message from the Fanconi Cancer Foundation', meta: 'World Inherited Blood Disorders Day' },
  { id: 'OUt6UxX_3_c', kind: 'awareness', title: 'Message from Bessie Calabria, President, Thalassemia Foundation of Canada', meta: 'World Inherited Blood Disorders Day' },
  { id: 'QzSR9EwbR3s', kind: 'awareness', title: 'Message from CEO Lanre Tunji-Ajayi', meta: 'World Inherited Blood Disorders Day' },
  { id: 'mBv9B9ULd10', kind: 'awareness', title: 'Message from CEO Mrs. Lanre Tunji-Ajayi, M.S.M', meta: 'World Inherited Blood Disorders Day' },
  { id: 'ZFAq9Kz1akk', kind: 'awareness', title: 'Message from the National Bleeding Disorders Foundation', meta: 'World Inherited Blood Disorders Day' },
  { id: 'TGNHEcrG-LE', kind: 'awareness', title: 'Message from Marco Herrera, MD Candidate ’27, Western University', meta: 'World Inherited Blood Disorders Day' },
  { id: 'heNj5wUIFYw', kind: 'awareness', title: 'Message from Dr. Jane Noel', meta: 'World Inherited Blood Disorders Day', summary: 'Dr. Jane Noel, Chair of the National Chronic Non-Communicable Disease Commission of Grenada, on the significance of sickle cell awareness and care in Grenada.' },
  { id: 'o_jCRFUe1fE', kind: 'awareness', title: 'WIBDs Day in Malaysia', meta: 'World Inherited Blood Disorders Day', summary: 'Patients and members of KTHA/THALASAH (Thalassaemia Society of Ampang Hospital) came together at Ampang Hospital, Malaysia.' },
  { id: 'Xv6UgHsKnvU', kind: 'awareness', title: 'WIBDs Day with Sickle Cell South Africa', meta: 'World Inherited Blood Disorders Day', summary: 'Sickle Cell South Africa joined the global community in celebrating the day.' },
  { id: 'Sai7Wr34HcE', kind: 'awareness', title: 'Message from Prof. Leon Tshilolo', meta: 'World Inherited Blood Disorders Day', summary: 'A leading voice in pediatrics and hematology from the Democratic Republic of Congo joins the #TieRedFlexArm campaign.' },
  { id: '4IYGx00XOYE', kind: 'awareness', title: 'Message from Senator Sunday Katung', meta: 'World Inherited Blood Disorders Day', summary: 'Nigerian senator representing Kaduna South Senatorial District, in support of the day.' },
  { id: 'BSLqmmNw21c', kind: 'awareness', title: 'WIBDs Day with TSCS, Hyderabad', meta: 'World Inherited Blood Disorders Day', summary: 'The Thalassemia and Sickle Cell Society led a Tie Red Ribbon awareness talk at Mallareddy University and a blood donation drive.' },
  { id: 'iWXUmTWLhqo', kind: 'awareness', title: 'WIBDs Day with Shalom Sickle Cell Foundation', meta: 'World Inherited Blood Disorders Day', summary: 'A school visit in Ibadan, Oyo State, on genotype awareness, sickle cell prevention and inherited blood disorders.' },
  { id: '7DqORUdOmMk', kind: 'awareness', title: '#TieRed campaign instructions', meta: 'World Inherited Blood Disorders Day' },
  { id: 'ME-qvNlpBP0', kind: 'awareness', title: 'World Inherited Blood Disorders Day, October 18th', meta: 'World Inherited Blood Disorders Day', summary: 'Share this video to raise awareness.' },

  // Advocacy
  { id: 'ouMtHVldRDo', kind: 'advocacy', title: 'The Inherited Blood Disorders Day bill', meta: 'Canada · Bill S-288' },
  { id: 'yVBeynAk7m4', kind: 'webinar', title: 'Clinical trials resources video', meta: 'Clinical trials resources' },
  {
    id: 'c7DVnG5SYtY',
    kind: 'advocacy',
    title: 'Senator Jane Cordy introduces the National Inherited Blood Disorders Bill',
    meta: 'Senate of Canada · 19 Sep 2024',
    summary: 'The bill made Canada the first country in the world to recognize inherited blood disorders in this way.',
  },
  {
    id: 'WWZ3xLnxqyY',
    kind: 'advocacy',
    title: 'Second reading of Bill S-288',
    meta: 'Senate of Canada · Nov 2024',
    summary: 'Enacting October 18 as Inherited Blood Disorders Day, introduced by Senator Jane Cordy with GANSID’s support.',
  },
];

/** The channel the video listings on the current site link to. */
export const youtubeChannel = 'https://www.youtube.com/channel/UCU3aJ4oQ97_XLXJzEAMy2-Q/';
