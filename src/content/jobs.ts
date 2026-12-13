/**
 * Job postings. Source: /job-postings, captured 19 Nov 2026 (last edited
 * 20 Feb 2024). One open role: Regional Lead, a volunteer position. Copy is
 * condensed; the facts are the posting's own.
 *
 * The application form is a starter template ("Volunteer role") for staff to
 * edit in the portal's form builder. Its questions are ordinary form fields;
 * answers go to the portal's submissions table, one dashboard per job.
 */
import type { ApplicationForm, Job } from '@/lib/cms/types';

const regionNames = [
  'African Region',
  'Americas, North',
  'Americas, Central and South',
  'Caribbean',
  'South-East Asian Region',
  'European Region',
  'Eastern Mediterranean Region',
  'Western Pacific Region',
];

/** Starter template: volunteer role. Staff copy it, then add or remove questions per job. */
const volunteerRoleForm: ApplicationForm = {
  slug: 'apply-regional-lead',
  template: 'Volunteer role',
  confirmation: 'Thank you for applying. Your application has gone to the GANSID team, who will reply by email.',
  fields: [
    { key: 'about', type: 'section', label: 'About you' },
    { key: 'full_name', type: 'short-text', label: 'Full name', required: true, width: 'half' },
    { key: 'email', type: 'email', label: 'Email', required: true, width: 'half' },
    { key: 'phone', type: 'phone', label: 'Phone', help: 'With country code.', width: 'half' },
    { key: 'country', type: 'country', label: 'Country you live in', required: true, width: 'half' },
    { key: 'profile_url', type: 'url', label: 'LinkedIn or website', placeholder: 'https://' },
    { key: 'role', type: 'section', label: 'The role' },
    { key: 'region', type: 'select', label: 'Which region would you lead?', required: true, options: regionNames },
    { key: 'background', type: 'radio', label: 'Your background', required: true, options: ['Science', 'Health', 'Medicine', 'Other'] },
    {
      key: 'languages',
      type: 'checkboxes',
      label: 'Languages you work in',
      options: ['English', 'French', 'Spanish', 'Portuguese', 'Arabic', 'Chinese', 'Other'],
    },
    { key: 'hours', type: 'yes-no', label: 'Can you give 5 to 10 hours a week?', required: true },
    { key: 'why', type: 'long-text', label: 'Why do you want to lead GANSID’s work in your region?', help: 'A few sentences is enough.', required: true },
    { key: 'documents', type: 'section', label: 'Your résumé' },
    { key: 'resume', type: 'file', label: 'Résumé or CV', required: true, accept: '.pdf,.doc,.docx', maxSizeMb: 10 },
    { key: 'consent', type: 'consent', label: 'GANSID may store my application and contact me about this role.', required: true },
  ],
};

export const jobs: Job[] = [
  {
    slug: 'regional-lead',
    title: 'Regional Lead',
    status: 'open',
    employment: 'volunteer',
    workplace: 'remote',
    regions: ['afr', 'amn', 'acs', 'car', 'sear', 'eur', 'emr', 'wpr'],
    openingsNote: 'One per region',
    hours: '5–10 hours a week',
    reportsTo: 'Chief Executive Officer',
    payLabel: 'Expenses and an honorarium',
    payNote: 'Non-salaried. Approved expenses are reimbursed and an agreed honorarium is provided.',
    summary:
      'Lead GANSID’s work in your region. You will work directly with the CEO and with national and state-level patient organizations and clinicians to advance capacity building and disease-specific and cross-disease initiatives.',
    environment:
      'A fast-paced, high-demand role with limited supervision. You will bring insight on the region’s essential programs and coordinate training and mentorship for patient organizations.',
    sections: [
      {
        id: 'do',
        label: 'What you’ll do',
        items: [
          'Work under the direct supervision of the CEO and in close coordination with the other regional coordinators',
          'Help the CEO identify regional priorities and raise regional needs with leadership',
          'Work with the CEO to run programs at regional level',
          'Recruit volunteers across several countries to support the region',
          'Support strategic leadership training and the implementation of workforce plans',
          'Support collaborative initiatives with stakeholders across the inherited blood disorders community and the wider global health ecosystem',
          'Build your network and long-term connections across organizations',
        ],
      },
      {
        id: 'bring',
        label: 'What you bring',
        items: [
          'A background in science, health or medicine',
          'Experience in advocacy, training and mentorship programs (required)',
          'Knowledge of hereditary blood disorders, and of your region and its health care systems',
          'Strong leadership, organizational management and interpersonal communication skills',
          'The ability to work independently and with a team',
          'Experience working with governments and not-for-profit organizations',
          'Analytical, problem-solving and cross-cultural communication skills',
          'Availability for 5–10 hours a week',
        ],
        assets: [
          'Experience working in more than one country',
          'One or more languages spoken in your region, such as English, French, Spanish, Portuguese, Arabic or Chinese',
        ],
      },
      {
        id: 'terms',
        label: 'How the role works',
        items: [
          'Regional coordinators are volunteers donating their time and expertise, not Board members or paid staff',
          'There is no living allowance or other compensation beyond agreed expenses and the honorarium',
          'GANSID may end a volunteer agreement at any time, including where expectations are not met',
        ],
      },
    ],
    postedAt: '2024-02-20',
    postedLabel: 'Updated February 2024',
    contactEmail: 'volunteer@inheritedblooddisorders.world',
    form: volunteerRoleForm,
    coverage: {
      heading: ['Eight regions,', 'one lead each'],
      intro: 'Each region has one Regional Lead. Some regions already have a lead in place; the Regions page shows who leads each one now.',
    },
  },
];
