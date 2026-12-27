import { SAMPLE_EVENTS, type DiscoverEvent } from './eventRegistry';
import type { EventCategory } from './events';
import type { EventFormat } from './organizerSample';

export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';
export type OrganizerReviewStatus = 'Pending' | 'Verified' | 'Rejected';

export interface AdminEventSubmission {
  id: string;
  title: string;
  category: EventCategory;
  organizer: string;
  organizerType: string;
  cityId: string;
  submittedDate: string;
  eventDateISO: string;
  displayDate: string;
  startTime: string;
  eventFormat: EventFormat;
  venue: string;
  description: string;
  eligibility: string;
  teamSize?: string;
  registrationDeadline: string;
  registrationUrl: string;
  status: ApprovalStatus;
  rejectionReason?: string;
}

export interface VerificationDocument {
  id: string;
  label: string;
  fileName: string;
  fileMeta: string;
  summaryNote: string;
}

export interface OrganizerApplication {
  id: string;
  organizationName: string;
  organizationType: string;
  cityId: string;
  institution: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  submittedDate: string;
  description: string;
  documents: VerificationDocument[];
  status: OrganizerReviewStatus;
  rejectionReason?: string;
}

export interface AdminPublishedEvent {
  id: string;
  title: string;
  category: EventCategory;
  organizer: string;
  cityId: string;
  displayDate: string;
  dateISO: string;
  venue: string;
  state: 'Published' | 'Unpublished';
}

/**
 * Sample event approval queue for frontend demonstration only.
 * Real submission queues, authorization, and approval transitions require a backend.
 */
export const SAMPLE_ADMIN_SUBMISSIONS: AdminEventSubmission[] = [
  {
    id: 'adm-sub-1',
    title: 'Open Source First PR Lab',
    category: 'Workshops',
    organizer: 'Nagpur Student Developers',
    organizerType: 'College Tech Club',
    cityId: 'nagpur',
    submittedDate: '25 Dec 2026',
    eventDateISO: '2027-02-08',
    displayDate: '8 Feb 2027',
    startTime: '2:00 PM',
    eventFormat: 'Offline',
    venue: 'RCOEM Seminar Room 204',
    description:
      'Guided afternoon session covering Git branching, writing clear issue reports, reading repository guidelines, and opening a first documentation or bug-fix pull request.',
    eligibility: 'Open to first- and second-year college students from any branch.',
    teamSize: 'Individual',
    registrationDeadline: '5 Feb 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/nagpur/open-source-lab',
    status: 'Pending',
  },
  {
    id: 'adm-sub-2',
    title: 'Inter-Campus Systems Reading Group',
    category: 'Tech Meetups',
    organizer: 'Deccan Systems Circle',
    organizerType: 'Student Community',
    cityId: 'pune',
    submittedDate: '24 Dec 2026',
    eventDateISO: '2027-02-19',
    displayDate: '19 Feb 2027',
    startTime: '5:00 PM',
    eventFormat: 'Hybrid',
    venue: 'FC Road Reading Room & Google Meet',
    description:
      'Small-group walkthrough of a classic distributed systems paper followed by informal Q&A with senior undergraduate maintainers.',
    eligibility: 'Open to students and recent graduates interested in backend engineering.',
    teamSize: 'Individual',
    registrationDeadline: '17 Feb 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/pune/systems-reading-group',
    status: 'Pending',
  },
  {
    id: 'adm-sub-3',
    title: 'Campus Robotics Build Sprint',
    category: 'Competitions',
    organizer: 'Indiranagar Makers Collective',
    organizerType: 'Independent Student Collective',
    cityId: 'bengaluru',
    submittedDate: '22 Dec 2026',
    eventDateISO: '2027-03-06',
    displayDate: '6 Mar 2027',
    startTime: '9:30 AM',
    eventFormat: 'Offline',
    venue: 'BMSCE Robotics Bay, Bull Temple Road',
    description:
      'One-day hardware prototyping sprint where student teams assemble autonomous line-following bots and present calibration notes to faculty mentors.',
    eligibility: 'Enrolled undergraduate engineering and diploma students with valid college ID.',
    teamSize: '2–4 members',
    registrationDeadline: '2 Mar 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/bengaluru/robotics-sprint',
    status: 'Pending',
  },
  {
    id: 'adm-sub-4',
    title: 'Clean UI & Frontend Fundamentals Workshop',
    category: 'Workshops',
    organizer: 'Orange City Design Guild',
    organizerType: 'Verified Community',
    cityId: 'nagpur',
    submittedDate: '18 Dec 2026',
    eventDateISO: '2027-01-23',
    displayDate: '23 Jan 2027',
    startTime: '10:30 AM',
    eventFormat: 'Offline',
    venue: 'Dharampeth Study Commons',
    description:
      'Beginner-friendly workshop on layout spacing, responsive grids, and accessible component design with live portfolio critiques.',
    eligibility: 'Open to college students at beginner and intermediate levels.',
    teamSize: 'Individual',
    registrationDeadline: '20 Jan 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/nagpur/nag-ui-workshop',
    status: 'Approved',
  },
  {
    id: 'adm-sub-5',
    title: 'Weekend API Design Challenge',
    category: 'Competitions',
    organizer: 'Nagpur Student Developers',
    organizerType: 'College Tech Club',
    cityId: 'nagpur',
    submittedDate: '14 Dec 2026',
    eventDateISO: '2027-02-26',
    displayDate: '26 Feb 2027',
    startTime: '10:00 AM',
    eventFormat: 'Offline',
    venue: 'Sitabuldi Co-working Floor',
    description:
      'Compact design challenge asking student teams to document, mock, and present a REST API specification for a campus library.',
    eligibility: 'Open to college students in teams of 2.',
    teamSize: '2 members',
    registrationDeadline: '22 Feb 2027, 11:59 PM IST',
    registrationUrl: 'https://events.whatshappening.example/nagpur/api-design-challenge',
    status: 'Rejected',
    rejectionReason:
      'Venue room number is incomplete and the external registration link did not return a live form.',
  },
];

/**
 * Sample organizer verification requests for frontend demonstration only.
 */
export const SAMPLE_ORGANIZER_APPLICATIONS: OrganizerApplication[] = [
  {
    id: 'org-app-1',
    organizationName: 'Deccan Systems Circle',
    organizationType: 'Student Community',
    cityId: 'pune',
    institution: 'COEP & Fergusson Inter-Campus Group',
    contactPerson: 'Rohan Kulkarni',
    contactEmail: 'leads@deccansystems.example',
    contactPhone: '+91 20 0000 0412',
    website: 'deccansystems.example',
    submittedDate: '23 Dec 2026',
    description:
      'Student-run reading group hosting biweekly paper discussions and backend engineering meetups across Pune campuses.',
    documents: [
      {
        id: 'doc-1a',
        label: 'Faculty endorsement letter',
        fileName: 'coep_faculty_letter_2026.pdf',
        fileMeta: 'PDF · 420 KB',
        summaryNote: 'Sample placeholder: signed faculty advisor confirmation referencing biweekly student meetups.',
      },
      {
        id: 'doc-1b',
        label: 'Organizer college ID proof',
        fileName: 'rohan_kulkarni_id.jpg',
        fileMeta: 'JPG · 280 KB',
        summaryNote: 'Sample placeholder: valid student ID card for primary point of contact.',
      },
    ],
    status: 'Pending',
  },
  {
    id: 'org-app-2',
    organizationName: 'Indiranagar Makers Collective',
    organizationType: 'Independent Student Collective',
    cityId: 'bengaluru',
    institution: 'BMSCE & PESU Student Chapter',
    contactPerson: 'Meera Nair',
    contactEmail: 'team@indiranagarmakers.example',
    contactPhone: '+91 80 0000 0894',
    website: 'indiranagarmakers.example',
    submittedDate: '21 Dec 2026',
    description:
      'Hardware and robotics collective organizing open build sprints, PCB workshops, and demo days for undergraduate students.',
    documents: [
      {
        id: 'doc-2a',
        label: 'Club registration certificate',
        fileName: 'bmsce_robotics_chapter.pdf',
        fileMeta: 'PDF · 610 KB',
        summaryNote: 'Sample placeholder: annual student council recognition letter for 2026–27.',
      },
      {
        id: 'doc-2b',
        label: 'Past event photo & attendance log',
        fileName: 'makers_demo_day_oct2026.pdf',
        fileMeta: 'PDF · 1.2 MB',
        summaryNote: 'Sample placeholder: record of 75+ student attendees from October build sprint.',
      },
    ],
    status: 'Pending',
  },
  {
    id: 'org-app-3',
    organizationName: 'Nagpur Student Developers',
    organizationType: 'College Tech Club',
    cityId: 'nagpur',
    institution: 'VNIT Nagpur',
    contactPerson: 'Siddharth Deshpande',
    contactEmail: 'organizers@nagpurstudentdev.example',
    contactPhone: '+91 712 000 0148',
    website: 'nagpurstudentdev.example',
    submittedDate: '04 Nov 2026',
    description:
      'Campus developer collective running civic hackathons, open-source labs, and peer coding workshops in Nagpur.',
    documents: [
      {
        id: 'doc-3a',
        label: 'Official club charter',
        fileName: 'vnit_nsd_charter.pdf',
        fileMeta: 'PDF · 510 KB',
        summaryNote: 'Sample placeholder: recognized student body charter.',
      },
    ],
    status: 'Verified',
  },
  {
    id: 'org-app-4',
    organizationName: 'Orange City Design Guild',
    organizationType: 'Community Chapter',
    cityId: 'nagpur',
    institution: 'Dharampeth & RCOEM Design Students',
    contactPerson: 'Ananya Joshi',
    contactEmail: 'hello@orangecitydesign.example',
    contactPhone: '+91 712 000 0273',
    website: 'orangecitydesign.example',
    submittedDate: '12 Nov 2026',
    description:
      'Design and frontend community hosting interface critique circles and portfolio reviews.',
    documents: [
      {
        id: 'doc-4a',
        label: 'Organizer verification form',
        fileName: 'ocdg_verification.pdf',
        fileMeta: 'PDF · 330 KB',
        summaryNote: 'Sample placeholder: completed community verification form.',
      },
    ],
    status: 'Verified',
  },
  {
    id: 'org-app-5',
    organizationName: 'Hyderabad Data Guild',
    organizationType: 'College Tech Club',
    cityId: 'hyderabad',
    institution: 'IIIT Hyderabad',
    contactPerson: 'Karthik Rao',
    contactEmail: 'contact@hyddata.example',
    contactPhone: '+91 40 0000 0519',
    website: 'hyddata.example',
    submittedDate: '29 Nov 2026',
    description:
      'Student data science and applied ML club hosting weekend competitions and seminar talks.',
    documents: [
      {
        id: 'doc-5a',
        label: 'Institute affiliation letter',
        fileName: 'iiith_data_guild.pdf',
        fileMeta: 'PDF · 455 KB',
        summaryNote: 'Sample placeholder: verified club office-bearer list.',
      },
    ],
    status: 'Verified',
  },
  {
    id: 'org-app-6',
    organizationName: 'FastTrack Coding Promo Group',
    organizationType: 'Commercial Training Page',
    cityId: 'mumbai',
    institution: 'Not affiliated with a college',
    contactPerson: 'Vikram Mehta',
    contactEmail: 'promo@fasttrackdemo.example',
    contactPhone: '+91 22 0000 0921',
    website: 'fasttrackdemo.example',
    submittedDate: '16 Dec 2026',
    description:
      'Promotional account requesting access to list paid bootcamp sales webinars.',
    documents: [],
    status: 'Rejected',
    rejectionReason:
      'Platform listings are restricted to verified student clubs, educational institutions, and non-commercial communities.',
  },
];

export function buildInitialPublishedEvents(
  source: DiscoverEvent[] = SAMPLE_EVENTS
): AdminPublishedEvent[] {
  return source
    .slice(0, 10)
    .sort((a, b) => a.dateISO.localeCompare(b.dateISO))
    .map((ev) => ({
      id: ev.id,
      title: ev.title,
      category: ev.category,
      organizer: ev.organizer,
      cityId: ev.cityId,
      displayDate: ev.displayDate,
      dateISO: ev.dateISO,
      venue: ev.venue,
      state: 'Published',
    }));
}
