/**
 * News. Source: the blog and news posts on inheritedblooddisorders.world,
 * captured 19 Nov 2026 (content-inventory/pages/news-blog). Article bodies
 * live in src/content/news/<slug>.md, carried over word for word; only the
 * Instagram feed markup was removed. The old site exposes no publish dates,
 * so `date` comes from a date stated in the post itself where there is one,
 * and from the post's last update otherwise (marked `approx`).
 */
const OLD = 'https://inheritedblooddisorders.world';

export type NewsCategory = 'policy' | 'treatments' | 'stories' | 'network' | 'toolkits';

export const newsCategories: { id: NewsCategory; label: string }[] = [
  { id: 'policy', label: 'Advocacy & policy' },
  { id: 'treatments', label: 'Treatment news' },
  { id: 'stories', label: 'Clinician stories' },
  { id: 'network', label: 'From the network' },
  { id: 'toolkits', label: 'Toolkits & campaigns' },
];

export type NewsItem = {
  slug: string;
  title: string;
  category: NewsCategory;
  /** ISO date for sorting, and the label shown. */
  sort: string;
  date: string;
  approx?: boolean;
  summary: string;
  image?: string;
  /** Items that are not articles here link elsewhere. */
  href?: string;
  /** Where the original lives, for the article footer. */
  source?: string;
};

const WP = `${OLD}/wp-content/uploads`;

export const news: NewsItem[] = [
  {
    slug: 'global-sickle-cell-disease-registry',
    title: 'Global Sickle Cell Disease Registry: GANSID takes a giant step forward',
    category: 'policy',
    sort: '2025-02-24',
    date: 'February 2025',
    approx: true,
    summary: 'A hybrid meeting in Lagos on 23 January 2025 began the work toward a global registry for sickle cell disease, with clinical trial standardization and capacity building alongside it.',
    image: `${WP}/2025/02/Luth-group-230125-300x226.jpg`,
    source: `${OLD}/global-sickle-cell-disease-registry-the-gansid-takes-a-giant-step-forward`,
  },
  {
    slug: 'world-inherited-blood-disorders-day-2025',
    title: 'World Inherited Blood Disorders Day, 18 October 2025',
    category: 'policy',
    sort: '2025-10-18',
    date: 'October 2025',
    summary: 'A global call for awareness and solidarity, uniting for equitable access to care and treatment, and the return of the #TieRedFlexArm campaign.',
    image: `${WP}/2025/12/uniting-for-equitable-access-to-300x169.png`,
    source: `${OLD}/world-inherited-blood-disorders-day-october-18-2025`,
  },
  {
    slug: 'bill-s-288',
    title: 'Bill S-288: National Inherited Blood Disorders Day in Canada',
    category: 'policy',
    sort: '2024-10-30',
    date: 'Autumn 2024',
    summary: 'Senator Jane Cordy introduced a bill on 19 September 2024 to recognize October 18 every year, making Canada the first country to recognize inherited blood disorders this way.',
    image: `${WP}/2024/09/Senator-cordy-1-300x169.png`,
    source: `${OLD}/bill-s-288-national-inherited-blood-disorders-day-in-canada`,
  },
  {
    slug: 'inaugural-world-inherited-blood-disorders-day',
    title: 'GANSID inaugurates October 18 as World Inherited Blood Disorders Day',
    category: 'policy',
    sort: '2024-10-18',
    date: '18 October 2024',
    summary: 'GANSID, its member organizations and the wider community celebrated the first World Inherited Blood Disorders Day, under the theme “From Awareness to Action: Transforming Lives”.',
    image: `${WP}/2024/10/October-18-photo-300x300.jpg`,
    source: `${OLD}/the-gansid-inaugurates-october-18-as-world-inherited-blood-disorders-day`,
  },
  {
    slug: 'health-canada-authorizes-casgevy',
    title: 'Health Canada authorizes CASGEVY for sickle cell disease and beta thalassemia',
    category: 'treatments',
    sort: '2024-09-26',
    date: '26 September 2024',
    summary: 'CASGEVY became Canada’s first CRISPR-based gene-editing therapy to receive marketing authorization. GANSID and its Canadian members welcomed the news.',
    source: `${OLD}/health-canada-grants-marketing-authorization-of-first-crispr-cas9-gene-edited-therapy-casgevy-exagamglogene-autotemcel-for-the-treatment-of-sickle-cell-disease-and-transfusion-dependent-beta`,
  },
  {
    slug: 'oxbryta-withdrawn',
    title: 'Pfizer withdraws OXBRYTA (voxelotor) from worldwide markets',
    category: 'treatments',
    sort: '2024-09-25',
    date: 'September 2024',
    approx: true,
    summary: 'Pfizer withdrew all lots of the sickle cell disease treatment and stopped its voxelotor trials, after data showed the benefit no longer outweighed the risk.',
    source: `${OLD}/pfizer-voluntarily-withdraws-all-lots-of-sickle-cell-disease-treatment-oxbryta-voxelotor-from-worldwide-markets`,
  },
  {
    slug: 'casgevy-a-cure',
    title: 'CASGEVY: a cure for sickle cell and thalassemia disorders',
    category: 'treatments',
    sort: '2023-11-17',
    date: '17 November 2023',
    summary: 'The first licensed medicine to use the CRISPR genome-editing tool, whose inventors won the 2020 Nobel Prize in Chemistry.',
    image: `${WP}/2023/11/crispr-5635795-640.jpg`,
    source: `${OLD}/casgevy-a-cure-for-sickle-cell-thalassemia-disorders`,
  },
  {
    slug: 'dr-sophia-delicou',
    title: 'Dr. Sophia Delicou',
    category: 'stories',
    sort: '2025-01-15',
    date: '2025',
    approx: true,
    summary: 'Clinical hematologist and Head of the Thalassemia and Sickle Cell Unit at Hippokrateio General Hospital, Athens, on her path into hematology and why empathy must stay at the heart of care.',
    image: `${WP}/2025/01/Dr-sopia.png`,
    source: `${OLD}/dr-sophia-delicou`,
  },
  {
    slug: 'dr-adekunle-adekile',
    title: 'Dr. Adekunle Adekile',
    category: 'stories',
    sort: '2024-05-15',
    date: '2024',
    approx: true,
    summary: 'Pediatric hematologist at Mubarak Al-Kabeer Hospital, Kuwait, on decades of sickle cell care and why clinicians are such effective advocates.',
    image: `${WP}/2024/05/Photo-Adekunle-Adekile-member-feat.png`,
    source: `${OLD}/dr-adekunle-adekile-2`,
  },
  {
    slug: 'dr-prantar-chakrabarti',
    title: 'Dr. Prantar Chakrabarti',
    category: 'stories',
    sort: '2024-04-15',
    date: '2024',
    approx: true,
    summary: 'Clinical hematologist specializing in thalassemia, hemoglobinopathies and bleeding disorders, on documenting the whole patient journey.',
    image: `${WP}/2024/04/Dr-Prantar-Chakrabarti-1.png`,
    source: `${OLD}/dr-prantar-chakrabarti`,
  },
  {
    slug: 'dr-titi-adeyemo',
    title: 'Dr. Titi Adeyemo',
    category: 'stories',
    sort: '2024-02-15',
    date: '2024',
    approx: true,
    summary: 'Shining a light on clinicians serving the community: a hematologist specializing in sickle cell disease, thalassemia and hemophilia.',
    image: `${WP}/2024/02/shining-light-icon.png`,
    source: `${OLD}/shining-light-on-clinicians-serving-the-hereditary-blood-disorders-community`,
  },
  {
    slug: 'regional-leads-africa',
    title: 'Mary Akua Ampomah and Olajide Ayoola appointed in the African Region',
    category: 'network',
    sort: '2024-08-02',
    date: '2024',
    summary: 'Mary Akua Ampomah joins as Africa Region Interim Manager and Olajide Ayoola as Interim Lead.',
    image: `${WP}/2024/08/Mary-Akua-Ampomah-240x300.jpg`,
    href: '/about/regions',
  },
  {
    slug: 'regional-lead-sear',
    title: 'Dr. J.S. Arora appointed Southeast Asia Region Interim Lead',
    category: 'network',
    sort: '2024-07-17',
    date: '2024',
    summary: 'The founding president of India’s National Thalassemia Welfare Society takes on the regional lead role.',
    image: `${WP}/2024/07/Dr-Arora-208x300.jpg`,
    href: '/about/regions',
  },
  {
    slug: 'black-history-month-2024',
    title: 'Black History Month: honoring Black heroes and history',
    category: 'network',
    sort: '2024-02-01',
    date: 'February 2024',
    summary: 'A letter from CEO Lanre Tunji-Ajayi on the contributions of Black pioneers in the fight against inherited blood disorders.',
    image: `${WP}/2024/02/bhm-gansid-2024-B.png`,
    source: `${OLD}/black-history-month-honoring-black-heroes-and-history`,
  },
  {
    slug: 'benefits-of-joining-hands',
    title: 'The benefits of joining hands for a common goal',
    category: 'network',
    sort: '2023-05-09',
    date: 'May 2023',
    approx: true,
    summary: 'Why advocates who start from personal experience go further together, and what GANSID brings to its member organizations.',
    image: `${WP}/2023/04/blog-1-head.png`,
    source: `${OLD}/benefits-of-joining-hands-for-a-common-goal`,
  },
  {
    slug: 'gansid-launches',
    title: 'GANSID launches',
    category: 'network',
    sort: '2023-04-06',
    date: '6 April 2023',
    summary: 'The launch press release: a new international organization for all benign inherited blood disorders, based in Dover, Delaware and Toronto, Canada.',
    source: `${OLD}/press-release`,
  },
  {
    slug: 'wibd-2025-videos',
    title: 'WIBDs Awareness Day 2025: videos',
    category: 'toolkits',
    sort: '2025-10-19',
    date: '2025',
    summary: 'Messages recorded for World Inherited Blood Disorders Day 2025.',
    href: `${OLD}/world-inherited-blood-disorders-day-video`,
  },
  {
    slug: 'wscd-toolkit',
    title: 'World Sickle Cell Day (June 19) toolkit',
    category: 'toolkits',
    sort: '2024-06-01',
    date: 'June 2024',
    summary: 'For individuals, organizations, providers, industry and media raising awareness of sickle cell disease on June 19.',
    href: `${OLD}/world-sickle-cell-day-june-19-toolkit`,
  },
  {
    slug: 'wscd-sample-posts',
    title: 'World Sickle Cell Day: social media sample posts',
    category: 'toolkits',
    sort: '2024-05-22',
    date: 'May 2024',
    summary: 'Ready-to-adapt posts for sharing on June 19.',
    href: `${OLD}/social-media-sample-posts`,
  },
  {
    slug: 'wscd-graphics',
    title: 'World Sickle Cell Day graphics',
    category: 'toolkits',
    sort: '2024-06-14',
    date: 'June 2024',
    summary: 'Campaign graphics to download and share.',
    href: `${OLD}/world-sickle-cell-day-campaign-graphics`,
  },
];

export const articles = news.filter((n) => !n.href);
export const newsBySlug = (slug: string) => articles.find((n) => n.slug === slug);
