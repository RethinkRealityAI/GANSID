/**
 * One page per recurring GANSID event. Sources: /world-inherited-blood-disorders-day,
 * /world-sickle-cell-day, /gansid-roundtable-at-ash, /pre-launch-meeting-nigeria,
 * /gansid-launching and the press releases in src/content/news (captured 19 Nov 2026).
 * Copy is condensed; facts, dates and names are the pages' own.
 */
export type EventPage = {
  slug: string;
  name: string;
  /** Two-line display title. */
  title: [string, string];
  kind: string;
  tone: 'red' | 'coral' | 'teal' | 'navy';
  /** Date tile in the hero. */
  date: { big: string; small: string; note: string };
  theme?: string;
  lede: string;
  why: { heading: [string, string]; paragraphs: string[] };
  actions?: { heading: [string, string]; intro?: string; items: { title: string; body: string }[] };
  toolkit?: { label: string; href: string; note: string }[];
  milestones?: { date: string; label: string; href?: string }[];
  people?: { heading: string; items: { name: string; note: string }[] };
  supporters?: { heading: string; items: { name: string; href: string }[] };
  albums?: string[];
  news?: string[];
  learn?: { label: string; href: string };
};

export const eventPages: EventPage[] = [
  {
    slug: 'world-inherited-blood-disorders-day',
    name: 'World Inherited Blood Disorders Day',
    title: ['World Inherited', 'Blood Disorders Day'],
    kind: 'Awareness day',
    tone: 'red',
    date: { big: '18', small: 'October', note: 'Every year' },
    theme: 'One day. One global voice. Greater recognition for inherited blood disorders.',
    lede: 'A global day for awareness, recognition and action. People around the world come together to raise awareness, build understanding, and recognize the experiences of people living with inherited blood disorders.',
    why: {
      heading: ['Why October 18', 'matters'],
      paragraphs: [
        'Inherited blood disorders such as sickle cell disease, thalassemia and other hemoglobin disorders affect individuals, families and communities across the globe. Many people still face gaps in awareness, access to care, diagnosis, treatment, research and support.',
        'GANSID advocates for October 18 to be recognized in countries around the world, so that governments, health systems, organizations and communities treat inherited blood disorders as a global health priority. Canada was the first country to introduce a bill to do so.',
      ],
    },
    actions: {
      heading: ['Be part of', 'the movement'],
      intro: 'Individuals, health care professionals, patient organizations, advocates, researchers and partners are all invited to take part.',
      items: [
        { title: 'Tie Red. Flex Arm.', body: 'Wear or tie a red ribbon around your arm to show solidarity with people living with inherited blood disorders, and help make October 18 visible.' },
        { title: 'Send the sample letter', body: 'Adapt the toolkit’s advocacy letter and send it to your government or health authority, asking them to recognize October 18 in your country.' },
        { title: 'Share the campaign', body: 'Post your #TieRed photo or video and tag @iblooddisorders, so the day is seen around the world.' },
      ],
    },
    toolkit: [
      { label: '2026 toolkit', href: 'https://drive.google.com/file/d/10eA5xddDsKZ7huqg5I-FscOssoGda4tN/view?usp=drive_link', note: 'Resources to adapt and share, including the sample advocacy letter' },
      { label: 'Campaign materials', href: 'https://drive.google.com/drive/folders/15jddkaOxbBc3djQuvVsHEzEd9radEmJd', note: 'Graphics for social media and print' },
    ],
    milestones: [
      { date: '19 Sep 2024', label: 'Senator Jane Cordy introduces Bill S-288 in Canada, the first bill anywhere to recognize the day', href: '/news/bill-s-288' },
      { date: '18 Oct 2024', label: 'The first World Inherited Blood Disorders Day: “From Awareness to Action: Transforming Lives”', href: '/news/inaugural-world-inherited-blood-disorders-day' },
      { date: '30 Oct 2024', label: 'Bill S-288 second reading in the Senate of Canada' },
      { date: '18 Oct 2025', label: 'The second year, with a call for equitable access to care and treatment', href: '/news/world-inherited-blood-disorders-day-2025' },
    ],
    albums: ['wibd-2025', 'wibd-2024'],
    learn: { label: 'Learn about inherited blood disorders', href: '/disorders' },
  },
  {
    slug: 'world-sickle-cell-day',
    name: 'World Sickle Cell Day',
    title: ['World Sickle', 'Cell Day'],
    kind: 'Awareness day',
    tone: 'coral',
    date: { big: '19', small: 'June', note: 'Every year' },
    theme: '2026 theme: Transforming Care and Strengthening Communities',
    lede: 'The global sickle cell community unites to acknowledge ongoing challenges, celebrate the strength of people living with sickle cell disease, and amplify the call for action.',
    why: {
      heading: ['Show', 'your C'],
      paragraphs: [
        'In 2026 GANSID launched the “Show Your C” campaign: a single gesture to raise awareness of the impact of sickle cell disease, represent resilience and unity within the community, and mobilize support for advocacy, care and visibility.',
        'Together, we can transform care and strengthen communities.',
      ],
    },
    actions: {
      heading: ['Three ways', 'to take part'],
      items: [
        { title: 'Show your C', body: 'Make the “C” with your hand and share the photo. It stands for the community, and for resilience and unity.' },
        { title: 'Share your story', body: 'Tell people what sickle cell disease means for you, your family or your patients.' },
        { title: 'Engage your networks', body: 'Use the toolkit to spread the word online and offline, wherever your community gathers.' },
      ],
    },
    toolkit: [
      { label: '2026 toolkit', href: 'https://drive.google.com/drive/folders/1IrRYvi-nmoHySQj-5Z_KrBA4QH2Xo8Hb?usp=sharing', note: 'Graphics and materials for the campaign' },
      { label: 'Toolkit instructions', href: 'https://drive.google.com/file/d/1bt7anYwE6ZmTRsENw2wKG0RjXWxL5iYM/view?usp=sharing', note: 'How to use each piece' },
      { label: 'Earlier toolkits', href: '/resources?type=toolkit', note: 'Sample posts and graphics from past years, in the resource library' },
    ],
    learn: { label: 'Learn about sickle cell disease', href: '/disorders/sickle-cell-disease' },
  },
  {
    slug: 'roundtable-at-ash',
    name: 'Roundtable at ASH',
    title: ['Roundtable', 'at ASH'],
    kind: 'Leaders’ roundtable',
    tone: 'navy',
    date: { big: 'Dec', small: 'ASH Annual Meeting', note: 'Since 2023' },
    lede: 'An in-person meeting of the leaders of hereditary blood disorder organizations, held during the American Society of Hematology Annual Meeting. It began in December 2023 as a follow-up to the GANSID Congress 2023.',
    why: {
      heading: ['Why meet', 'at ASH'],
      paragraphs: [
        'Hereditary blood disorders such as thalassemia, hemophilia and sickle cell disease are serious, non-malignant conditions with high morbidity and mortality, above all in low and middle-resource countries. They need early diagnosis and prompt preventive and comprehensive care.',
        'ASH is the largest professional society of hematologists working on the causes and treatment of blood disorders, which makes its annual meeting a deliberate place to bring the community’s leaders together with clinicians and industry.',
      ],
    },
    people: {
      heading: 'Who takes part',
      items: [
        { name: 'Community leaders', note: 'From inherited blood disorder organizations around the world' },
        { name: 'People with lived experience', note: 'Of hereditary blood disorders' },
        { name: 'Health care providers', note: 'And provider organizations' },
        { name: 'Industry partners', note: 'Who support the community’s work' },
      ],
    },
    supporters: {
      heading: 'The first roundtable, in 2023, was supported by',
      items: [
        { name: 'Vertex', href: 'https://www.vrtx.com/' },
        { name: 'Agios', href: 'https://www.agios.com/' },
        { name: 'Pfizer', href: 'https://www.pfizer.ca/en' },
        { name: 'Roche', href: 'https://www.roche.com/' },
      ],
    },
    milestones: [
      { date: '9–12 Dec 2023', label: 'First Roundtable at ASH, following the GANSID Congress 2023' },
      { date: 'Dec 2024', label: 'Roundtable at ASH 2024', href: '/media/albums/roundtable-ash-2024' },
      { date: 'Dec 2025', label: 'Roundtable at ASH 2025', href: '/media/albums/roundtable-ash-2025' },
    ],
    albums: ['roundtable-ash-2025', 'roundtable-ash-2024', 'roundtable-ash-2023'],
  },
  {
    slug: 'how-gansid-began',
    name: 'How GANSID began',
    title: ['How GANSID', 'began'],
    kind: 'Launch, 2023',
    tone: 'teal',
    date: { big: '6', small: 'April 2023', note: 'Launch day' },
    lede: 'GANSID was created by patient advocacy leaders who saw a chance to unite the communities of every benign inherited blood disorder and use their collective voice. It launched on 6 April 2023 in Dover, Delaware and Toronto, Canada.',
    why: {
      heading: ['Why a global', 'network'],
      paragraphs: [
        'Benign inherited blood disorders, including sickle cell disease, hemophilia, Fanconi anemia, thalassemia and aplastic anemia, know no geographical or racial boundaries, and often take a heavy physical, mental and financial toll on families.',
        'Many organizations serving these communities lack the training and mentorship to advocate effectively with their governments, especially in the Global South, where resources are scarcest and need is greatest. GANSID set out to build that capacity through cross-disease collaboration.',
      ],
    },
    milestones: [
      { date: '20 Feb 2023', label: 'Pre-launch meeting at the National Sickle Cell Centre, Idi Araba, Lagos, in person and online', href: '/media/albums/prelaunch-consultation-nigeria' },
      { date: '6 Apr 2023', label: 'GANSID launches, with an inaugural Board drawn from every region', href: '/news/gansid-launches' },
      { date: 'Dec 2023', label: 'First Roundtable at ASH', href: '/events/roundtable-at-ash' },
      { date: '18 Oct 2024', label: 'First World Inherited Blood Disorders Day', href: '/events/world-inherited-blood-disorders-day' },
    ],
    people: {
      heading: 'The inaugural Board',
      items: [
        { name: 'Dr. Adlette Inati', note: 'Lebanese American University, Lebanon' },
        { name: 'Dr. Donnell Ivy', note: 'Association of Black Cardiologists and SCDAA, USA' },
        { name: 'Ekawat Suwantaroj', note: 'Hemophilia advocate, World Federation of Hemophilia Board, Thailand' },
        { name: 'Dr. Kibet Shikuku', note: 'University of Nairobi and Kenya Hemophilia Association, Kenya' },
        { name: 'Dr. Marimilia Pita', note: 'Lua Vermelha, Brazil' },
        { name: 'Dr. Sandra Newton', note: 'Clinical and school psychologist, Canada' },
        { name: 'Riyad Elbard', note: 'Thalassemia Foundation of Canada' },
        { name: 'Vinita Srivastava', note: 'Ministry of Tribal Affairs, India' },
      ],
    },
    albums: ['prelaunch-consultation-nigeria'],
    news: ['gansid-launches', 'benefits-of-joining-hands'],
    learn: { label: 'About GANSID today', href: '/about' },
  },
];

export const getEventPage = (slug: string) => eventPages.find((e) => e.slug === slug);
