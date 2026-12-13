/**
 * The disorder pages, distilled. Every fact here comes from that disorder's
 * own article in ./disorders/<slug>.md (carried over from the current site);
 * the wording is shortened for cards, but nothing is added. The full article
 * still sits at the bottom of each page under "Read the full article".
 *
 * Icons are lucide names (see components/disorders/icon.tsx).
 */

export type IconName =
  | 'Dna' | 'Droplet' | 'Droplets' | 'Eye' | 'Brain' | 'Heart' | 'HeartPulse' | 'Bone' | 'Activity' | 'Wind'
  | 'BatteryLow' | 'Baby' | 'Hand' | 'Syringe' | 'Pill' | 'TestTube' | 'Microscope' | 'ShieldPlus' | 'Stethoscope'
  | 'Hospital' | 'Users' | 'Thermometer' | 'Zap' | 'Scale' | 'Building2' | 'Megaphone' | 'HeartHandshake'
  | 'FlaskConical' | 'Sprout' | 'Magnet' | 'Scissors' | 'Sun' | 'Moon' | 'CircleDot' | 'ClipboardList'
  | 'GraduationCap' | 'Search' | 'Ribbon' | 'Bandage' | 'Timer' | 'Gauge' | 'Venus' | 'Baby' | 'Home' | 'Brush'
  | 'Footprints' | 'Clock' | 'TrendingDown' | 'Repeat' | 'ShieldAlert' | 'UserRound' | 'Globe' | 'Waves' | 'Layers';

export type BodySpot = 'brain' | 'eyes' | 'lungs' | 'heart' | 'liver' | 'gall' | 'spleen' | 'kidneys' | 'endocrine' | 'joints' | 'elbow' | 'knee' | 'ankle' | 'legs' | 'muscles' | 'hands';

export type Block =
  | { kind: 'flow'; id: string; nav: string; title: string; intro?: string; steps: { icon: IconName; title: string; body: string; split?: { title: string; body: string }[] }[] }
  | { kind: 'where'; id: string; nav: string; title: string; intro: string; regions: { name: string; lat: number; lng: number; note?: string }[]; ranked?: boolean; footnote?: string }
  | { kind: 'inherit'; id: string; nav: string; title: string; intro: string; affected: string; carrier: string; carrierNote: string; types?: { code: string; body: string }[] }
  | { kind: 'cards'; id: string; nav: string; title: string; intro?: string; tone?: 'light' | 'dark'; groups: { label?: string; items: { icon: IconName; title: string; body?: string; tag?: string }[] }[] }
  | { kind: 'body'; id: string; nav: string; title: string; intro: string; spots: { at: BodySpot; title: string; body: string }[]; aside?: { icon: IconName; title: string; body: string }[] }
  | { kind: 'steps'; id: string; nav: string; title: string; intro?: string; items: { icon: IconName; title: string; body: string }[]; note?: string }
  | { kind: 'treat'; id: string; nav: string; title: string; intro?: string; items: { icon: IconName; title: string; body: string; tag?: string }[]; note?: { text: string; href?: string; label?: string } }
  | { kind: 'myth'; id: string; nav: string; title: string; myth: string; fact: string }
  | { kind: 'spectrum'; id: string; nav: string; title: string; intro?: string; levels: { label: string; tone: 'red' | 'coral' | 'teal'; summary: string; items: string[] }[] }
  | { kind: 'stats'; id: string; nav: string; title: string; intro?: string; items: { value: string; pct?: number; label: string; icon?: IconName }[]; note?: string }
  | { kind: 'compare'; id: string; nav: string; title: string; intro?: string; bars: { label: string; value: string; width: number; tone: 'red' | 'muted' }[]; note?: string }
  | { kind: 'timeline'; id: string; nav: string; title: string; intro?: string; marks: { at: number; label: string; body: string }[]; max: number; unit: string }
  | { kind: 'callout'; id: string; nav: string; title: string; body: string[]; tone: 'navy' | 'red' | 'teal'; icon: IconName; link?: { href: string; label: string } };

export const explainers: Record<string, Block[]> = {
  'sickle-cell-disease': [
    {
      kind: 'flow',
      id: 'how',
      nav: 'How it works',
      title: 'From one gene to the whole body',
      intro: 'SCD is caused by a single abnormal gene, yet it affects almost every organ.',
      steps: [
        { icon: 'Dna', title: 'A changed gene', body: 'A mutation in the beta-globin gene produces an abnormal hemoglobin called HbS.' },
        { icon: 'Droplet', title: 'Sickled cells', body: 'Red blood cells lose their round shape and become crescent (sickle) shaped, sticky, and non-flexible.' },
        {
          icon: 'Zap',
          title: 'Two kinds of damage',
          body: '',
          split: [
            { title: 'Hemolysis', body: 'Cells die early, causing chronic hemolytic anemia.' },
            { title: 'Vaso-occlusion', body: 'Cells block small blood vessels, cutting blood and oxygen to tissues.' },
          ],
        },
        { icon: 'Activity', title: 'What people feel', body: 'Both lead to pain, fatigue, and organ damage.' },
      ],
    },
    {
      kind: 'where',
      id: 'where',
      nav: 'Where',
      title: 'Where SCD is most common',
      intro: 'SCD affects nearly 100 million people, and 300,000 children are born with it every year (WHO). Due to migration, it has become a global disease.',
      ranked: true,
      regions: [
        { name: 'Sub-Saharan Africa', lat: 2, lng: 20, note: 'Highest prevalence' },
        { name: 'South Asia', lat: 22, lng: 79 },
        { name: 'The Middle East', lat: 28, lng: 45 },
        { name: 'South America', lat: -12, lng: -58 },
      ],
      footnote: 'Ranked by prevalence, as described on this page.',
    },
    {
      kind: 'inherit',
      id: 'inherited',
      nav: 'Inheritance',
      title: 'How it is inherited',
      intro: 'People with SCD inherit genes for abnormal hemoglobin. The type of SCD depends on which genes pass from parents to child.',
      affected: 'Sickle cell disease',
      carrier: 'Sickle cell trait',
      carrierNote: 'Carriers have one sickle gene and one normal gene. They usually have no complications, except rarely after intensive exercise or if they get dehydrated.',
      types: [
        { code: 'HbSS', body: 'Two sickle genes' },
        { code: 'HbS/β-thal', body: 'One sickle and one thalassemia gene' },
        { code: 'Compound', body: 'One sickle and one other abnormal hemoglobin gene' },
      ],
    },
    {
      kind: 'cards',
      id: 'signs',
      nav: 'Early signs',
      title: 'Early signs in children',
      intro: 'Complications often show up in early childhood and typically span a lifetime.',
      groups: [
        {
          items: [
            { icon: 'Sun', title: 'Pale skin' },
            { icon: 'Eye', title: 'Yellow eyes' },
            { icon: 'Droplet', title: 'Dark-colored urine' },
            { icon: 'BatteryLow', title: 'Fatigue' },
            { icon: 'Baby', title: 'Excessive crying' },
            { icon: 'Hand', title: 'Painful swelling of hands and feet', body: 'Called dactylitis' },
            { icon: 'Thermometer', title: 'Recurrent fever', body: 'Due to infections' },
            { icon: 'CircleDot', title: 'Distended abdomen', body: 'From a large spleen' },
          ],
        },
      ],
    },
    {
      kind: 'body',
      id: 'complications',
      nav: 'Complications',
      title: 'A disease of every organ',
      intro: 'Tap a point to see how SCD can affect that part of the body.',
      spots: [
        { at: 'joints', title: 'Pain crises (VOCs)', body: 'Severe, recurrent pain called vaso-occlusive crises: the most distinguishing feature of the disease.' },
        { at: 'brain', title: 'Strokes', body: 'Strokes are among the complications of SCD. Screening for stroke is part of care.' },
        { at: 'lungs', title: 'Acute chest syndrome', body: 'Caused by blockage of small blood vessels within the lungs.' },
        { at: 'gall', title: 'Gallstones', body: 'A common complication of the ongoing breakdown of red blood cells.' },
        { at: 'kidneys', title: 'Kidneys', body: 'Severely affected by the disease, but usually in a silent way.' },
        { at: 'eyes', title: 'Eyes', body: 'Also severely affected, usually silently.' },
        { at: 'legs', title: 'Leg ulcers', body: 'Open sores on the legs are another complication.' },
      ],
      aside: [
        { icon: 'ShieldAlert', title: 'Recurrent infections', body: 'Infections come back again and again.' },
        { icon: 'TrendingDown', title: 'Worsening anemia', body: 'Anemia can suddenly get worse.' },
        { icon: 'Hospital', title: 'Frequent hospital care', body: 'Many emergency visits, hospital stays, and at times intensive care.' },
      ],
    },
    {
      kind: 'steps',
      id: 'diagnosis',
      nav: 'Diagnosis',
      title: 'How SCD is diagnosed',
      items: [
        { icon: 'Stethoscope', title: 'Clinical picture', body: 'A typical clinical presentation.' },
        { icon: 'TestTube', title: 'Hemolytic anemia', body: 'Presence of chronic hemolytic anemia.' },
        { icon: 'FlaskConical', title: 'Hemoglobin test', body: 'A high amount of HbS on hemoglobin assays.' },
        { icon: 'Microscope', title: 'Blood smear', body: 'Sickle forms seen under the microscope.' },
        { icon: 'Dna', title: 'Genetic studies', body: 'The sickle mutation, alone or with thalassemia or another abnormal hemoglobin.' },
      ],
    },
    {
      kind: 'treat',
      id: 'treatment',
      nav: 'Treatment',
      title: 'Treatment and care',
      intro: 'Comprehensive, patient-centered, multidisciplinary care with self-management at its core, aimed at preventing complications, improving quality of life, and prolonging survival.',
      items: [
        { icon: 'ShieldPlus', title: 'Prevention', body: 'Newborn screening, penicillin prophylaxis, vaccinations, and screening for complications such as stroke.' },
        { icon: 'Pill', title: 'Hydroxyurea (HU)', tag: 'From 9 months', body: 'Safe and effective at every age: fewer pain crises, complications and hospital stays, better anemia, fewer transfusions.' },
        { icon: 'Droplets', title: 'Transfusion', body: 'For selected patients only, mostly to prevent and treat strokes.' },
        { icon: 'Magnet', title: 'Iron chelation', body: 'Repeated transfusions build up iron that can damage organs. Chelation safely prevents and treats it.' },
        { icon: 'Sprout', title: 'Stem cell transplant', tag: 'The only cure', body: 'Healthy donor cells make new red blood cells. Only a small number of people find a well-matched donor.' },
        { icon: 'FlaskConical', title: 'Newer therapies', body: 'Crizanlizumab, Voxelotor and L-glutamine are listed on this page as FDA approved. Gene therapy trials are ongoing.' },
      ],
      note: { text: 'Want to learn about or join an SCD clinical trial?', href: 'https://clinicaltrials.gov/', label: 'Search ClinicalTrials.gov' },
    },
    {
      kind: 'callout',
      id: 'outlook',
      nav: 'Outlook',
      title: 'Living longer, facing new challenges',
      tone: 'navy',
      icon: 'Timer',
      body: [
        'Early diagnosis and preventive therapies significantly improve survival in high-resource countries. With better treatment, people are living longer, and the burden is shifting to adults.',
        'The move from pediatric to adult care is a high-risk period. Most people with SCD live in low-resource areas such as sub-Saharan Africa, where many are diagnosed late or die in early childhood before diagnosis.',
      ],
    },
    {
      kind: 'cards',
      id: 'challenges',
      nav: 'Challenges',
      title: 'What the SCD community needs',
      tone: 'dark',
      groups: [
        {
          items: [
            { icon: 'Scale', title: 'Equitable access', body: 'To disease-modifying therapies.' },
            { icon: 'Building2', title: 'Dedicated centers', body: 'Comprehensive SCD centers.' },
            { icon: 'HeartHandshake', title: 'Lifelong expert care', body: 'Compassionate health care providers.' },
            { icon: 'Megaphone', title: 'Education and awareness', body: 'For the public.' },
            { icon: 'Users', title: 'Engaged stakeholders', body: 'Shaping a better system of care everywhere.' },
          ],
        },
      ],
    },
  ],

  thalassemia: [
    {
      kind: 'flow',
      id: 'how',
      nav: 'How it works',
      title: 'Not enough hemoglobin',
      intro: 'Hemoglobin is the main protein inside red blood cells. Its job is to carry oxygen to every tissue.',
      steps: [
        { icon: 'Dna', title: 'A changed gene', body: 'A mutation in the gene responsible for hemoglobin production.' },
        { icon: 'Droplet', title: 'Less hemoglobin', body: 'The body cannot make enough hemoglobin.' },
        { icon: 'Wind', title: 'Less oxygen', body: 'Lower hemoglobin means less oxygen reaches the tissues.' },
      ],
    },
    {
      kind: 'cards',
      id: 'types',
      nav: 'Types',
      title: 'Two main types',
      groups: [
        {
          items: [
            { icon: 'Layers', title: 'Alpha thalassemia', body: 'The body makes very few or no alpha globin chains.', tag: 'α' },
            { icon: 'Layers', title: 'Beta thalassemia', body: 'The body makes very few or no beta globin chains.', tag: 'β' },
          ],
        },
      ],
    },
    {
      kind: 'where',
      id: 'where',
      nav: 'Where',
      title: 'Where thalassemia is most common',
      intro: 'Most prevalent in Asia, Africa and the Mediterranean region. Due to migration, it has become a global disease, and it is underrecognized even where it is common.',
      regions: [
        { name: 'Asia', lat: 24, lng: 92 },
        { name: 'Africa', lat: 4, lng: 20 },
        { name: 'The Mediterranean', lat: 38, lng: 16 },
      ],
    },
    {
      kind: 'inherit',
      id: 'inherited',
      nav: 'Inheritance',
      title: 'How it is inherited',
      intro: 'Thalassemia is autosomal recessive: a child born with it has two thalassemia genes, one from each parent.',
      affected: 'Thalassemia',
      carrier: 'Thalassemia trait',
      carrierNote: 'Carriers have one thalassemia gene. They are usually asymptomatic, may have mild anemia and can live normal lives, but can pass the gene to their children.',
    },
    {
      kind: 'spectrum',
      id: 'severity',
      nav: 'Severity',
      title: 'From severe to silent',
      levels: [
        {
          label: 'Severe disease',
          tone: 'red',
          summary: 'Early onset symptoms',
          items: [
            'Severe pallor, yellow eyes, dark-colored urine',
            'Decreased appetite, tiredness and dizziness',
            'Headaches, breathing difficulties or irregular heartbeat',
            'Without early treatment: facial and bony deformities, a bulging abdomen from a large spleen and liver, and often death in the first decade from severe anemia and heart failure',
          ],
        },
        {
          label: 'Moderate disease',
          tone: 'coral',
          summary: 'Moderate anemia, later onset',
          items: ['With age: leg ulcers', 'Silent strokes', 'Hypercoagulability', 'Pulmonary hypertension', 'Iron overload'],
        },
        {
          label: 'Carriers',
          tone: 'teal',
          summary: 'Usually no symptoms',
          items: ['May have mild anemia', 'Can live normal lives', 'Can pass the gene on to their children'],
        },
      ],
    },
    {
      kind: 'steps',
      id: 'diagnosis',
      nav: 'Diagnosis',
      title: 'How thalassemia is diagnosed',
      items: [
        { icon: 'Stethoscope', title: 'Clinical picture', body: 'A typical clinical presentation.' },
        { icon: 'TestTube', title: 'Hemolytic anemia', body: 'Presence of chronic hemolytic anemia.' },
        { icon: 'FlaskConical', title: 'Hemoglobin test', body: 'Abnormal hemoglobin assay levels.' },
        { icon: 'Microscope', title: 'Blood smear', body: 'Thalassemia changes seen on the smear.' },
        { icon: 'Dna', title: 'Genetic studies', body: 'Showing the thalassemia mutation.' },
      ],
    },
    {
      kind: 'treat',
      id: 'treatment',
      nav: 'Treatment',
      title: 'Treatment and care',
      intro: 'Every patient should receive education, genetic counseling, needed treatment and regular monitoring. Plans are individual and set by the managing health care professional.',
      items: [
        { icon: 'GraduationCap', title: 'For carriers', body: 'Lifestyle management and genetic counseling.' },
        { icon: 'Droplets', title: 'Transfusions', body: 'Packed red blood cell transfusions.' },
        { icon: 'Magnet', title: 'Iron chelation', body: 'Removes the excess iron that builds up.' },
        { icon: 'Sprout', title: 'Bone marrow transplant', tag: 'A path to cure', body: 'With transplantation and emerging therapies, the prospect of a cure is high.' },
        { icon: 'Pill', title: 'Medications', body: 'To aid red blood cell development.' },
        { icon: 'Scissors', title: 'Spleen removal', body: 'One of the options for symptomatic thalassemia.' },
        { icon: 'Dna', title: 'Gene therapy', body: 'Promising trials are underway, awaiting long-term safety data.' },
      ],
    },
    {
      kind: 'callout',
      id: 'outlook',
      nav: 'Outlook',
      title: 'High survival, when care is available',
      tone: 'navy',
      icon: 'Timer',
      body: [
        'With early diagnosis and the right treatment, people with thalassemia have high survival rates and good quality of life.',
        'Sadly, thousands of people with thalassemia, across all age groups, do not have access to this care.',
      ],
    },
    {
      kind: 'cards',
      id: 'prevention',
      nav: 'Prevention',
      title: 'Prevention programs',
      intro: 'Shown to be cost-effective, but adopted in only a few countries. Cultural, religious, ethical and legal differences need to be considered when planning them.',
      tone: 'dark',
      groups: [
        {
          items: [
            { icon: 'Megaphone', title: 'Public awareness' },
            { icon: 'Search', title: 'Carrier screening' },
            { icon: 'Users', title: 'Genetic counseling', body: 'Helping couples make informed choices.' },
            { icon: 'Baby', title: 'Preimplantation and prenatal diagnosis' },
          ],
        },
      ],
    },
  ],

  'pyruvate-kinase-deficiency': [
    {
      kind: 'flow',
      id: 'how',
      nav: 'How it works',
      title: 'Red cells without energy',
      steps: [
        { icon: 'Dna', title: 'The PKLR gene', body: 'People with PK deficiency have at least two disease-causing variants, one on each copy of the PKLR gene on chromosome 1.' },
        { icon: 'Zap', title: 'Missing enzyme', body: 'Pyruvate kinase helps break down glucose into ATP, the energy cells use. Without enough of it, red cells run short of energy.' },
        { icon: 'Droplet', title: 'Cells break down', body: 'Lacking energy, red blood cells break down and die. The spleen destroys the broken cells.' },
        { icon: 'BatteryLow', title: 'Hemolytic anemia', body: 'Red cells break down faster than the body can replace them.' },
      ],
    },
    {
      kind: 'compare',
      id: 'lifespan',
      nav: 'Cell lifespan',
      title: 'How long a red blood cell lasts',
      bars: [
        { label: 'Healthy red blood cell', value: '~120 days (about 4 months)', width: 100, tone: 'muted' },
        { label: 'With PK deficiency', value: 'Roughly a few weeks', width: 22, tone: 'red' },
      ],
    },
    {
      kind: 'stats',
      id: 'genetics',
      nav: 'Genetics',
      title: 'A disease of many mutations',
      intro: 'The variety of causative mutations is thought to explain why symptoms vary so much from person to person.',
      items: [
        { value: '300+', label: 'unique PKLR mutations reported, most very rare', icon: 'Dna' },
        { value: '~25%', pct: 25, label: 'of patients appear to have a previously unrecorded mutation' },
      ],
    },
    {
      kind: 'inherit',
      id: 'inherited',
      nav: 'Inheritance',
      title: 'How it is inherited',
      intro: 'A person has PK deficiency when both copies of their PKLR gene carry a disease-causing variant, one inherited from each parent.',
      affected: 'PK deficiency',
      carrier: 'Carrier',
      carrierNote: 'Someone with one changed copy and one working copy carries the gene.',
    },
    {
      kind: 'cards',
      id: 'symptoms',
      nav: 'Symptoms',
      title: 'Symptoms vary, but anemia is constant',
      groups: [
        {
          label: 'Signs of chronic anemia',
          items: [
            { icon: 'BatteryLow', title: 'Fatigue and tiredness' },
            { icon: 'Wind', title: 'Shortness of breath' },
            { icon: 'Moon', title: 'Lethargy' },
            { icon: 'Brain', title: 'Headache' },
            { icon: 'Waves', title: 'Brain fog and trouble concentrating' },
            { icon: 'Bone', title: 'Bone pain' },
          ],
        },
        {
          label: 'Other symptoms',
          items: [
            { icon: 'Sun', title: 'Pale skin' },
            { icon: 'Eye', title: 'Jaundice of the skin and eyes' },
            { icon: 'CircleDot', title: 'Gallstones' },
            { icon: 'Layers', title: 'Enlarged spleen' },
            { icon: 'Bandage', title: 'Leg ulcers' },
            { icon: 'Bone', title: 'Osteopenia or osteoporosis' },
            { icon: 'TrendingDown', title: 'Poor appetite' },
            { icon: 'HeartPulse', title: 'Pulmonary hypertension' },
            { icon: 'Droplets', title: 'Thrombosis' },
          ],
        },
      ],
    },
    {
      kind: 'body',
      id: 'iron',
      nav: 'Iron overload',
      title: 'The hidden danger: iron overload',
      intro: 'Anemia lowers quality of life, but the long-term effects of iron overload are life-threatening. Monitoring for it is advised at all ages. Tap a point to see where excess iron can be stored.',
      spots: [
        { at: 'heart', title: 'Heart', body: 'Iron stored in the heart can lead to arrhythmia.' },
        { at: 'liver', title: 'Liver', body: 'Can lead to cirrhosis, enlargement, or liver cancer.' },
        { at: 'endocrine', title: 'Endocrine organs', body: 'Hormone problems such as diabetes, thyroid disease, and delayed puberty.' },
        { at: 'joints', title: 'Joints', body: 'Iron in the joints can lead to arthritis.' },
      ],
    },
    {
      kind: 'steps',
      id: 'diagnosis',
      nav: 'Diagnosis',
      title: 'How PK deficiency is diagnosed',
      intro: 'Because it is rare and symptoms vary widely, PK deficiency is often misdiagnosed or missed. Without the right diagnosis, people cannot get the care they need.',
      items: [
        { icon: 'TestTube', title: 'Enzyme activity test', body: 'A blood sample shows lower PK enzyme activity.' },
        { icon: 'Dna', title: 'Genetic testing', body: 'Identifies changes in the PKLR gene. Recommended to confirm a diagnosis made by enzyme testing.' },
        { icon: 'Repeat', title: 'Cross-check', body: 'Enzyme testing confirms a gene-test diagnosis when two known disease-causing mutations are not found.' },
      ],
    },
    {
      kind: 'treat',
      id: 'treatment',
      nav: 'Treatment',
      title: 'Treatment',
      items: [
        { icon: 'Droplets', title: 'Transfusion or exchange', body: 'Red blood cell transfusion or exchange.' },
        { icon: 'Pill', title: 'Folic acid', body: 'Supplements.' },
        { icon: 'Zap', title: 'Mitapivat', body: 'A drug that activates pyruvate kinase.' },
        { icon: 'Scissors', title: 'Splenectomy', body: 'Removal of the spleen.' },
        { icon: 'Magnet', title: 'Chelation therapy', body: 'To remove excess iron.' },
        { icon: 'Sprout', title: 'Stem cell transplant', body: 'There are reported cases.' },
        { icon: 'Dna', title: 'Gene therapy', tag: 'Future', body: 'A possible treatment in the future.' },
      ],
      note: { text: 'Guidelines for diagnosis, monitoring and treatment are available online.', href: 'https://www.pkdguidelines.org', label: 'PKD guidelines' },
    },
  ],

  hemophilia: [
    {
      kind: 'flow',
      id: 'how',
      nav: 'How it works',
      title: 'When blood cannot clot properly',
      steps: [
        { icon: 'Droplet', title: 'Missing pieces', body: 'Blood clotting proteins, or the platelets that help blood clot, are missing or do not work properly.' },
        { icon: 'Clock', title: 'Slow clotting', body: 'Blood takes longer to clot.' },
        { icon: 'ShieldAlert', title: 'Prolonged bleeding', body: 'The main risk is internal bleeding into muscles, joints or vital organs, which can cause death.' },
      ],
    },
    {
      kind: 'myth',
      id: 'myth',
      nav: 'Myth vs fact',
      title: 'A common myth',
      myth: 'People with hemophilia bleed a lot from minor cuts.',
      fact: 'They do not bleed more or faster than other people, they bleed for longer. External wounds are usually not serious. Internal bleeding is what matters.',
    },
    {
      kind: 'cards',
      id: 'family',
      nav: 'The disorders',
      title: 'A family of bleeding disorders',
      groups: [
        {
          items: [
            { icon: 'Droplet', title: 'Hemophilia A', tag: '<1 in 10,000', body: 'Factor VIII, a clotting protein, is lacking.' },
            { icon: 'Droplet', title: 'Hemophilia B', tag: '~1 in 50,000', body: 'Factor IX is lacking. Even less common than A.' },
            { icon: 'Droplets', title: 'Von Willebrand disease', tag: 'Most common', body: 'Not enough von Willebrand factor, or it does not work, so blood takes longer to clot.' },
            { icon: 'FlaskConical', title: 'Rare factor deficiencies', body: 'Low levels of factor I, II, V, VII, X, XI or XIII. Treatable, but no cures.' },
            { icon: 'CircleDot', title: 'Platelet function disorders', body: 'Platelets do not work properly. Can be hereditary or acquired.' },
          ],
        },
      ],
    },
    {
      kind: 'body',
      id: 'bleeds',
      nav: 'Where bleeds happen',
      title: 'Where bleeding happens',
      intro: 'In hemophilia, the danger is internal bleeding. Tap a point to see where.',
      spots: [
        { at: 'knee', title: 'Knees', body: 'Joints are the most common place for bleeds, especially the knees.' },
        { at: 'ankle', title: 'Ankles', body: 'A frequent site of joint bleeds.' },
        { at: 'elbow', title: 'Elbows', body: 'Also commonly affected.' },
        { at: 'muscles', title: 'Muscles and tissues', body: 'Bleeding into muscles and tissues.' },
        { at: 'brain', title: 'Brain', body: 'When bleeding happens in a vital organ, especially the brain, life is in danger.' },
      ],
      aside: [
        { icon: 'Venus', title: 'Heavy periods', body: 'Without diagnosis, they lower quality of life and can lead to unnecessary hysterectomies.' },
        { icon: 'Baby', title: 'Childbirth', body: 'Women with bleeding disorders face a risk of hemorrhage during childbirth.' },
        { icon: 'Bandage', title: 'Injury and surgery', body: 'Prolonged bleeding after injury or surgery can be life-threatening.' },
      ],
    },
    {
      kind: 'steps',
      id: 'diagnosis',
      nav: 'Diagnosis',
      title: 'How hemophilia is diagnosed',
      intro: 'Hemophilia is hereditary, passed on from mother to child at conception. If doctors suspect it in a young child, simple lab tests follow.',
      items: [
        { icon: 'TestTube', title: 'A blood sample', body: 'Taken to measure factor VIII and factor IX.' },
        { icon: 'Search', title: 'Is it a bleeding disorder?', body: 'The tests show whether the person has one.' },
        { icon: 'Layers', title: 'Which kind?', body: 'And what kind of bleeding disorder it is.' },
        { icon: 'Gauge', title: 'How severe?', body: 'And how severe it is.' },
      ],
    },
    {
      kind: 'treat',
      id: 'treatment',
      nav: 'Treatment',
      title: 'Treatment and care',
      intro: 'All the medical services a person with an inherited bleeding disorder and their family need are provided at a comprehensive care clinic.',
      items: [
        { icon: 'Syringe', title: 'Factor replacement', tag: 'Basic treatment', body: 'Infusing factor VIII or IX concentrates into the bloodstream to prevent or control bleeding.' },
        { icon: 'ShieldPlus', title: 'Monoclonal antibody', tag: 'Hemophilia A', body: 'A newer treatment that mimics factor VIII in clotting, injected under the skin.' },
        { icon: 'Home', title: 'Home care', body: 'Prophylactic and on-demand home care lets most young people grow up without severe joint disease.' },
      ],
    },
  ],

  'aplastic-anemia': [
    {
      kind: 'flow',
      id: 'how',
      nav: 'How it works',
      title: 'When the marrow stops',
      steps: [
        { icon: 'Bone', title: 'Damaged marrow', body: 'Stem cells, or the environment in the bone marrow, are defective or damaged.' },
        { icon: 'TrendingDown', title: 'Too few blood cells', body: 'The marrow fails to produce enough blood cells for the body’s needs.' },
        { icon: 'Droplets', title: 'All three counts low', body: 'Red blood cells, white blood cells and platelets are all low.' },
      ],
    },
    {
      kind: 'stats',
      id: 'who',
      nav: 'Who',
      title: 'Who is affected',
      intro: 'A rare and serious condition that can develop at any age, regardless of race or gender.',
      items: [
        { value: 'Any age', label: 'but diagnosed more often in children, young adults and older adults', icon: 'UserRound' },
        { value: '1 : 1', label: 'men and women are equally likely to have it', icon: 'Users' },
        { value: '2–3×', label: 'more common in Asian countries', icon: 'Globe' },
      ],
    },
    {
      kind: 'cards',
      id: 'course',
      nav: 'Course',
      title: 'How it can unfold',
      groups: [
        {
          items: [
            { icon: 'Zap', title: 'Sudden or slow', body: 'It can occur suddenly, or come on slowly and worsen over time.' },
            { icon: 'Gauge', title: 'Mild or severe', body: 'Severity varies from person to person.' },
            { icon: 'HeartHandshake', title: 'Treatable', body: 'With prompt and proper care, most people can be successfully treated.' },
          ],
        },
      ],
    },
    {
      kind: 'cards',
      id: 'symptoms',
      nav: 'Symptoms',
      title: 'Signs and symptoms',
      intro: 'Aplastic anemia can have no symptoms. When present, they can include:',
      groups: [
        {
          label: 'Energy, breathing and heart',
          items: [
            { icon: 'BatteryLow', title: 'Fatigue' },
            { icon: 'Wind', title: 'Shortness of breath' },
            { icon: 'HeartPulse', title: 'Rapid or irregular heart rate' },
            { icon: 'Waves', title: 'Dizziness' },
            { icon: 'Brain', title: 'Headache' },
          ],
        },
        {
          label: 'Infection',
          items: [
            { icon: 'ShieldAlert', title: 'Frequent or prolonged infections' },
            { icon: 'Thermometer', title: 'Fever' },
          ],
        },
        {
          label: 'Bleeding and skin',
          items: [
            { icon: 'CircleDot', title: 'Unexplained or easy bruising' },
            { icon: 'Droplet', title: 'Nosebleeds and bleeding gums' },
            { icon: 'Bandage', title: 'Prolonged bleeding from cuts' },
            { icon: 'Sun', title: 'Pale skin' },
            { icon: 'Brush', title: 'Skin rash' },
          ],
        },
      ],
    },
    {
      kind: 'steps',
      id: 'diagnosis',
      nav: 'Diagnosis',
      title: 'How aplastic anemia is diagnosed',
      items: [
        { icon: 'ClipboardList', title: 'Medical history', body: 'To find the cause of symptoms and give an accurate diagnosis.' },
        { icon: 'TestTube', title: 'Blood tests', body: 'Red cell, white cell and platelet levels are all low.' },
        { icon: 'Microscope', title: 'Bone marrow biopsy', body: 'A small sample, often from the hipbone, shows fewer blood cells than normal. A biopsy is required to confirm the diagnosis.' },
      ],
    },
    {
      kind: 'treat',
      id: 'treatment',
      nav: 'Treatment',
      title: 'Treatment',
      items: [
        { icon: 'Droplets', title: 'Blood transfusion', body: 'Helps patients with low blood counts.' },
        { icon: 'Sprout', title: 'Growth factors', body: 'Man-made versions of natural hormones that signal the marrow to make more red cells, white cells or platelets.' },
        { icon: 'ShieldPlus', title: 'Immunosuppressive therapy', body: 'Stops the immune system attacking the marrow, so stem cells can grow.' },
        { icon: 'Syringe', title: 'Bone marrow transplant', tag: 'Possible cure', body: 'Replaces unhealthy blood-forming stem cells with healthy ones. There are potential risks and long-term side effects.' },
      ],
    },
  ],

  'fanconi-anemia': [
    {
      kind: 'flow',
      id: 'how',
      nav: 'How it works',
      title: 'More than a blood disorder',
      intro: 'Fanconi anemia is a rare inherited condition that affects the bone marrow and many other parts of the body.',
      steps: [
        { icon: 'Bone', title: 'Bone marrow', body: 'The marrow does not create healthy blood cells and platelets.' },
        { icon: 'Ribbon', title: 'Cancer risk', body: 'People with FA have a higher risk of blood disorders and some kinds of cancer.' },
        { icon: 'UserRound', title: 'The whole body', body: 'FA also causes physical differences that can affect organs and appearance.' },
      ],
    },
    {
      kind: 'stats',
      id: 'body',
      nav: 'Effects',
      title: 'How FA affects the body',
      items: [
        { value: '~90%', pct: 90, label: 'have bone marrow failure: the marrow does not make enough healthy blood cells' },
        { value: '~75%', pct: 75, label: 'of children born with FA have physical abnormalities, affecting appearance and some internal organs' },
        { value: '10–30%', pct: 30, label: 'develop certain cancers, including leukemia, often at earlier ages' },
      ],
      note: 'Bone marrow failure can lead to blood disorders such as aplastic anemia and myelodysplastic syndrome (MDS), a form of pre-leukemia.',
    },
    {
      kind: 'timeline',
      id: 'marrow',
      nav: 'Marrow failure',
      title: 'When marrow failure shows',
      intro: 'About half of children and adults with FA have symptoms of bone marrow failure.',
      max: 60,
      unit: 'age',
      marks: [
        { at: 10, label: 'By age 10', body: 'Most children with FA develop marrow failure symptoms.' },
        { at: 50, label: 'By age 50', body: 'Nearly all adults with FA develop these symptoms.' },
      ],
    },
    {
      kind: 'steps',
      id: 'diagnosis',
      nav: 'Diagnosis',
      title: 'Diagnosis often starts elsewhere',
      intro: 'Health care providers usually diagnose the conditions FA causes first, and then diagnose FA.',
      items: [
        { icon: 'UserRound', title: 'Physical abnormalities', body: 'About 60% of people diagnosed with FA have differences in the shape and size of parts of the body and organs.' },
        { icon: 'Bone', title: 'Progressive marrow failure', body: 'Symptoms of the marrow failing over time.' },
        { icon: 'Ribbon', title: 'Cancer', body: 'Often acute myeloid leukemia (AML), or tumors of the head, neck, skin, gut or genital tract. About 30% of adults were in cancer treatment when diagnosed with FA.' },
      ],
    },
    {
      kind: 'treat',
      id: 'treatment',
      nav: 'Treatment',
      title: 'Treatment',
      intro: 'Treatment usually focuses on managing the blood disorders FA causes.',
      items: [
        { icon: 'Syringe', title: 'Bone marrow transplant', body: 'For leukemia, pre-leukemia, or bone marrow failure.' },
        { icon: 'Pill', title: 'Androgen therapy', body: 'Stimulates red blood cell production; may be recommended for anemia.' },
        { icon: 'Sprout', title: 'Synthetic growth factors', body: 'Help the marrow make more red and white blood cells.' },
        { icon: 'Scissors', title: 'Surgery', body: 'To correct physical abnormalities or repair damaged organs.' },
      ],
    },
  ],
};
