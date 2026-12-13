/**
 * The six inherited blood disorders GANSID serves. Body copy lives in
 * ./disorders/<slug>.md, carried over verbatim from the current site; this
 * file holds the structured bits the layout needs (family, summary, key figures,
 * sources). Every figure is quoted from that page's own copy.
 */
export type Disorder = {
  slug: string;
  name: string;
  short?: string;
  family:
    | "Hemoglobinopathies"
    | "Red cell enzyme disorders"
    | "Inherited bleeding disorders"
    | "Bone marrow failure syndromes";
  tone: "red" | "navy" | "teal" | "coral";
  summary: string;
  facts: { value: string; label: string }[];
  sources?: { label: string; href: string }[];
  /** Where the old WordPress page lived, for redirects. */
  legacyPath: string;
  /**
   * The 3D cell illustration in the hero. `affected` captions are quoted from
   * the page copy; `healthy` captions describe what the illustration shows.
   */
  specimen: {
    mode: SpecimenMode;
    /** Short name for the picker on the overview page. */
    chip: string;
    healthyLabel: string;
    affectedLabel: string;
    healthy: string;
    affected: string;
  };
};

export type SpecimenMode = "scd" | "thal" | "pkd" | "hemo" | "aa" | "fa";

export const disorders: Disorder[] = [
  {
    slug: "sickle-cell-disease",
    name: "Sickle cell disease",
    short: "SCD",
    family: "Hemoglobinopathies",
    tone: "red",
    summary:
      "One of the most common inherited blood disorders worldwide, caused by an abnormal hemoglobin called HbS. Over recent years and due to migration, SCD has become a global disease.",
    facts: [
      { value: "~100M", label: "people affected globally (WHO)" },
      { value: "300,000", label: "children born with SCD every year (WHO)" },
      {
        value: "9 months",
        label: "age at which all children with SCD should start hydroxyurea",
      },
    ],
    legacyPath: "/sickle-cell-disease",
    specimen: {
      mode: "scd",
      chip: "Sickle cell",
      healthyLabel: "Healthy red cell",
      affectedLabel: "Sickled cell",
      healthy:
        "Round, flexible, and can move freely through small blood vessels.",
      affected: "Crescent (sickle) shaped, sticky, and non-flexible.",
    },
  },
  {
    slug: "thalassemia",
    name: "Thalassemia",
    family: "Hemoglobinopathies",
    tone: "navy",
    summary:
      "An inherited blood disorder caused by the inability of the body to make enough hemoglobin. Most prevalent in Asia, Africa and the Mediterranean region, and due to migration, a global one.",
    facts: [
      { value: "2", label: "main types: alpha and beta thalassemia" },
      {
        value: "Recessive",
        label: "a child inherits one thalassemia gene from each parent",
      },
    ],
    legacyPath: "/thalassemia",
    specimen: {
      mode: "thal",
      chip: "Thalassemia",
      healthyLabel: "Healthy red cell",
      affectedLabel: "With thalassemia",
      healthy: "Hemoglobin is the main protein inside red blood cells.",
      affected:
        "Decreased hemoglobin levels result in reduced oxygen delivery to tissues.",
    },
  },
  {
    slug: "pyruvate-kinase-deficiency",
    name: "Pyruvate kinase deficiency",
    short: "PKD",
    family: "Red cell enzyme disorders",
    tone: "coral",
    summary:
      "An inherited disease characterized by the rapid breakdown of red blood cells due to a deficiency of a key enzyme called pyruvate kinase.",
    facts: [
      { value: "300+", label: "unique mutations in the PKLR gene reported" },
      {
        value: "~120 days",
        label:
          "life of a healthy red blood cell, versus a few weeks in PK deficiency",
      },
      {
        value: "~25%",
        label: "of patients appear to have a previously unrecorded mutation",
      },
    ],
    sources: [
      { label: "PKD guidelines", href: "https://www.pkdguidelines.org" },
    ],
    legacyPath: "/pyruvate-kinase-deficiency-pkd",
    specimen: {
      mode: "pkd",
      chip: "PK deficiency",
      healthyLabel: "Healthy red cell",
      affectedLabel: "With PK deficiency",
      healthy:
        "Pyruvate kinase helps red cells turn glucose into the energy they use.",
      affected: "Lacking energy, red blood cells break down and die.",
    },
  },
  {
    slug: "hemophilia",
    name: "Hemophilia",
    family: "Inherited bleeding disorders",
    tone: "teal",
    summary:
      "Inherited bleeding disorders are a family of diseases in which blood clotting proteins or platelets that help the blood to clot are missing or do not function properly, resulting in prolonged bleeding.",
    facts: [
      { value: "<1 in 10,000", label: "people have hemophilia A" },
      { value: "~1 in 50,000", label: "people have hemophilia B" },
      {
        value: "VWD",
        label: "von Willebrand disease is the most common bleeding disorder",
      },
    ],
    sources: [
      {
        label: "Canadian Hemophilia Society",
        href: "https://www.hemophilia.ca/bleeding-disorders/",
      },
    ],
    legacyPath: "/hemophilia",
    specimen: {
      mode: "hemo",
      chip: "Hemophilia",
      healthyLabel: "Normal clotting",
      affectedLabel: "With hemophilia",
      healthy: "Clotting proteins and platelets help the blood to clot.",
      affected: "The blood of a person with hemophilia does not clot normally.",
    },
  },
  {
    slug: "aplastic-anemia",
    name: "Aplastic anemia",
    family: "Bone marrow failure syndromes",
    tone: "navy",
    summary:
      "A disease in which the bone marrow stops producing enough blood cells. With prompt and proper care, most people who have aplastic anemia can be successfully treated.",
    facts: [
      { value: "2–3×", label: "more common in Asian countries" },
      {
        value: "Any age",
        label:
          "though diagnosed more often in children, young adults and older adults",
      },
    ],
    sources: [
      {
        label: "Mayo Clinic",
        href: "https://www.mayoclinic.org/diseases-conditions/aplastic-anemia/symptoms-causes/syc-20355015",
      },
      {
        label: "Aplastic Anemia and MDS International Foundation",
        href: "https://www.aamds.org/diseases/aplastic-anemia",
      },
    ],
    legacyPath: "/aplastic-anemia",
    specimen: {
      mode: "aa",
      chip: "Aplastic anemia",
      healthyLabel: "Healthy marrow",
      affectedLabel: "With aplastic anemia",
      healthy:
        "Normally, red blood cell, white blood cell, and platelet levels stay within certain ranges.",
      affected: "The bone marrow stops producing enough blood cells.",
    },
  },
  {
    slug: "fanconi-anemia",
    name: "Fanconi anemia",
    short: "FA",
    family: "Bone marrow failure syndromes",
    tone: "coral",
    summary:
      "A rare inherited condition that affects the bone marrow and many other parts of the body. The bone marrow doesn’t create healthy blood cells and platelets, and there is an increased risk of some cancers.",
    facts: [
      { value: "~90%", label: "of people with FA have bone marrow failure" },
      {
        value: "~75%",
        label: "of children born with FA have physical abnormalities",
      },
      { value: "10–30%", label: "develop certain cancers, including leukemia" },
    ],
    sources: [
      {
        label: "Cleveland Clinic",
        href: "https://my.clevelandclinic.org/health/diseases/14473-fanconi-anemia-fa",
      },
    ],
    legacyPath: "/fanconi-anemia",
    specimen: {
      mode: "fa",
      chip: "Fanconi anemia",
      healthyLabel: "Healthy marrow",
      affectedLabel: "With Fanconi anemia",
      healthy:
        "Healthy bone marrow makes red cells, white cells and platelets.",
      affected: "Bone marrow doesn’t create healthy blood cells and platelets.",
    },
  },
];

export const disorderFamilies = [
  "Hemoglobinopathies",
  "Red cell enzyme disorders",
  "Inherited bleeding disorders",
  "Bone marrow failure syndromes",
] as const;
