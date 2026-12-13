/**
 * Programs overview. Source: the Programs menu pages on
 * inheritedblooddisorders.world (advocacy, capacity building, education,
 * clinical trials), captured 19 Nov 2026. One line per program, condensed.
 */
export type Audience = 'hcp' | 'org' | 'all';
export type PillarId = 'advocacy' | 'capacity' | 'education' | 'research';

export type Program = {
  pillar: PillarId;
  name: string;
  audience: Audience;
  body: string;
  status?: string;
  href: string;
};

export const pillarMeta: Record<PillarId, { name: string; tone: 'red' | 'coral' | 'navy' | 'teal'; icon: string; line: string }> = {
  advocacy: { name: 'Advocacy', tone: 'red', icon: 'Megaphone', line: 'Unified, data-driven advocacy on shared priorities.' },
  capacity: { name: 'Capacity building', tone: 'coral', icon: 'Users', line: 'Mentorship, forums and support for clinicians and organizations.' },
  education: { name: 'Education', tone: 'navy', icon: 'GraduationCap', line: 'Courses, case sessions, journal clubs and webcasts.' },
  research: { name: 'Clinical trials & research', tone: 'teal', icon: 'FlaskConical', line: 'Helping innovation reach everyone.' },
};

export const audienceLabel: Record<Audience, string> = {
  hcp: 'Health care providers',
  org: 'Patient organizations',
  all: 'Everyone',
};

export const programs: Program[] = [
  { pillar: 'advocacy', name: 'Advocacy with the WHO', audience: 'all', body: 'Submissions to World Health Organization expert committees, such as the 2023 recommendation on deferiprone for the Essential Medicines List.', href: '/programs/advocacy#who' },
  { pillar: 'advocacy', name: 'World Inherited Blood Disorders Day', audience: 'all', body: 'Encouraging countries to recognize October 18 in law. Canada was the first to act, through Bill S-288.', href: '/events#wibd' },
  { pillar: 'advocacy', name: 'National registries', audience: 'all', body: 'Supporting the creation of national registries for hereditary blood disorders, and a global sickle cell disease registry.', href: '/programs/advocacy#registries' },
  { pillar: 'advocacy', name: 'Access to therapies', audience: 'all', body: 'Advocating with members for access to new treatments, such as submissions to Canada’s Drug Agency on CASGEVY.', href: '/programs/advocacy#casgevy' },

  { pillar: 'capacity', name: 'Mentorship program', audience: 'hcp', body: 'Six months pairing senior physicians with mentees, one hour a month, ending in a regional lecture and assessment.', href: '/programs/capacity-building#mentorship' },
  { pillar: 'capacity', name: 'Clinician online forums', audience: 'hcp', body: 'Regional and global platforms connecting health care providers for connectivity and mentorship.', href: '/programs/capacity-building#forums' },
  { pillar: 'capacity', name: 'My Clinician Story', audience: 'hcp', body: 'Shining a light on clinicians serving the community, one story every month.', href: '/programs/capacity-building#clinician-story' },
  { pillar: 'capacity', name: 'Support programs', audience: 'org', body: 'A laptop per member organization that needs one, while quantities last, and help building a website.', href: '/programs/capacity-building#support' },
  { pillar: 'capacity', name: 'Member-led projects', audience: 'org', body: 'Calls for proposals so member organizations can lead advocacy, education and community projects.', href: '/programs/capacity-building#member-led' },
  { pillar: 'capacity', name: 'Share your story', audience: 'org', body: 'The “what, why and how” of running an effective patient organization, shared to help others.', href: '/programs/capacity-building#share-story' },

  { pillar: 'education', name: 'Clinician e-training', audience: 'hcp', body: 'A structured, modular online training program on hemoglobinopathies and other inherited blood disorders.', status: 'Launching 2026', href: '/programs/education#e-training' },
  { pillar: 'education', name: 'Case management sessions', audience: 'hcp', body: 'ECHO-type, case-based learning run through GANSID’s regional and global clinician forums.', status: 'Launching 2026', href: '/programs/education#case-management' },
  { pillar: 'education', name: 'Journal Club web series', audience: 'hcp', body: 'A clinician-led online forum on high-impact publications and evolving standards of care.', status: 'Launching 2026', href: '/programs/education#journal-club' },
  { pillar: 'education', name: 'Leadership e-course', audience: 'org', body: 'An 8-module course equipping patient organizations to drive change, with a certificate when you finish.', href: '/programs/education#e-course' },
  { pillar: 'education', name: 'Empowerment webinars', audience: 'org', body: 'Interactive webinars on advocacy, governance, disease management and community leadership.', href: '/programs/education#webinars' },
  { pillar: 'education', name: 'Congress webcasts', audience: 'all', body: 'Recorded sessions from past GANSID Congresses, for clinicians and for patients.', href: '/programs/education#webcasts' },

  { pillar: 'research', name: 'Current clinical trials', audience: 'all', body: 'A viewer of active trials in inherited blood disorders, on GANSID’s current website.', href: '/programs/clinical-trials#current-trials' },
  { pillar: 'research', name: 'Clinical trials education', audience: 'org', body: 'Helping patient organizations demystify trials and help families understand their rights.', href: '/programs/clinical-trials#trials-education' },
  { pillar: 'research', name: 'Clinical trial site guidelines', audience: 'hcp', body: 'Methodologies to help hospitals in low- and middle-resource countries qualify as trial sites.', href: '/programs/clinical-trials#site-guidelines' },
];

export const wins = [
  { date: 'April 2023', title: 'WHO Essential Medicines', body: 'Following GANSID’s submission, the 24th WHO Expert Committee listed oral deferiprone as a therapeutic alternative for transfusional iron overload.', tone: 'teal' },
  { date: 'May 2024', title: 'CASGEVY in Canada', body: 'Submissions with four Canadian member organizations. Canada’s Drug Agency recommended reimbursement, with conditions.', tone: 'navy' },
  { date: '19 Sep 2024', title: 'Bill S-288', body: 'Senator Jane Cordy introduced a bill to recognize October 18 as National Inherited Blood Disorders Awareness Day in Canada.', tone: 'coral' },
  { date: '18 Oct 2024', title: 'The first WIBD Day', body: 'GANSID, its members and the wider community celebrated the inaugural World Inherited Blood Disorders Day.', tone: 'red' },
  { date: 'Jan 2025', title: 'A global registry', body: 'A hybrid meeting in Lagos began the work toward a Global Sickle Cell Disease Registry.', tone: 'teal' },
] as const;

export const mentorship = [
  { value: '6', unit: 'months', label: 'A mentor and mentee work together' },
  { value: '1', unit: 'hour a month', label: 'Minimum meeting time, more where the pair needs it' },
  { value: '3', unit: 'months, at most', label: 'Until a regional in-person final lecture and assessment' },
];
