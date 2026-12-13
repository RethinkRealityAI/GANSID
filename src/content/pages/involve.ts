/**
 * Get involved hub. Source: /gansid-members, /apply-for-membership,
 * /be-an-affiliate, /become-a-volunteer, /job-postings, /join-our-whatsapp,
 * /strategic-partners-and-collaborators, /sign-up-for-gansids-newsletter
 * (captured 19 Nov 2026). Forms live at /forms/<slug> (src/content/forms.ts).
 */
const OLD = 'https://inheritedblooddisorders.world';

export const forms = {
  membership: '/forms/membership',
  affiliate: '/forms/affiliate',
  volunteer: '/forms/volunteer',
  newsletter: '/forms/newsletter',
  mentor: '/forms/mentor',
  mentee: '/forms/mentee',
  story: '/forms/organization-story',
  whatsappRules: `${OLD}/whatsapp-forum-guidelines`,
  whatsappGlobal: 'https://chat.whatsapp.com/CZrSySsvOQlCMDxG1VIvU6',
  whatsappAfrica: 'https://chat.whatsapp.com/Cq9gpOHutA39B2R8LTmCmw',
};

export type Path = { title: string; body: string; href: string; cta: string; icon: string };
export type Audience = { id: string; label: string; who: string; tone: 'red' | 'teal' | 'navy' | 'coral'; paths: Path[] };

/** "Which way in fits you?" — the routes the members page gives each group. */
export const audiences: Audience[] = [
  {
    id: 'org',
    label: 'Patient organization',
    who: 'Disease-specific, cross-disease and umbrella patient organizations serving people with sickle cell disease and other inherited non-malignant blood disorders.',
    tone: 'red',
    paths: [
      { title: 'Apply for primary membership', body: 'Free. Vote at the AGM, join training and mentorship, and be listed across GANSID’s channels.', href: forms.membership, cta: 'Apply now', icon: 'BadgeCheck' },
      { title: 'Join the WhatsApp forum', body: 'A global forum for patient organizations, plus a dedicated African Region forum.', href: '#whatsapp', cta: 'See the forums', icon: 'MessageCircle' },
      { title: 'Share your story', body: 'Showcase your organization’s work through GANSID’s newsletter and social media.', href: forms.story, cta: 'Share a story', icon: 'PenLine' },
    ],
  },
  {
    id: 'clinician',
    label: 'Health care provider',
    who: 'Physicians and other clinicians caring for people with inherited blood disorders, anywhere in the world.',
    tone: 'teal',
    paths: [
      { title: 'Become a mentor', body: 'Senior and seasoned physicians support new and upcoming colleagues over a six-month program.', href: forms.mentor, cta: 'Apply as a mentor', icon: 'GraduationCap' },
      { title: 'Be mentored', body: 'Primary care, emergency, laboratory and specialist physicians can apply as mentees.', href: forms.mentee, cta: 'Apply as a mentee', icon: 'Stethoscope' },
      { title: 'Get the newsletter', body: 'Hear about e-training, case management sessions and Journal Club web sessions.', href: '#newsletter', cta: 'Sign up', icon: 'Newspaper' },
    ],
  },
  {
    id: 'partner',
    label: 'Company or society',
    who: 'Professional and academic societies, research institutes, biopharmaceutical and medical device companies that share GANSID’s priorities.',
    tone: 'navy',
    paths: [
      { title: 'Become an affiliate', body: 'Join a working group and take part in regional and global initiatives.', href: forms.affiliate, cta: 'Apply to affiliate', icon: 'Handshake' },
      { title: 'Support the Congress', body: 'Sponsorship, exhibition booths and VIP meeting suites at the GANSID Congress.', href: '/congress', cta: 'See the Congress', icon: 'Building2' },
    ],
  },
  {
    id: 'person',
    label: 'Individual',
    who: 'Patients, caregivers, family members, friends and anyone who wants to help.',
    tone: 'coral',
    paths: [
      { title: 'Volunteer with us', body: 'Global and regional opportunities, wherever you live. Open to anyone 18 or over.', href: '#volunteer', cta: 'See the roles', icon: 'HandHeart' },
      { title: 'Get the newsletter', body: 'Stay up to date on everything happening in the inherited blood disorders community.', href: '#newsletter', cta: 'Sign up', icon: 'Newspaper' },
      { title: 'Donate', body: 'Fund awareness, training, research and advocacy where resources are scarcest.', href: '/donate', cta: 'Give today', icon: 'CircleDollarSign' },
    ],
  },
];

export const membership = {
  fee: 'No fee',
  who: 'Patient organizations',
  benefits: [
    'Invitation to the Annual General Meeting and members’ meetings',
    'Right to vote and a voice in GANSID’s strategic direction',
    'Nominate candidates for election to the GANSID Board',
    'Access to training, mentorship and capacity-building programs',
    'Toolkits, resources and GANSID’s newsletter',
    'Showcase your work on GANSID’s channels and in the Annual Report',
    'Invitations to roundtables, receptions, and national, regional and global meetings',
    'Display GANSID’s logo on your website and materials',
  ],
};

export const affiliate = {
  who: 'Societies, research institutes and companies',
  expect: 'Representatives are expected to join a working group, attend meetings, and take part in regional and global initiatives.',
  benefits: [
    'Capacity-building: mentorship, training and research initiatives',
    'Take part in regional and global advocacy',
    'Join a working group and help shape key initiatives',
    'Visibility across GANSID’s communication channels',
    'A dedicated WhatsApp forum for regional and global discussion',
    'Opportunities to support and sponsor programs',
  ],
};

/** Compare row: label, member, affiliate. true/false render as ticks. */
export const compare: [string, string | boolean, string | boolean][] = [
  ['Who can join', 'Patient organizations', 'Societies, institutes, companies'],
  ['A member of GANSID', true, false],
  ['Vote at the Annual General Meeting', true, false],
  ['Nominate Board candidates', true, false],
  ['Training, mentorship & capacity building', true, true],
  ['Regional and global advocacy', true, true],
  ['Listed on GANSID’s channels', true, true],
  ['WhatsApp forum', true, true],
];

export const volunteerAreas = [
  'Administrative support', 'Advocacy', 'Data entry', 'Fundraising', 'Patient resources & tools',
  'Health care professionals’ resources & tools', 'Strategic plan', 'Regional network support', 'Story sharing',
  'Photography', 'Policy writing & review', 'Videography', 'Social media', 'Training & mentorship',
  'Writing & editing', 'Scientific working group', 'Health care providers working group',
];

export const regionalLead = {
  title: 'Regional Lead',
  type: 'Volunteer position · reports to the CEO',
  purpose: 'Lead GANSID’s work in your region, working with the CEO and national patient organizations to identify priorities, run programs, and coordinate training and mentorship.',
  facts: [
    { label: 'Time', value: '5–10 hours a week' },
    { label: 'Pay', value: 'Non-salaried; approved expenses reimbursed and an agreed honorarium' },
    { label: 'Background', value: 'Science, health or medicine, with advocacy, training and mentorship experience' },
  ],
  regions: [
    'African Region', 'Americas-North', 'Americas-Central and South', 'Caribbean', 'South-East Asian Region',
    'European Region', 'Eastern Mediterranean Region', 'Western Pacific Region',
  ],
  posting: '/get-involved/jobs/regional-lead',
};

export const partners = [
  { name: 'Active Citizenship Network', href: 'https://www.activecitizenship.net' },
  { name: 'NCD Alliance', href: 'https://ncdalliance.org' },
];
