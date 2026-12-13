/**
 * Regional networks. Source: /regional-networks, /regions-of-the-gansid,
 * /africa-region-afr, /southeast-asia-region-sear and the linked lead bios
 * (/mary-akua-ampomah, /ayoola-alaba-olajide, /dr-j-s-arora), plus board
 * regions from /board-of-directors and dated activity from the events and
 * advocacy pages. Captured 19 Nov 2026. Bios are trimmed, not rewritten.
 */
import { regions as baseRegions } from '../about';
import { board } from './people';

const OLD = 'https://inheritedblooddisorders.world';

export type RegionLead = { name: string; title: string; photo: string; bio: string[]; more: string };
export type RegionActivity = { date: string; place?: string; title: string; href?: string };
export type RegionLink = { label: string; href: string; kind: 'whatsapp' | 'forum' | 'page' };
export type RegionEntry = {
  id: string;
  code?: string;
  name: string;
  at: { lat: number; lng: number };
  leads: RegionLead[];
  board: string[];
  activity: RegionActivity[];
  links: RegionLink[];
  note?: string;
};

/** Board groups as the board page labels them, mapped to the eight regions. */
const boardGroup: Record<string, string> = {
  'African Region': 'afr',
  'Americas – North': 'amn',
  'Americas – Latin America': 'acs',
  'South-East Asian Region': 'sear',
  'Southeast Asia Region': 'sear',
  'European Region': 'eur',
  'Eastern Mediterranean Region': 'emr',
};

const ids = ['afr', 'amn', 'acs', 'car', 'sear', 'eur', 'emr', 'wpr'];

const leadBios: Record<string, Omit<RegionLead, 'name' | 'title' | 'photo'>> = {
  'Mary Akua Ampomah': {
    bio: [
      'Mary Akua Ampomah (PhD) is a Clinical Psychologist and a Lecturer at the Fred N. Binka School of Public Health, University of Health and Allied Sciences, Ghana. She also manages patients living with sickle cell disease and other inherited blood disorders at the Volta Regional Hospital, Hohoe.',
      'Before joining UHAS she was a global sickle cell advocate for thirteen years, serving as CEO and President of the Global Alliance of Sickle Cell Disease Organization (GASCDO), Canada.',
    ],
    more: `${OLD}/mary-akua-ampomah`,
  },
  'Olajide Ayoola': {
    bio: [
      'Ayoola Alaba Olajide worked as a journalist with many newspapers in Nigeria before establishing the African Sickle Cell News & World Report in 2008. In 2019 the magazine was appointed international media partner of the Sickle Cell Disease Association of America.',
      'He is President of the Ikorodu Sickle Cell Club, Nigeria, and was formerly Publicity Secretary of the Sickle Cell Foundation, Nigeria.',
    ],
    more: `${OLD}/ayoola-alaba-olajide`,
  },
  'Dr. JS Arora': {
    bio: [
      'Dr. J.S. Arora completed his master’s in hemoglobinopathy at University College London. He is the founding president of the National Thalassemia Welfare Society (established 1991), now its Chief Executive Officer, and the founding General Secretary of the Federation of Indian Thalassemics.',
      'He has served on the Advisory Committee of the WHO Patients for Patient Safety Programme since 2014.',
    ],
    more: `${OLD}/dr-j-s-arora`,
  },
};

const activity: Record<string, RegionActivity[]> = {
  afr: [
    { date: '20 Feb 2023', place: 'Lagos, Nigeria', title: 'Pre-launch meeting at the National Sickle Cell Centre, Idi Araba' },
    { date: '23 Jan 2025', place: 'Lagos, Nigeria', title: 'Hybrid meeting that began the Global Sickle Cell Disease Registry' },
    { date: '6 Feb 2025', place: 'Maiduguri, Nigeria', title: 'Seminars on registries and clinical trials' },
    { date: 'Jun 2025', place: 'Freetown, Sierra Leone', title: 'Regional roundtable' },
  ],
  amn: [
    { date: '2024', place: 'Canada', title: 'Advocacy Day on the Hill' },
    { date: 'May 2024', place: 'Canada', title: 'CASGEVY submissions to Canada’s Drug Agency with four member organizations', href: '/programs/advocacy#casgevy' },
    { date: '19 Sep 2024', place: 'Canada', title: 'Bill S-288 introduced to recognize October 18 nationally', href: '/programs/advocacy#wibd-law' },
  ],
  sear: [{ date: '23–25 Oct 2026', place: 'Hyderabad, India', title: '4th GANSID Congress, the first held in person', href: '/congress' }],
};

const links: Record<string, RegionLink[]> = {
  afr: [{ label: 'African Region WhatsApp forum', href: 'https://chat.whatsapp.com/Cq9gpOHutA39B2R8LTmCmw', kind: 'whatsapp' }],
};

const notes: Record<string, string> = {
  amn: 'GANSID’s headquarters are in Dover, Delaware, and it is also registered in Toronto, Canada.',
};

export const regionDirectory: RegionEntry[] = baseRegions.map((r, i) => {
  const id = ids[i];
  return {
    id,
    code: r.code,
    name: r.name,
    at: r.at,
    leads: (r.leads ?? []).map((l) => ({ ...l, ...leadBios[l.name] })),
    board: board.filter((b) => b.group && boardGroup[b.group] === id).map((b) => b.name),
    activity: activity[id] ?? [],
    links: links[id] ?? [],
    note: notes[id],
  };
});

export const regionalForum = {
  what: 'A platform connecting health care providers serving the inherited blood disorders community at regional levels.',
  objective: 'To advance connectivity and mentorship opportunities among care providers at regional levels.',
  who: 'Health care providers serving the inherited blood disorders community.',
  expectations: [
    'A safe, non-political platform',
    'Not for promoting personal business or sharing marketing materials',
    'For connecting with clinicians in your region and seeking practice support or mentorship',
    'Unsure if something is acceptable? Ask the forum administrator first',
  ],
  join: '/forms/clinician-forum',
};

/** Where the network started: the 2023 regional networks page. */
export const firstFocus = ['Middle East', 'Africa', 'South America & the Caribbean'];
