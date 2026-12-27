import type { EventCategory } from './events';
import type { DiscoverEvent } from './eventRegistry';

export type SubmissionStatus = 'Draft' | 'Pending Review' | 'Published' | 'Rejected';

export type VerificationStatus = 'pending_backend' | 'unverified_preview';

export interface OrganizerProfile {
  organizationName: string;
  organizationType: string;
  primaryCity: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  verificationStatus: VerificationStatus;
  verificationLabel: string;
}

export type EventFormat = 'Offline' | 'Online' | 'Hybrid';

export interface OrganizerEventRecord {
  id: string;
  /** Linked public event ID when published in the discovery catalog. */
  publicEventId?: string;
  title: string;
  category: EventCategory;
  cityId: string;
  dateISO: string;
  endDateISO?: string;
  startTime?: string;
  eventFormat?: EventFormat;
  displayDate: string;
  timeRange: string;
  venue: string;
  description: string;
  eligibility: string;
  participation: string;
  teamSize?: string;
  registrationDeadline: string;
  registrationDeadlineISO?: string;
  registrationUrl: string;
  coverImageUrl?: string;
  isFree: boolean;
  admission: string;
  status: SubmissionStatus;
  reviewNote?: string;
  updatedAtLabel: string;
  isSample: true;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDisplayDate(dateISO: string): string {
  const date = new Date(`${dateISO}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return dateISO;
  }
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/**
 * Sample organizer profile for frontend demonstration only.
 * Authentication and verification are NOT implemented here and must be enforced server-side.
 */
export const SAMPLE_ORGANIZER_PROFILE: OrganizerProfile = {
  organizationName: 'Nagpur Student Developers',
  organizationType: 'College Tech Club',
  primaryCity: 'Nagpur',
  contactEmail: 'organizers@nagpurstudentdev.example',
  contactPhone: '+91 712 000 0148',
  website: 'nagpurstudentdev.example',
  verificationStatus: 'pending_backend',
  verificationLabel: 'Unverified preview — backend check required',
};

/**
 * Sample organizer submissions covering all four workflow states.
 * Kept strictly separate from real published database records.
 */
export const SAMPLE_ORGANIZER_EVENTS: OrganizerEventRecord[] = [
  {
    id: 'org-ev-civic-hack',
    publicEventId: 'nag-orange-hack',
    title: 'Central India Civic Hackathon',
    category: 'Hackathons',
    cityId: 'nagpur',
    dateISO: '2027-01-16',
    displayDate: '16 Jan 2027',
    timeRange: '9:30 AM – 6:30 PM',
    venue: 'VNIT Innovation Hall',
    description:
      'Open to undergraduate and diploma students from Nagpur and Vidarbha. Work in teams of three to four alongside local mentors from software and urban planning backgrounds to ship a working prototype by evening.',
    eligibility: 'Open to undergraduate, postgraduate, and diploma students from any discipline.',
    participation: 'Teams of 2–4 members. Carry a laptop, charger, and valid student ID card.',
    registrationDeadline: '13 Jan 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/nagpur/nag-orange-hack',
    isFree: true,
    admission: 'Free with student ID',
    status: 'Published',
    updatedAtLabel: '2 days ago',
    isSample: true,
  },
  {
    id: 'org-ev-ui-workshop',
    publicEventId: 'nag-ui-workshop',
    title: 'Clean UI & Frontend Fundamentals Workshop',
    category: 'Workshops',
    cityId: 'nagpur',
    dateISO: '2027-01-23',
    displayDate: '23 Jan 2027',
    timeRange: '10:30 AM – 2:00 PM',
    venue: 'Dharampeth Study Commons',
    description:
      'A beginner-friendly workshop designed for computer science and design students who want to move beyond cluttered templates. Bring your laptop and leave with a clean portfolio-ready starter page.',
    eligibility: 'Open to college students at beginner and intermediate skill levels.',
    participation: 'Individual participation. Bring a laptop and notebook for hands-on exercises.',
    registrationDeadline: '20 Jan 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/nagpur/nag-ui-workshop',
    isFree: false,
    admission: 'Paid · ₹150',
    status: 'Published',
    updatedAtLabel: '5 days ago',
    isSample: true,
  },
  {
    id: 'org-ev-git-lab',
    title: 'Open Source First PR Lab',
    category: 'Workshops',
    cityId: 'nagpur',
    dateISO: '2027-02-08',
    displayDate: '8 Feb 2027',
    timeRange: '2:00 PM – 5:30 PM',
    venue: 'RCOEM Seminar Room 204',
    description:
      'Guided afternoon session covering Git branching, writing clear issue reports, reading repository guidelines, and opening your first documentation or bug-fix pull request.',
    eligibility: 'Open to first- and second-year students from any branch.',
    participation: 'Individual attendance. Bring a laptop with Git installed.',
    registrationDeadline: '5 Feb 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/nagpur/open-source-lab',
    isFree: true,
    admission: 'Free with student ID',
    status: 'Pending Review',
    updatedAtLabel: 'Yesterday',
    isSample: true,
  },
  {
    id: 'org-ev-pune-exchange',
    title: 'Inter-Campus Systems Reading Group',
    category: 'Tech Meetups',
    cityId: 'pune',
    dateISO: '2027-02-19',
    displayDate: '19 Feb 2027',
    timeRange: '5:00 PM – 7:00 PM',
    venue: 'FC Road Reading Room',
    description:
      'Small-group walkthrough of a classic distributed systems paper followed by informal Q&A with senior undergraduate maintainers.',
    eligibility: 'Open to students and recent graduates interested in backend engineering.',
    participation: 'Individual RSVP. Pre-reading notes are shared 48 hours before the session.',
    registrationDeadline: '17 Feb 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/pune/systems-reading-group',
    isFree: true,
    admission: 'Free entry',
    status: 'Pending Review',
    updatedAtLabel: '3 days ago',
    isSample: true,
  },
  {
    id: 'org-ev-portfolio-draft',
    title: 'Resume & GitHub Clinic',
    category: 'Career Events',
    cityId: 'nagpur',
    dateISO: '2027-03-04',
    displayDate: '4 Mar 2027',
    timeRange: '11:00 AM – 1:30 PM',
    venue: 'TBD — Campus Auditorium',
    description:
      'One-on-one feedback sessions with alumni engineers reviewing student project READMEs, resumes, and internship applications.',
    eligibility: 'Open to final- and pre-final-year students.',
    participation: 'Individual 15-minute review slots.',
    registrationDeadline: '1 Mar 2027, 11:59 PM IST',
    registrationUrl: '',
    isFree: true,
    admission: 'Free with student ID',
    status: 'Draft',
    updatedAtLabel: 'Today',
    isSample: true,
  },
  {
    id: 'org-ev-api-challenge',
    title: 'Weekend API Design Challenge',
    category: 'Competitions',
    cityId: 'nagpur',
    dateISO: '2027-02-26',
    displayDate: '26 Feb 2027',
    timeRange: '10:00 AM – 4:00 PM',
    venue: 'Sitabuldi Co-working Floor',
    description:
      'Compact design challenge asking student teams to document, mock, and present a clean REST API specification for a campus library.',
    eligibility: 'Open to college students in teams of 2.',
    participation: 'Bring a laptop and valid student ID card.',
    registrationDeadline: '22 Feb 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/nagpur/api-design-challenge',
    isFree: true,
    admission: 'Free entry',
    status: 'Rejected',
    reviewNote: 'Confirm venue room number and add a working external registration link before resubmitting.',
    updatedAtLabel: '6 days ago',
    isSample: true,
  },
];

export function formatTime12h(time24: string): string {
  const match = time24.match(/^(\d{2}):(\d{2})$/);
  if (!match) return time24;
  const h = Number(match[1]);
  const m = match[2];
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m} ${suffix}`;
}

export function organizerRecordToPreviewEvent(
  record: OrganizerEventRecord,
  profile: OrganizerProfile
): DiscoverEvent {
  const participationParts = [
    record.eventFormat ? `${record.eventFormat} event` : null,
    record.teamSize ? `Team size: ${record.teamSize}` : null,
    record.participation || null,
  ].filter(Boolean);

  return {
    id: record.publicEventId ?? record.id,
    title: record.title || 'Untitled event',
    category: record.category,
    cityId: record.cityId,
    dateISO: record.dateISO,
    displayDate: record.endDateISO && record.endDateISO !== record.dateISO
      ? `${formatDisplayDate(record.dateISO)} – ${formatDisplayDate(record.endDateISO)}`
      : record.displayDate || formatDisplayDate(record.dateISO),
    timeRange: record.timeRange || (record.startTime ? formatTime12h(record.startTime) : 'Time to be announced'),
    venue: record.venue || (record.eventFormat === 'Online' ? 'Online event' : 'Venue to be announced'),
    organizer: profile.organizationName,
    organizerType: `${profile.organizationType} · Preview`,
    isFree: record.isFree,
    admission: record.admission || (record.isFree ? 'Free entry' : 'Paid'),
    summary: record.description.slice(0, 140),
    description: record.description || 'No description added yet.',
    highlights: [
      `Submission status: ${record.status}`,
      record.eventFormat ? `Format: ${record.eventFormat}` : 'Preview inside Organizer Dashboard',
    ],
    image: record.coverImageUrl || '/src/assets/images/india_workshop_bright_1798346445831.jpg',
    imageAlt: `${record.title} preview thumbnail`,
    dataSource: 'sample',
    registrationUrl: record.registrationUrl || 'https://events.whatshappening.example/preview',
    eligibility: record.eligibility || 'To be confirmed by organizer.',
    participation: participationParts.length > 0 ? participationParts.join(' · ') : 'To be confirmed by organizer.',
    registrationDeadline: record.registrationDeadline || 'To be confirmed by organizer.',
  };
}
