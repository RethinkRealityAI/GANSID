/**
 * Events hub. Source: the Events menu on inheritedblooddisorders.world
 * (World Inherited Blood Disorders Day, World Sickle Cell Day, Roundtable at
 * ASH, launch and pre-launch, members' events, videos, pictures) and the
 * gallery titles, captured 19 Nov 2026.
 */
export type YearEvent = {
  id: string;
  /** Month 1-12 and day, for placing it on the year ring. */
  month: number;
  day: number;
  when: string;
  name: string;
  kind: string;
  tone: 'red' | 'coral' | 'teal' | 'navy';
  body: string;
  ask?: { title: string; body: string }[];
  links: { label: string; href: string }[];
};

export const yearEvents: YearEvent[] = [
  {
    id: 'wscd',
    month: 6,
    day: 19,
    when: '19 June',
    name: 'World Sickle Cell Day',
    kind: 'Awareness day',
    tone: 'coral',
    body: 'The global sickle cell community unites to acknowledge ongoing challenges, celebrate the strength of people living with sickle cell disease, and amplify the call for action. 2026 theme: Transforming Care and Strengthening Communities.',
    ask: [{ title: 'Show Your C', body: 'A unifying gesture to raise awareness, represent resilience and mobilize support. Show your “C” and share your story.' }],
    links: [
      { label: 'About the day', href: '/events/world-sickle-cell-day' },
      { label: 'Campaign toolkit', href: 'https://drive.google.com/drive/folders/1IrRYvi-nmoHySQj-5Z_KrBA4QH2Xo8Hb?usp=sharing' },
      { label: 'Toolkit instructions', href: 'https://drive.google.com/file/d/1bt7anYwE6ZmTRsENw2wKG0RjXWxL5iYM/view?usp=sharing' },
    ],
  },
  {
    id: 'wibd',
    month: 10,
    day: 18,
    when: '18 October',
    name: 'World Inherited Blood Disorders Day',
    kind: 'Awareness day',
    tone: 'red',
    body: 'A global day for awareness, recognition and action, inaugurated by GANSID and its members in 2024. GANSID advocates for October 18 to be recognized in countries around the world; Canada was the first.',
    ask: [
      { title: 'Tie Red. Flex Arm.', body: 'Wear or tie a red ribbon around your arm to show solidarity and make October 18 visible.' },
      { title: 'Send the sample letter', body: 'Adapt the toolkit’s advocacy letter and ask your government to recognize the day.' },
    ],
    links: [
      { label: 'About the day', href: '/events/world-inherited-blood-disorders-day' },
      { label: 'WIBDs Day 2026 toolkit', href: 'https://drive.google.com/file/d/10eA5xddDsKZ7huqg5I-FscOssoGda4tN/view?usp=drive_link' },
      { label: 'Campaign materials', href: 'https://drive.google.com/drive/folders/15jddkaOxbBc3djQuvVsHEzEd9radEmJd' },
    ],
  },
  {
    id: 'congress',
    month: 10,
    day: 24,
    when: '23–25 October 2026',
    name: 'GANSID Congress',
    kind: 'Annual congress',
    tone: 'teal',
    body: 'The annual cross-disease Congress. The 4th, and first in person, was held at HICC in Hyderabad, India.',
    links: [{ label: 'About the Congress', href: '/congress' }],
  },
  {
    id: 'ash',
    month: 12,
    day: 10,
    when: 'December',
    name: 'Roundtable at ASH',
    kind: 'Leaders’ roundtable',
    tone: 'navy',
    body: 'An in-person roundtable of hereditary blood disorder organization leaders, people with lived experience, providers and industry partners, held during the American Society of Hematology Annual Meeting. First held 9–12 December 2023.',
    links: [
      { label: 'About the roundtable', href: '/events/roundtable-at-ash' },
      { label: 'Roundtable photos', href: '/media/albums?q=ash' },
    ],
  },
];

export const gatherings: { date: string; place: string; name: string; href?: string; body: string }[] = [
  { date: '20 Feb 2023', place: 'Lagos, Nigeria', name: 'Pre-launch meeting', href: '/events/how-gansid-began',  body: 'Organizations in the sickle cell and inherited blood disorders space met at the National Sickle Cell Centre, Idi Araba, in person and online.' },
  { date: '2023', place: 'Online', name: 'Global Gathering', body: 'The inaugural virtual gathering of patient advocate leaders, health care providers and industry partners.' },
  { date: 'Dec 2023', place: 'ASH Annual Meeting', name: 'First Roundtable at ASH', href: '/events/roundtable-at-ash',  body: 'A follow-up to the inaugural Congress, to address the challenges of the hereditary blood disorders community together.' },
  { date: '2024', place: 'Canada', name: 'Advocacy Day on the Hill', href: '/media/albums/advocacy-day-hill-2024',  body: 'An advocacy day in Canada, captured in GANSID’s photo galleries.' },
  { date: '23 Jan 2025', place: 'Lagos, Nigeria', name: 'Global registry meeting', href: '/news/global-sickle-cell-disease-registry',  body: 'A hybrid meeting that began the work toward a Global Sickle Cell Disease Registry.' },
  { date: '6 Feb 2025', place: 'Maiduguri, Nigeria', name: 'Registry & clinical trial seminars', href: '/media/albums/seminars-maiduguri-2025',  body: 'Seminars on registries and clinical trials for the local community.' },
  { date: 'Jun 2025', place: 'Freetown, Sierra Leone', name: 'Roundtable in Freetown', href: '/media/albums/roundtable-freetown-2025',  body: 'A regional roundtable in Sierra Leone.' },
];

export const media = [
  { label: 'Congress sessions', href: '/media', icon: 'Video' },
  { label: 'Webinars', href: '/media', icon: 'Video' },
  { label: 'Advocacy videos', href: '/media', icon: 'Video' },
  { label: 'Photo albums', href: '/media/albums', icon: 'Eye' },
];
