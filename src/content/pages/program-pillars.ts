/**
 * The four program pillars, one page each. Source: the Programs menu on
 * inheritedblooddisorders.world (advocacy, advocacy-with-who,
 * advocacy-on-inherited-blood-disorders-day, other-advocacy-initiatives,
 * capacity-building, patient-organizations, mentorship-program, the clinician
 * forums, submit-your-story, featured-stories, support-programs,
 * member-led-projects, share-your-story, clinician-e-training,
 * case-management-sessions, journal-club-web-series, e-course, e-course-author,
 * web-learning, current-clinical-trials, clinical-trials-resources), captured
 * 19 Nov 2026. Copy is condensed; facts, dates, figures and links are the
 * site's own. Old-site form URLs stay until the new forms exist.
 */
import type { Audience, PillarId } from './programs';

const OLD = '';

export type Block =
  | { type: 'text'; body: string[] }
  | { type: 'lists'; items: { title: string; items: string[] }[] }
  | { type: 'facts'; items: { value: string; unit?: string; label: string }[] }
  | { type: 'quote'; text: string; cite: string; href?: string }
  | { type: 'steps'; title: string; items: string[] }
  | { type: 'people'; title: string; items: { name: string; href?: string }[] }
  | { type: 'docs'; title: string; items: { date?: string; label: string; href: string }[] }
  | { type: 'notice'; tone: 'info' | 'closed'; text: string };

export type PillarProgram = {
  id: string;
  name: string;
  audience: Audience;
  status?: string;
  summary: string;
  blocks: Block[];
  links?: { label: string; href: string; primary?: boolean }[];
};

export type Pillar = {
  id: PillarId;
  slug: string;
  number: string;
  title: string[];
  lede: string;
  intro: string[];
  highlights: { value: string; label: string }[];
  programs: PillarProgram[];
};

export const pillars: Pillar[] = [
  {
    id: 'advocacy',
    slug: 'advocacy',
    number: '01',
    title: ['Advocacy that', 'moves policy'],
    lede: 'GANSID works to improve health outcomes for people affected by hereditary blood disorders, wherever they live, by connecting regions, nations, partners and people to advocate for better care.',
    intro: [
      'GANSID shapes disease-specific and cross-disease advocacy at global, regional and national levels, and advances shared priorities through unified, data-driven advocacy. It also supports the creation of national registries for hereditary blood disorders.',
    ],
    highlights: [
      { value: '2023', label: 'WHO Essential Medicines submission, and the result' },
      { value: '1st', label: 'country to act on October 18: Canada, through Bill S-288' },
      { value: '4', label: 'Canadian member organizations behind the CASGEVY submissions' },
    ],
    programs: [
      {
        id: 'who',
        name: 'Advocacy with the WHO',
        audience: 'all',
        summary:
          'In 2023 GANSID asked the 24th WHO Expert Committee on the Selection and Use of Essential Medicines to include deferiprone on the Model Lists of Essential Medicines (EML and EMLc).',
        blocks: [
          {
            type: 'text',
            body: [
              'The Expert Committee met from 24 to 28 April 2023. It moved oral deferasirox to the core list for transfusional iron overload in thalassaemia, sickle cell disease and other chronic anaemias, and listed oral deferiprone as a therapeutic alternative.',
            ],
          },
          {
            type: 'quote',
            text: 'The Committee recognized the value in having multiple iron chelating agents included on the Model Lists to enable countries to make appropriate national selection decisions.',
            cite: 'Report of the 24th WHO Expert Committee, executive summary',
            href: 'https://iris.who.int/bitstream/handle/10665/371291/WHO-MHP-HPS-EML-2023.01-eng.pdf',
          },
          {
            type: 'docs',
            title: 'Read the documents',
            items: [
              {
                date: '2023',
                label: 'GANSID’s submission on deferiprone',
                href: 'https://cdn.who.int/media/docs/default-source/essential-medicines/2023-eml-expert-committee/public-comments/a13_deferiprone_gansid.pdf?sfvrsn=be0ab9be_1',
              },
              { date: 'Apr 2023', label: 'WHO Expert Committee report (section 10, page 11)', href: 'https://iris.who.int/bitstream/handle/10665/371291/WHO-MHP-HPS-EML-2023.01-eng.pdf' },
            ],
          },
        ],
      },
      {
        id: 'wibd-law',
        name: 'October 18 in law',
        audience: 'all',
        summary:
          'GANSID encourages countries to work with their governments to enact October 18 as Inherited Blood Disorders Day. Canada is the first country to take this action, an example for others to follow.',
        blocks: [
          {
            type: 'docs',
            title: 'Enacting the day in Canada',
            items: [
              { label: 'Watch the Inherited Day Bill video', href: 'https://youtu.be/ouMtHVldRDo' },
              { date: '19 Sep 2024', label: 'Bill S-288, first reading', href: `${OLD}/bill-s-288-national-inherited-blood-disorders-day-in-canada` },
              { date: '30 Oct 2024', label: 'Bill S-288, second reading: Senator Cordy’s speech', href: `${OLD}/bill-s-288_senator-cordy-speech_oct-30-2024-english` },
            ],
          },
        ],
        links: [{ label: 'World Inherited Blood Disorders Day', href: '/events#wibd' }],
      },
      {
        id: 'casgevy',
        name: 'Access to CASGEVY in Canada',
        audience: 'all',
        summary:
          'On behalf of and with its Canadian member organizations, GANSID advocated with Canada’s Drug Agency (formerly CADTH) for reimbursement of CASGEVY, a curative therapy for sickle cell disease and thalassemia, for every eligible patient.',
        blocks: [
          { type: 'notice', tone: 'info', text: 'Outcome: Canada’s Drug Agency recommended reimbursement of CASGEVY, with conditions.' },
          {
            type: 'docs',
            title: 'Submissions and recommendation',
            items: [
              { date: 'May 2024', label: 'Submission for people with sickle cell disease', href: 'https://www.cda-amc.ca/sites/default/files/DRR/2024/SG0830-exa-cel-SCD_Patient_Clinician_Group_Input_Revised.pdf' },
              { date: 'May 2024', label: 'Submission for people with thalassemia', href: 'https://www.cda-amc.ca/sites/default/files/DRR/2024/SG0831_Patient_Clinician_Group_Input.pdf' },
              { label: 'CDA recommendation and its conditions', href: 'https://www.cda-amc.ca/sites/default/files/DRR/2024/SG0831_Casgevy_Draft_Recommendation.pdf' },
            ],
          },
          {
            type: 'people',
            title: 'Member organizations in this work',
            items: [
              { name: 'Thalassemia Foundation of Canada' },
              { name: 'Sickle Cell Awareness Group of Ontario' },
              { name: 'Sickle Cell Disease Association of Atlantic Provinces' },
              { name: 'Sickle Cell Awareness Network of Saskatchewan' },
            ],
          },
        ],
      },
      {
        id: 'registries',
        name: 'National and global registries',
        audience: 'all',
        summary:
          'There is no accurate global count of people living with sickle cell disease. GANSID supports national registries for hereditary blood disorders, and has begun work toward a Global Sickle Cell Disease Registry.',
        blocks: [
          {
            type: 'text',
            body: [
              'On 23 January 2025 a hybrid meeting in Lagos, Nigeria, brought key stakeholders together to begin a Global Registry for Sickle Cell Disease, along with work on standardizing clinical trials and building capacity.',
            ],
          },
        ],
        links: [{ label: 'Read the registry story', href: '/news/global-sickle-cell-disease-registry' }],
      },
    ],
  },
  {
    id: 'capacity',
    slug: 'capacity-building',
    number: '02',
    title: ['Stronger organizations,', 'better-supported clinicians'],
    lede: 'Training, mentorship and practical support so patient organizations can advocate with their governments, and clinicians can give the best care wherever they practise.',
    intro: [
      'Many patient organizations, especially in low and medium-resource countries, lack the training and resources to grow their advocacy and patient support. With partners, GANSID is also expanding clinicians’ education, mentorship and access to best-practice guidelines.',
    ],
    highlights: [
      { value: '6 months', label: 'of one-to-one mentorship for physicians' },
      { value: 'Up to $5,000', label: 'for each approved member-led project (2025 call)' },
      { value: '1 laptop', label: 'per member organization that needed one, while quantities lasted' },
    ],
    programs: [
      {
        id: 'organizations',
        name: 'Training for patient organizations',
        audience: 'org',
        summary:
          'A regional skills development and knowledge exchange program, sharing resources, tools and expertise so organizations can advocate with schools, workplaces, hospitals and governments.',
        blocks: [
          {
            type: 'text',
            body: [
              'The aim is a more resilient, empowered and effective community: organizations that run strong awareness programs, improve care and treatment, and attract research funding into their disease areas.',
            ],
          },
          { type: 'notice', tone: 'info', text: 'Training, mentorship and capacity building are open to primary members: patient organizations serving the inherited blood disorders community.' },
        ],
        links: [
          { label: 'Apply for membership', href: '/forms/membership', primary: true },
          { label: 'The 8-module e-course', href: '/programs/education#e-course' },
        ],
      },
      {
        id: 'mentorship',
        name: 'Mentorship program',
        audience: 'hcp',
        summary:
          'A supportive pairing where a senior physician shares knowledge and experience, and is challenged in turn by a mentee’s questions and fresh insights. The program also supports centres, where requested.',
        blocks: [
          {
            type: 'facts',
            items: [
              { value: '6', unit: 'months', label: 'A mentor and mentee work together' },
              { value: '1', unit: 'hour a month', label: 'Minimum meeting time, more where the pair needs it' },
              { value: '3', unit: 'months, at most', label: 'Until a regional in-person final lecture and assessment' },
            ],
          },
          {
            type: 'lists',
            items: [
              { title: 'Mentors', items: ['Senior and seasoned physicians, such as hematologists', 'A strong background in working with or developing programs for health care providers'] },
              { title: 'Mentees', items: ['Physicians in any country, including primary care, emergency, laboratory and other specialists', 'Anyone who would benefit from a senior mentor in their practice'] },
            ],
          },
        ],
        links: [
          { label: 'Apply as a mentor', href: '/forms/mentor', primary: true },
          { label: 'Apply as a mentee', href: '/forms/mentee' },
        ],
      },
      {
        id: 'forums',
        name: 'Clinician online forums',
        audience: 'hcp',
        summary:
          'WhatsApp platforms connecting health care providers who serve the inherited blood disorders community: one global, and one for each of GANSID’s eight regions.',
        blocks: [
          {
            type: 'lists',
            items: [
              { title: 'Global Clinician Forum', items: ['Connect with clinicians across the globe', 'Mentorship and capacity-building opportunities at the international level'] },
              { title: 'Regional Clinician Forum', items: ['Connect with clinicians in your region', 'Practice support and mentorship close to home'] },
            ],
          },
          {
            type: 'text',
            body: ['Both are safe, non-political spaces, not for promoting personal business. The team reviews each request and adds clinicians who meet the criteria. Two warnings are followed by removal.'],
          },
        ],
        links: [
          { label: 'Join the global forum', href: '/forms/clinician-forum', primary: true },
          { label: 'Join your regional forum', href: '/about/regions#forum' },
        ],
      },
      {
        id: 'clinician-story',
        name: 'My Clinician Story',
        audience: 'hcp',
        summary:
          'Shining a light on clinicians serving the hereditary blood disorders community, whose patients’ experiences have shaped their practice. GANSID aims to share one clinician story every month.',
        blocks: [
          {
            type: 'people',
            title: 'Featured stories',
            items: [
              { name: 'Dr. Sophia Delicou', href: '/news/dr-sophia-delicou' },
              { name: 'Dr. Adekunle Adekile', href: '/news/dr-adekunle-adekile' },
              { name: 'Dr. Prantar Chakrabarti', href: '/news/dr-prantar-chakrabarti' },
              { name: 'Dr. Titi Adeyemo', href: '/news/dr-titi-adeyemo' },
            ],
          },
        ],
        links: [{ label: 'Share your clinician story', href: '/forms/clinician-story', primary: true }],
      },
      {
        id: 'support',
        name: 'Laptop and website support',
        audience: 'org',
        summary:
          'Working devices are essential for online training. GANSID offered one laptop per member organization that needed one, first come and need-based, and helped organizations with no website build one.',
        blocks: [{ type: 'notice', tone: 'closed', text: 'After an overwhelming response, applications are temporarily closed.' }],
      },
      {
        id: 'member-led',
        name: 'Member-led projects',
        audience: 'org',
        summary:
          'Funding for member organizations to lead projects in advocacy, education, capacity building or community engagement, for one disease or across several.',
        blocks: [
          {
            type: 'facts',
            items: [
              { value: '$5,000', unit: 'at most', label: 'Funding per approved project' },
              { value: '6–9', unit: 'months', label: 'To complete the project once funded' },
              { value: '2', unit: 'reports', label: 'At mid-project, and within a month of finishing' },
            ],
          },
          {
            type: 'lists',
            items: [
              { title: 'Disease-specific projects', items: ['Focused on one blood disorder, such as sickle cell disease, thalassemia, bleeding disorders, aplastic anemia, Fanconi anemia or PKD', 'Across multiple regions, in one or more countries'] },
              { title: 'Cross-disease projects', items: ['Bring several blood disorders together', 'For example, member organizations in one country working with their government to recognize World Inherited Blood Disorders Day'] },
            ],
          },
          { type: 'notice', tone: 'closed', text: 'The 2025 call for proposals closed on 14 July 2025.' },
        ],
        links: [
          { label: 'See the proposal questions', href: '/forms/project-proposal', primary: true },
          { label: 'Ask about the next call', href: '/contact' },
        ],
      },
      {
        id: 'share-story',
        name: 'Share your story',
        audience: 'org',
        summary:
          'Running an effective patient organization takes more than passion. Tell the community the what, why and how of what you do: your story may help someone else.',
        blocks: [],
        links: [{ label: 'Share your organization’s story', href: '/forms/organization-story', primary: true }],
      },
    ],
  },
  {
    id: 'education',
    slug: 'education',
    number: '03',
    title: ['Learning for', 'every setting'],
    lede: 'Online courses, case discussions, journal clubs, webinars and Congress recordings, for clinicians and for the patient organizations that serve families.',
    intro: [
      'Many health care providers manage inherited blood disorders with limited formal training or specialist support. Three new clinician programs begin in 2026, alongside the e-course and webinars already open to patient communities.',
    ],
    highlights: [
      { value: '8', label: 'modules in the patient organization e-course' },
      { value: '25', label: 'patient organizations given devices to take the course' },
      { value: '3', label: 'clinician programs launching in 2026' },
    ],
    programs: [
      {
        id: 'e-training',
        name: 'Clinician e-training',
        audience: 'hcp',
        status: 'Launching 2026',
        summary:
          'A structured, modular online training program on hemoglobinopathies and other inherited blood disorders, built to close gaps in diagnosis and in acute, chronic and long-term care, especially where specialist training is hard to reach.',
        blocks: [
          {
            type: 'lists',
            items: [
              { title: 'Goals', items: ['Earlier recognition and accurate diagnosis', 'Evidence-based decision-making across care settings', 'International best practice, adapted to local contexts', 'Support for frontline clinicians outside specialist centres'] },
              { title: 'How it works', items: ['Self-paced online modules, open worldwide', 'Case-based learning from real clinical scenarios', 'Practical decision tools and downloadable resources', 'Led by experienced clinicians and subject-matter experts'] },
              { title: 'For', items: ['Hematologists and trainees', 'Primary care, internal medicine, pediatrics and family medicine', 'Emergency medicine', 'Laboratory and transfusion medicine'] },
            ],
          },
        ],
      },
      {
        id: 'case-management',
        name: 'Case management sessions',
        audience: 'hcp',
        status: 'Launching 2026',
        summary:
          'ECHO-type, case-based learning run through GANSID’s regional and global clinician WhatsApp forums. “All teach, all learn”: real cases instead of lectures.',
        blocks: [
          {
            type: 'steps',
            title: 'How a session works',
            items: ['A clinician presents a de-identified case from their own practice', 'Expert faculty and peers give guidance grounded in evidence-based care', 'What is learned is shared across regions and health systems'],
          },
          {
            type: 'lists',
            items: [
              { title: 'Clinical focus', items: ['Early and differential diagnosis', 'Acute complications and emergencies', 'Chronic management and follow-up', 'Transfusion practice', 'Pregnancy, surgery and special populations'] },
              { title: 'Why it matters', items: ['Builds confidence and competence', 'Reduces professional isolation', 'Strengthens regional clinical networks'] },
            ],
          },
        ],
        links: [{ label: 'Join a clinician forum', href: '/programs/capacity-building#forums' }],
      },
      {
        id: 'journal-club',
        name: 'Journal Club web series',
        audience: 'hcp',
        status: 'Launching 2026',
        summary:
          'A clinician-led online forum for critically appraising new research in inherited blood disorders and what it means for practice, across every resource setting.',
        blocks: [
          {
            type: 'lists',
            items: [
              { title: 'Format', items: ['Live, recurring virtual sessions', 'Focused review of peer-reviewed publications', 'Interactive Q&A on clinical relevance', 'Scheduled for participation across time zones'] },
              { title: 'Planned topics', items: ['Landmark and emerging studies', 'Advances in diagnosis, therapeutics and care delivery', 'Evidence in low and middle-resource settings', 'Ethics, equity and access'] },
            ],
          },
        ],
      },
      {
        id: 'e-course',
        name: 'Patient organization e-course',
        audience: 'org',
        summary:
          'Eight modules that give patient advocacy organizations the skills and knowledge to drive change locally, nationally and globally, written to be useful whether an organization is a start-up or long established.',
        blocks: [
          {
            type: 'steps',
            title: 'How to take it',
            items: ['Open the course on GANSID’s learning platform', 'Create a free account with your name, email and affiliation', 'Work through each module at your own pace', 'Finish a module to receive its certificate of completion'],
          },
          {
            type: 'people',
            title: 'Written by volunteer experts',
            items: [
              { name: 'Riyad Elbard' },
              { name: 'Lanre Tunji-Ajayi' },
              { name: 'Delaney Hines' },
              { name: 'Dr. Annette Ofunne Akinsete' },
              { name: 'Ayokanmi Ogbimi' },
              { name: 'Fisola Olayera' },
              { name: 'Chloe Jang' },
              { name: 'Andrew Zapfel' },
            ],
          },
          { type: 'notice', tone: 'info', text: 'Open to members of any patient organization, not only those serving inherited blood disorders. Supported by Vertex.' },
        ],
        links: [
          { label: 'Start the course', href: 'https://org-lms.netlify.app/gansid/patient-organizations', primary: true },
          { label: 'Meet the authors', href: '/programs/education/#original-e-course-authors' },
        ],
      },
      {
        id: 'webinars',
        name: 'Patient & community empowerment webinars',
        audience: 'org',
        summary:
          'Interactive webinars for people living with inherited blood disorders, families, advocates and community leaders, going beyond medical education to advocacy, governance and leadership.',
        blocks: [
          {
            type: 'lists',
            items: [
              { title: 'What you will learn', items: ['Engaging policymakers and raising awareness', 'Building and running effective patient organizations', 'Navigating care and treatment options', 'Patient rights, equity and research participation', 'Storytelling, well-being and resilience'] },
              { title: 'Format', items: ['Live, virtual, with Q&A', 'Led by patients, advocates, clinicians and policy experts', 'Peer learning and global exchange'] },
            ],
          },
        ],
        links: [{ label: 'Watch the webinars', href: `${OLD}/webinar-videos`, primary: true }],
      },
      {
        id: 'webcasts',
        name: 'Congress webcasts',
        audience: 'all',
        summary: 'Recorded sessions from past GANSID Congresses, for clinicians and for patients and families.',
        blocks: [],
        links: [
          { label: 'Watch Congress videos', href: `${OLD}/congress-videos`, primary: true },
          { label: 'About the Congress', href: '/congress' },
        ],
      },
    ],
  },
  {
    id: 'research',
    slug: 'clinical-trials',
    number: '04',
    title: ['Bringing trials', 'within reach'],
    lede: 'Many families with hereditary blood disorders, especially in low and medium-resource countries, face barriers to clinical trials. GANSID works on both sides: the families, and the hospitals.',
    intro: [
      'Empowering the patient organizations that serve these families is essential to lowering the barriers, and many hospitals that could host trials do not yet have the structure to qualify as trial sites.',
    ],
    highlights: [
      { value: 'Families', label: 'Patient organizations learn to demystify trials and explain participants’ rights' },
      { value: 'Hospitals', label: 'Site guidelines help centres qualify to run trials' },
    ],
    programs: [
      {
        id: 'trials-education',
        name: 'Clinical trials education',
        audience: 'org',
        summary:
          'An education and awareness program for patient organizations, so they can demystify clinical trials, help families understand their rights around trials and, in turn, improve participation.',
        blocks: [],
      },
      {
        id: 'site-guidelines',
        name: 'Clinical trial site guidelines',
        audience: 'hcp',
        summary:
          'Many hospitals in low and medium-resource countries have the patient population for trials but not yet the structure to qualify as sites. GANSID is developing trial methodologies to serve as a standard for these sites, and supporting centres to use them.',
        blocks: [],
      },
      {
        id: 'trials-resources',
        name: 'Clinical trials resources',
        audience: 'all',
        summary: 'Guidelines and protocols, presentations and videos for organizations and clinicians learning about trials.',
        blocks: [
          {
            type: 'docs',
            title: 'Start here',
            items: [{ label: 'Video: It Takes a Community, a thank-you to Ontario’s clinical trials sector', href: 'https://www.youtube.com/watch?v=yVBeynAk7m4' }],
          },
        ],
        links: [{ label: 'All trial resources', href: '/programs/clinical-trials/#original-clinical-trials-resources' }],
      },
      {
        id: 'current-trials',
        name: 'Current clinical trials',
        audience: 'all',
        summary: 'A viewer of active trials in inherited blood disorders, on GANSID’s current website.',
        blocks: [],
        links: [{ label: 'Browse current trials', href: '/clinical-trials/', primary: true }],
      },
    ],
  },
];

export const pillarBySlug = (slug: string) => pillars.find((p) => p.slug === slug);
