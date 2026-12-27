import { EVENTS, type EventItem } from './events';

export type EventDataSource = 'sample' | 'published';

export interface DiscoverEvent extends EventItem {
  dataSource: EventDataSource;
  registrationUrl: string;
  eligibility: string;
  participation: string;
  registrationDeadline: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDeadline(dateISO: string): string {
  const date = new Date(`${dateISO}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return 'Two days before event';
  }
  date.setUTCDate(date.getUTCDate() - 3);
  const day = date.getUTCDate();
  const month = MONTHS[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  return `${day} ${month} ${year}, 11:59 PM IST`;
}

function getParticipationDetails(ev: EventItem): { eligibility: string; participation: string } {
  switch (ev.category) {
    case 'Hackathons':
      return {
        eligibility: 'Open to undergraduate, postgraduate, and diploma students from any discipline.',
        participation: 'Teams of 2–4 members. Carry a laptop, charger, and valid student ID card.',
      };
    case 'Workshops':
      return {
        eligibility: 'Open to college students at beginner and intermediate skill levels.',
        participation: 'Individual participation. Bring a laptop and notebook for hands-on exercises.',
      };
    case 'Competitions':
      return {
        eligibility: 'Open to enrolled college and university students with valid institution ID.',
        participation: 'Teams of 1–3 members. Review the organizer brief before check-in.',
      };
    case 'Career Events':
      return {
        eligibility: 'Open to current students and recent graduates exploring internships or early roles.',
        participation: 'Individual attendance. Carry a digital or printed resume and project links.',
      };
    case 'Conferences':
      return {
        eligibility: 'Open to students, researchers, and campus club representatives.',
        participation: 'Individual registration. Advance confirmation is recommended for seating.',
      };
    default:
      return {
        eligibility: 'Open to students from colleges and independent communities across the city.',
        participation: 'Individual attendance. Show up early for informal introductions.',
      };
  }
}

/**
 * Real published events from verified organizers will populate this array
 * once backend publishing is connected. Kept strictly separate from demo data.
 */
export const PUBLISHED_EVENTS: DiscoverEvent[] = [];

/**
 * Demonstration-only sample events kept separate from real published listings.
 * External registration links point to safe example URLs for previewing the flow.
 */
export const SAMPLE_EVENTS: DiscoverEvent[] = EVENTS.map((ev) => {
  const details = getParticipationDetails(ev);
  return {
    ...ev,
    dataSource: 'sample',
    registrationUrl: `https://events.whatshappening.example/${ev.cityId}/${ev.id}`,
    eligibility: details.eligibility,
    participation: details.participation,
    registrationDeadline: formatDeadline(ev.dateISO),
  };
});

export function getDiscoverEvents(): DiscoverEvent[] {
  return [...PUBLISHED_EVENTS, ...SAMPLE_EVENTS];
}

export const HAS_ONLY_SAMPLE_EVENTS = PUBLISHED_EVENTS.length === 0;
