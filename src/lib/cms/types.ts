/**
 * The content shapes the public site reads.
 *
 * Each type mirrors a Payload collection (docs/content-contracts.md has the
 * field-by-field mapping and what staff edit in the portal). Pages never read
 * src/content directly for these: they call the loaders in src/lib/cms, which
 * read static data today and the Payload Local API once it is connected. Keep
 * these types and the Payload collection configs in step.
 */

/** A file in Payload's `media` collection (stored in Supabase Storage). */
export type MediaFile = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  filename?: string;
  mimeType?: string;
  /** Bytes. */
  filesize?: number;
};

/* ------------------------------------------------------------------ Albums */

/** Payload `albums.eventType` select. Staff can add values; each needs a label below. */
export type EventType = 'congress' | 'roundtable' | 'seminar' | 'awareness-day' | 'advocacy' | 'consultation';

export const eventTypeLabels: Record<EventType, string> = {
  congress: 'Congress',
  roundtable: 'Roundtable',
  seminar: 'Seminar',
  'awareness-day': 'Awareness day',
  advocacy: 'Advocacy',
  consultation: 'Consultation',
};

export type Photo = MediaFile & {
  caption?: string;
  credit?: string;
  /** Id of one of the album's `sets`, e.g. a Congress day or hall. */
  set?: string;
};

/** Payload `albums`. */
export type Album = {
  slug: string;
  title: string;
  eventType: EventType;
  /** ISO date: `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Drives sorting and the year filter. */
  date: string;
  /** How the date reads on the page, e.g. "23 to 25 October 2026". */
  dateLabel: string;
  location?: string;
  /** Region id from the regions collection, e.g. `afr`. */
  region?: string;
  summary?: string;
  cover?: Photo;
  /** Optional groups inside an album (Day 1, Hall 5, ...), shown as chips. */
  sets?: { id: string; label: string }[];
  photos: Photo[];
  /** The album on the current WordPress site. Remove after import. */
  legacyUrl?: string;
  /** Payload `events` relation, when the album belongs to a listed event. */
  event?: string;
};

/* --------------------------------------------------------------- Resources */

export type ResourceGroup = 'all' | 'hemoglobinopathies' | 'bleeding' | 'marrow' | 'enzymopathies' | 'spherocytosis' | 'trials';
export type ResourceType = 'video' | 'presentation' | 'podcast' | 'toolkit' | 'guideline' | 'report';

/** Payload `resources`. A resource is a file staff upload, or a link out. */
export type Resource = {
  id: string;
  title: string;
  type: ResourceType;
  group: ResourceGroup;
  summary?: string;
  /** Who made it, when it isn't GANSID. */
  source?: string;
  /** How the date reads, e.g. "June 2024". */
  date?: string;
  /** An uploaded file people can download. */
  file?: MediaFile & { formatLabel?: string };
  /** A video we can play in the modal: an uploaded file or a YouTube id. */
  video?: { kind: 'file'; url: string } | { kind: 'youtube'; id: string };
  /** Where the item lives when it isn't a file here (Drive folder, podcast site). */
  link?: { url: string; label: string };
  thumbnail?: MediaFile;
  languages?: string[];
};

/* -------------------------------------------------------------------- Jobs */

/**
 * Field types for application forms. Same names as the portal's form builder
 * (gansid-cms/forms-design.md §4), so a job's form is an ordinary `forms`
 * document and its answers land in the shared `submissions` table.
 */
export type FieldType =
  | 'short-text'
  | 'long-text'
  | 'email'
  | 'phone'
  | 'country'
  | 'url'
  | 'select'
  | 'radio'
  | 'checkboxes'
  | 'yes-no'
  | 'file'
  | 'consent'
  | 'date'
  | 'number'
  | 'note'
  | 'social-links'
  | 'section';

export type FormField = {
  /** Stable key: answers and CSV columns use it, so it survives a reworded label. */
  key: string;
  type: FieldType;
  label: string;
  required?: boolean;
  help?: string;
  placeholder?: string;
  options?: string[];
  /** File fields: accepted types and size cap. */
  accept?: string;
  maxSizeMb?: number;
  /** Two short fields can sit side by side on wide screens. */
  width?: 'half' | 'full';
  /** Number fields: limits. */
  min?: number;
  max?: number;
  /** social-links: `options` are the channels listed by default; people can add others.
   * The answer is `SocialLink[]`. */
  /** Show this field only when another answer matches (equals, or is ticked among checkboxes). */
  showIf?: { key: string; equals: string };
};

/** One answer row of a `social-links` field. `extra` marks a channel the person added themselves. */
export type SocialLink = { channel: string; handle: string; extra?: boolean };

/** A Payload `forms` document, as the public renderer needs it. */
export type ApplicationForm = {
  slug: string;
  /** The starter template it was made from, for staff reference. */
  template?: string;
  fields: FormField[];
  /** Shown after a successful submit. */
  confirmation: string;
  /** Wording, so one renderer serves applications, sign-ups and stories. Defaults suit a job application. */
  action?: string;
  submitLabel?: string;
  doneTitle?: string;
  doneLink?: { label: string; href: string };
};

export type Employment = 'volunteer' | 'staff' | 'contract' | 'internship';
export const employmentLabels: Record<Employment, string> = {
  volunteer: 'Volunteer',
  staff: 'Staff',
  contract: 'Contract',
  internship: 'Internship',
};

export type Workplace = 'remote' | 'hybrid' | 'on-site';
export const workplaceLabels: Record<Workplace, string> = { remote: 'Remote', hybrid: 'Hybrid', 'on-site': 'On site' };

/** Payload `jobs`. Applicants and their answers live in the portal, per job. */
export type Job = {
  slug: string;
  title: string;
  status: 'open' | 'closed';
  employment: Employment;
  workplace: Workplace;
  /** Region ids the role covers; empty means global. */
  regions: string[];
  /** One per region, a single post, etc. */
  openingsNote?: string;
  hours: string;
  reportsTo: string;
  payLabel: string;
  payNote: string;
  summary: string;
  environment: string;
  sections: { id: string; label: string; items: string[]; assets?: string[] }[];
  /** ISO date the posting went up. */
  postedAt: string;
  /** How the posted date reads when only the month is known. */
  postedLabel: string;
  /** ISO date applications close; absent means open until filled. */
  closesAt?: string;
  contactEmail: string;
  form: ApplicationForm;
  /** Roles tied to regions can show which regions already have someone in post. */
  coverage?: { heading: [string, string]; intro: string };
};
