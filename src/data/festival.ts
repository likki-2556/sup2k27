// Single source for the official poster facts (WhatsApp poster, 2026-11-27).
import type { SchoolId } from './schoolsData';
import { OFFICIAL_CENTRAL_EVENTS } from './officialEvents.ts';

export const FEST = {
  name: 'SUPRAGNA 2K27',
  tagline: 'A Central Level Event',
  dates: '19th & 20th February 2027',
  datesShort: '19 & 20 Feb 2027',
  // ponytail: fixed 9:00 IST start; change here if the schedule moves.
  startsAt: new Date('2027-02-19T09:00:00+05:30'),
  institution: 'Siddhartha Academy of Higher Education',
  institutionNote: 'Deemed to be University, Vijayawada',
};

export const FEES = [
  { id: '1-day' as const, label: 'One Day', price: 300 },
  { id: '2-days' as const, label: 'Two Days', price: 500 },
];

export const SOCIALS = [
  { id: 'instagram', label: 'Instagram', handle: '@supragna_2k27', href: 'https://www.instagram.com/supragna_2k27/' },
  { id: 'facebook', label: 'Facebook', handle: 'Supragna 2K27', href: 'https://www.facebook.com/profile.php?id=61595533827037' },
  { id: 'x', label: 'X', handle: '@supragna_2k27', href: 'https://x.com/supragna_2k27' },
];

export const SCHOOLS: { id: SchoolId; name: string; kanji: string; route: string }[] = [
  { id: 'engineering', name: 'Engineering', kanji: '工', route: '/school-of-engineering' },
  { id: 'science', name: 'Science', kanji: '理', route: '/school-of-science' },
  { id: 'management', name: 'Management', kanji: '経', route: '/school-of-management' },
  { id: 'arts-commerce', name: 'Arts & Commerce', kanji: '芸', route: '/school-of-arts-and-commerce' },
  { id: 'law', name: 'Law', kanji: '法', route: '/school-of-law' },
];

export const COMMITTEE = {
  chiefPatron: { name: 'Sri K. V. Chowdary, IRS', role: 'Chancellor' },
  patrons: [
    { name: 'Sri M. Rajayya', role: 'President, SAGTE' },
    { name: 'Sri P. Lakshmana Rao', role: 'Secretary, SAGTE' },
    { name: 'Prof. P. Venkateswara Rao', role: 'Vice Chancellor' },
    { name: 'Prof. A. V. Ratna Prasad', role: 'Pro-Vice Chancellor' },
  ],
  coPatrons: [
    { name: 'Prof. M. Ravichand', role: 'Registrar, Professor & Head' },
    { name: 'Prof. P. Panduranga Rao', role: 'Director – Infrastructure & Consultancy' },
  ],
  convener: { name: 'Prof. M. Suneetha', role: 'Dean, Research and Technology Development · Professor & Head, Dept. of AI' },
  coConvener: { name: 'Dr. Y. Sandeep', role: 'Sr. Assistant Professor, Dept. of AI' },
  coordinators: [
    { name: 'Dr. S. Suhasini', role: 'Associate Professor, Dept. of AI' },
    { name: 'Dr. G. Kalyani', role: 'Associate Professor, Dept. of AI' },
    { name: 'Dr. S. Jaya Prakash', role: 'Sr. Assistant Professor, Dept. of AI' },
  ],
};

const centralKanji: Record<string, string> = {
  'robo-war': '戦', gatequest: '門', pitchcraft: '商',
};

export const CENTRAL_EVENTS = Object.values(OFFICIAL_CENTRAL_EVENTS).map(event => ({
  ...event, kanji: centralKanji[event.id] || '祭',
}));
