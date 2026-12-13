/**
 * Resources library. Source: /resources and its sub-pages (hemoglobinopathies,
 * bleeding disorders, bone marrow failure syndromes, red cell enzymopathies,
 * hereditary spherocytosis, clinical trials resources), /policies-and-guidelines,
 * /whatsapp-forum-guidelines, the toolkit posts and the Bill S-288 video
 * description, captured 19 Nov 2026. On the current site most of these pages
 * are empty headings; only the items below actually exist. Video titles come
 * from the file names on the current site.
 */
const OLD = 'https://inheritedblooddisorders.world';
const UP = `${OLD}/wp-content/uploads`;

import type { Resource, ResourceGroup, ResourceType } from '@/lib/cms/types';

export type { Resource, ResourceGroup, ResourceType };

export const resourceGroups: { id: ResourceGroup; label: string; covers: string; disorderHref?: string }[] = [
  { id: 'all', label: 'Across all disorders', covers: 'Awareness campaigns and toolkits for the whole community' },
  { id: 'hemoglobinopathies', label: 'Hemoglobinopathies', covers: 'Sickle cell disease and thalassemia', disorderHref: '/disorders/sickle-cell-disease' },
  { id: 'bleeding', label: 'Bleeding disorders', covers: 'Hemophilia and other bleeding disorders', disorderHref: '/disorders/hemophilia' },
  { id: 'marrow', label: 'Bone marrow failure syndromes', covers: 'Aplastic anemia and Fanconi anemia', disorderHref: '/disorders/aplastic-anemia' },
  { id: 'enzymopathies', label: 'Red cell enzymopathies', covers: 'Pyruvate kinase deficiency and G6PD deficiency', disorderHref: '/disorders/pyruvate-kinase-deficiency' },
  { id: 'spherocytosis', label: 'Hereditary spherocytosis', covers: 'Hereditary spherocytosis' },
  { id: 'trials', label: 'Clinical trials', covers: 'Taking part in and running clinical trials', disorderHref: '/programs/clinical-trials' },
];

/** Formats shown as filters. Guidelines and reports have none yet, so they stay hidden until staff upload one. */
export const resourceTypes: { id: ResourceType; label: string; one: string }[] = [
  { id: 'video', label: 'Videos', one: 'Video' },
  { id: 'presentation', label: 'Presentations', one: 'Presentation' },
  { id: 'podcast', label: 'Podcasts', one: 'Podcast' },
  { id: 'toolkit', label: 'Toolkits', one: 'Toolkit' },
  { id: 'guideline', label: 'Guidelines', one: 'Guideline' },
  { id: 'report', label: 'Reports', one: 'Report' },
];

const videoFile = (id: string, title: string, group: ResourceGroup, path: string, formatLabel: string): Resource => ({
  id,
  title,
  type: 'video',
  group,
  file: { url: `${UP}/${path}`, alt: title, formatLabel },
  video: { kind: 'file', url: `${UP}/${path}` },
});

export const resources: Resource[] = [
  videoFile('scd-overview', 'Sickle cell disease: an overview', 'hemoglobinopathies', '2026/06/Sickle%20Cell%20Disease%20Overview.mov', 'MOV video'),
  videoFile('scd-thal-curative', 'Curative therapies for sickle cell disease and thalassemia', 'hemoglobinopathies', '2026/06/SCD%20Thala%20Curative%20Therapies.mov', 'MOV video'),
  {
    id: 'cheat-codes',
    title: 'Cheat Codes: a sickle cell podcast',
    type: 'podcast',
    group: 'hemoglobinopathies',
    source: 'Agios, on Bloodstream Media',
    link: { url: 'https://www.bloodstreammedia.com/cheat-codes-episodes', label: 'Listen to the episodes' },
  },
  {
    id: 'wscd-toolkit',
    title: 'World Sickle Cell Day (June 19) toolkit',
    type: 'toolkit',
    group: 'hemoglobinopathies',
    date: 'June 2024',
    summary: 'For individuals, organizations, providers, industry and media raising awareness of sickle cell disease on June 19.',
    link: { url: `${OLD}/world-sickle-cell-day-june-19-toolkit`, label: 'Open the toolkit' },
  },
  {
    id: 'wscd-posts',
    title: 'World Sickle Cell Day: sample social media posts',
    type: 'toolkit',
    group: 'hemoglobinopathies',
    date: 'May 2024',
    summary: 'Ready-to-adapt posts for sharing on June 19.',
    link: { url: `${OLD}/social-media-sample-posts`, label: 'Open the posts' },
  },
  {
    id: 'wscd-graphics',
    title: 'World Sickle Cell Day campaign graphics',
    type: 'toolkit',
    group: 'hemoglobinopathies',
    date: 'June 2024',
    summary: 'Campaign graphics to download and share.',
    link: { url: `${OLD}/world-sickle-cell-day-campaign-graphics`, label: 'Open the graphics' },
  },
  videoFile('hemo-overview', 'Hemophilia: an overview', 'bleeding', '2026/06/Hemophilia-Overview-converted.mp4', 'MP4 video'),
  videoFile('hemo-curative', 'Curative therapies for hemophilia', 'bleeding', '2026/06/Hemophilia-Curative-Therapies-converted.mp4', 'MP4 video'),
  videoFile('hemo-blood', 'Hemophilia: blood product support', 'bleeding', '2026/06/Hemophilia-Blood-Product-Support.mov', 'MOV video'),
  {
    id: 'malaysia',
    title: 'Bleeding disorder management in Malaysia',
    type: 'presentation',
    group: 'bleeding',
    file: { url: `${UP}/2025/09/Bleeding-Disorder-Management-Malaysia.pdf`, alt: 'Bleeding disorder management in Malaysia', formatLabel: 'PDF slides' },
  },
  {
    id: 'ontario-trials',
    title: 'It takes a community: thank you to Ontario’s clinical trials sector',
    type: 'video',
    group: 'trials',
    video: { kind: 'youtube', id: 'yVBeynAk7m4' },
    link: { url: 'https://www.youtube.com/watch?v=yVBeynAk7m4', label: 'Watch on YouTube' },
  },
  {
    id: 'tie-red',
    title: '#TieRed social media toolkit',
    type: 'toolkit',
    group: 'all',
    date: 'October 2024',
    summary: 'For GANSID’s #TieRed campaign on October 18, World Inherited Blood Disorders Day. Use and share it across your platforms.',
    link: { url: 'https://drive.google.com/file/d/1FxyuNiAOwHSCidO8YCX-jpeCm_hwjj_F/view', label: 'Open the toolkit' },
  },
  {
    id: 'toolkits',
    title: 'GANSID toolkits',
    type: 'toolkit',
    group: 'all',
    summary: 'GANSID’s shared folder of toolkits.',
    link: { url: 'https://drive.google.com/drive/folders/1Akb8rHWbCdcygx2DlL9XM__v1sXXO6Nc?usp=sharing', label: 'Open the folder' },
  },
];

export const policies = [
  {
    title: 'Gender Equality Plan 2026–2030',
    note: 'PDF · added August 2026',
    href: `${UP}/2026/08/GANSID_Gender_Equality_Plan_2026-2030.pdf`,
  },
  {
    title: 'Contractors Handbook',
    note: 'PDF · added August 2026',
    href: `${UP}/2026/08/Contractors-Handbook-GANSID.pdf`,
  },
];

export const forumGuidelines = {
  what: 'A platform connecting patient organizations serving the benign inherited blood disorders community.',
  objectives: [
    'Connect patient organizations serving the benign inherited blood disorders community',
    'Provide educational support to members of the platform',
  ],
  who: 'Patient organizations serving the benign inherited blood disorders community',
  expectations: [
    'Only post content about benign inherited blood disorders',
    'Post accurate information and check your sources before you share',
    'The forum is a safe, non-political platform, and disrespect will not be tolerated',
    'Share GANSID’s news and surveys with your wider patient community',
    'Do not use the forum to promote personal business or share marketing materials',
    'If you are unsure whether content is acceptable, ask the forum administrator first',
  ],
  consequence: 'Two warnings are followed by removal from the forum.',
  tip: 'Getting too many notifications? Mute the forum in WhatsApp. You will still receive every message, just without the alerts.',
};
