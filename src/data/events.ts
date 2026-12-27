export type EventCategory =
  | 'Hackathons'
  | 'Workshops'
  | 'Competitions'
  | 'Tech Meetups'
  | 'Career Events'
  | 'Conferences'
  | 'Student Communities';

export interface CityInfo {
  id: string;
  name: string;
  state: string;
  campusNote: string;
}

export interface CategoryInfo {
  name: EventCategory;
  description: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  cityId: string;
  dateISO: string;
  displayDate: string;
  timeRange: string;
  venue: string;
  organizer: string;
  organizerType: string;
  isFree: boolean;
  admission: string;
  isFeatured?: boolean;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface AvailabilityInfo {
  label: string;
  urgent: boolean;
}

export function getAvailability(event: EventItem): AvailabilityInfo {
  if (event.isFeatured) {
    return { label: 'Limited seats', urgent: true };
  }
  if (event.admission.toLowerCase().includes('free entry')) {
    return { label: 'Open entry', urgent: false };
  }
  if (!event.isFree) {
    return { label: 'Limited seats', urgent: true };
  }
  return { label: 'Registration open', urgent: false };
}

export const HERO_IMAGE = '/src/assets/images/india_hackathon_fullscreen_1798348762385.jpg';

export const PORTRAIT_IMAGES = {
  workshop: '/src/assets/images/magazine_portrait_workshop_1798347309964.jpg',
  veranda: '/src/assets/images/magazine_portrait_veranda_1798347310728.jpg',
};

const IMG = {
  seminar: '/src/assets/images/india_hero_event_1798346445722.jpg',
  workshop: '/src/assets/images/india_workshop_bright_1798346445831.jpg',
  hackathon: '/src/assets/images/india_hackathon_bright_1798346446183.jpg',
  community: '/src/assets/images/india_community_bright_1798346447410.jpg',
  studio: '/src/assets/images/event_workshop_1798345972774.jpg',
  competition: '/src/assets/images/event_competition_1798345973466.jpg',
  portraitWorkshop: PORTRAIT_IMAGES.workshop,
  portraitVeranda: PORTRAIT_IMAGES.veranda,
};

export const CITIES: CityInfo[] = [
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra', campusNote: 'VNIT, RCOEM & Dharampeth student circles' },
  { id: 'amravati', name: 'Amravati', state: 'Maharashtra', campusNote: 'GCOEA, SGBAU & regional engineering clubs' },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', campusNote: 'COEP, Fergusson, Symbiosis & Kothrud hubs' },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', campusNote: 'Powai, Matunga, Bandra & South Mumbai' },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra', campusNote: 'KK Wagh, MET & College Road communities' },
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', campusNote: 'Koramangala, Indiranagar & campus tech clubs' },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', campusNote: 'Gachibowli, Madhapur & university societies' },
  { id: 'delhi', name: 'Delhi', state: 'Delhi NCR', campusNote: 'North Campus, Hauz Khas & Okhla institutes' },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', campusNote: 'Malviya Nagar, MNIT & design collectives' },
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', campusNote: 'Navrangpura, CEPT & startup clubs' },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh', campusNote: 'Vijay Nagar, SGSITS & Simrol campuses' },
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh', campusNote: 'MANIT, Arera Colony & maker groups' },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', campusNote: 'Adyar, Guindy & student developer forums' },
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', campusNote: 'Jadavpur, Salt Lake & College Street' },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', campusNote: 'Kalamassery, Infopark & design studios' },
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', campusNote: 'Gomti Nagar, Hazratganj & campus clubs' },
  { id: 'chandigarh', name: 'Chandigarh', state: 'Chandigarh', campusNote: 'Sector 14, PEC & Tricity builders' },
];

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Hackathons',
    description: 'Team coding sprints and civic problem-solving weekends.',
  },
  {
    name: 'Workshops',
    description: 'Hands-on sessions in design, hardware, web, and AI tools.',
  },
  {
    name: 'Competitions',
    description: 'Robotics challenges, case studies, and pitch showcases.',
  },
  {
    name: 'Tech Meetups',
    description: 'Friendly evening talks and open-source student circles.',
  },
  {
    name: 'Career Events',
    description: 'Portfolio reviews, internship guidance, and studio visits.',
  },
  {
    name: 'Conferences',
    description: 'Day-long symposiums with educators, researchers, and alumni.',
  },
  {
    name: 'Student Communities',
    description: 'Cross-campus mixers, book clubs, and creative meetups.',
  },
];

export const EVENTS: EventItem[] = [
  // NAGPUR (3)
  {
    id: 'nag-orange-hack',
    title: 'Central India Civic Hackathon',
    category: 'Hackathons',
    cityId: 'nagpur',
    dateISO: '2027-01-16',
    displayDate: '16 Jan 2027',
    timeRange: '9:30 AM – 6:30 PM',
    venue: 'VNIT Innovation Hall',
    organizer: 'Nagpur Student Developers',
    organizerType: 'Verified student club',
    isFree: true,
    admission: 'Free with student ID',
    isFeatured: true,
    summary: 'A full-day collaborative sprint building practical web and mobile tools for local transit and water conservation.',
    description:
      'Open to undergraduate and diploma students from Nagpur and Vidarbha. Work in teams of three to four alongside local mentors from software and urban planning backgrounds to ship a working prototype by evening.',
    highlights: [
      'Open civic problem statements focused on Nagpur city needs',
      'Mentor desk for React, Python, and UX feedback',
      'Certificates and live showcase for all participating teams',
    ],
    image: IMG.hackathon,
    imageAlt: 'Indian college students collaborating over laptops in a bright sunlit innovation hall',
  },
  {
    id: 'nag-ui-workshop',
    title: 'Clean UI & Frontend Fundamentals Workshop',
    category: 'Workshops',
    cityId: 'nagpur',
    dateISO: '2027-01-23',
    displayDate: '23 Jan 2027',
    timeRange: '10:30 AM – 2:00 PM',
    venue: 'Dharampeth Study Commons',
    organizer: 'Orange City Design Guild',
    organizerType: 'Verified community',
    isFree: false,
    admission: 'Paid · ₹150',
    summary: 'Learn layout spacing, responsive grids, and accessible component design by building a live page together.',
    description:
      'A beginner-friendly workshop designed for computer science and design students who want to move beyond cluttered templates. Bring your laptop and leave with a clean portfolio-ready starter page.',
    highlights: [
      'Step-by-step spacing and typography exercises',
      'Live critique of student portfolio homepages',
      'Shared reference notes and starter repository',
    ],
    image: IMG.workshop,
    imageAlt: 'Students discussing sketches and laptops around a light wooden table',
  },
  {
    id: 'nag-campus-circle',
    title: 'Weekend Campus Builders Meetup',
    category: 'Student Communities',
    cityId: 'nagpur',
    dateISO: '2027-02-02',
    displayDate: '2 Feb 2027',
    timeRange: '4:30 PM – 6:30 PM',
    venue: 'Civil Lines Courtyard Cafe',
    organizer: 'Vidarbha Inter-Campus Circle',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free entry',
    summary: 'An easygoing afternoon hangout connecting club coordinators, indie makers, and curious first-year students.',
    description:
      'Meet peers from RCOEM, VNIT, Yeshwantrao Chavan College, and nearby campuses to share project ideas, swap notes on internships, and find teammates for upcoming competitions.',
    highlights: [
      'Short introductions and open project show-and-tell',
      'Community board for finding hackathon teammates',
      'Tea and snacks available at the courtyard',
    ],
    image: IMG.community,
    imageAlt: 'Indian university students smiling and talking outdoors in a sunlit courtyard',
  },

  // AMRAVATI (2)
  {
    id: 'amr-makers-lab',
    title: 'Embedded Systems & IoT Starter Workshop',
    category: 'Workshops',
    cityId: 'amravati',
    dateISO: '2027-01-20',
    displayDate: '20 Jan 2027',
    timeRange: '10:00 AM – 1:30 PM',
    venue: 'GCOEA Electronics Block',
    organizer: 'Amravati Robotics & Tech Club',
    organizerType: 'Verified college club',
    isFree: true,
    admission: 'Free with college ID',
    summary: 'Build a simple temperature and humidity logger using Arduino and breadboards in one guided morning.',
    description:
      'Ideal for second-year engineering students exploring hardware projects for the first time. Sensor kits are shared across pairs so you only need to bring a notebook and laptop.',
    highlights: [
      'Hands-on breadboard wiring and sensor calibration',
      'Simple dashboard walkthrough to plot readings',
      'Q&A on final-year mini-project ideas',
    ],
    image: IMG.studio,
    imageAlt: 'Students collaborating over cardboard mockups and electronics in a bright studio',
  },
  {
    id: 'amr-career-talk',
    title: 'First Internship & Resume Review Session',
    category: 'Career Events',
    cityId: 'amravati',
    dateISO: '2027-02-06',
    displayDate: '6 Feb 2027',
    timeRange: '3:00 PM – 5:30 PM',
    venue: 'SGBAU Seminar Hall',
    organizer: 'Vidarbha Alumni Mentors',
    organizerType: 'Verified organizer',
    isFree: true,
    admission: 'Free registration',
    summary: 'Honest resume reviews and career conversations with recent graduates working in Pune and Bengaluru.',
    description:
      'Bring a printed copy of your resume or project list for practical feedback on highlighting academic work, open-source contributions, and interview readiness.',
    highlights: [
      'Small-group resume clinics with working engineers',
      'Guidance on cold emails and off-campus applications',
      'Open AMA on choosing between startups and larger teams',
    ],
    image: IMG.seminar,
    imageAlt: 'Students listening warmly inside a sunlit wooden auditorium',
  },

  // PUNE (3)
  {
    id: 'pun-robotics-cup',
    title: 'Deccan Student Robotics & Hardware Challenge',
    category: 'Competitions',
    cityId: 'pune',
    dateISO: '2027-01-19',
    displayDate: '19 Jan 2027',
    timeRange: '10:00 AM – 5:30 PM',
    venue: 'COEP Boat Club Grounds',
    organizer: 'Pune Collegiate Robotics Guild',
    organizerType: 'Verified college club',
    isFree: false,
    admission: 'Paid · ₹250 per team',
    isFeatured: true,
    summary: 'Collegiate teams demonstrate line-following bots and compact mechanical prototypes before student and faculty judges.',
    description:
      'One of Pune’s most welcoming engineering showcases, bringing together twenty-four student teams across Maharashtra. Spectators can walk beside the display tables and ask builders about their design choices.',
    highlights: [
      'Live timed obstacle course rounds throughout the afternoon',
      'Open hardware showcase for first-time builders',
      'Best documentation and clean wiring recognition',
    ],
    image: IMG.competition,
    imageAlt: 'Engineering students demonstrating a brushed aluminum robotic prototype to reviewers',
  },
  {
    id: 'pun-opensource-day',
    title: 'Pune Student Open-Source Meetup',
    category: 'Tech Meetups',
    cityId: 'pune',
    dateISO: '2027-01-29',
    displayDate: '29 Jan 2027',
    timeRange: '5:00 PM – 7:30 PM',
    venue: 'FC Road Community Loft',
    organizer: 'Deccan Open Web Collective',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free entry',
    summary: 'Lightning talks on contributing your first pull request, reading documentation, and maintaining campus tools.',
    description:
      'Short, practical talks by students who maintain active repositories and participate in mentorship programs. Stick around afterward for casual conversation and project feedback.',
    highlights: [
      'Four 15-minute student demo talks',
      'Guided first-issue pairing table',
      'Open seating for 90 students',
    ],
    image: IMG.community,
    imageAlt: 'Students talking in relaxed groups on a bright campus terrace',
  },
  {
    id: 'pun-product-symposium',
    title: 'Designing Useful Software: Student Conference',
    category: 'Conferences',
    cityId: 'pune',
    dateISO: '2027-02-11',
    displayDate: '11 Feb 2027',
    timeRange: '9:30 AM – 4:30 PM',
    venue: 'Viman Nagar Auditorium',
    organizer: 'Pune Design & Engineering Forum',
    organizerType: 'Verified organizer',
    isFree: false,
    admission: 'Paid · ₹200',
    summary: 'Educators, alumni, and product designers discuss clear interfaces, research methods, and building thoughtfully.',
    description:
      'A calm, single-track Saturday conference designed to help engineering and design students understand how real teams plan, test, and refine digital products.',
    highlights: [
      'Five talks covering accessibility, typography, and systems thinking',
      'Afternoon panel with alumni working across Indian product teams',
      'Lunch break structured for cross-campus introductions',
    ],
    image: IMG.seminar,
    imageAlt: 'Indian university students attending a bright daytime seminar',
  },

  // MUMBAI (3)
  {
    id: 'mum-coastal-hack',
    title: 'Mumbai Campus Web & Mobile Hackathon',
    category: 'Hackathons',
    cityId: 'mumbai',
    dateISO: '2027-01-24',
    displayDate: '24 Jan 2027',
    timeRange: '9:00 AM – 7:00 PM',
    venue: 'Matunga Engineering Commons',
    organizer: 'Bombay Student Makers',
    organizerType: 'Verified student club',
    isFree: true,
    admission: 'Free with student ID',
    isFeatured: true,
    summary: 'A daylight sprint where students collaborate across design and code to solve everyday commuter challenges.',
    description:
      'Spend a focused Sunday inside a sunlit collaborative studio alongside students from Matunga, Powai, Bandra, and Navi Mumbai. Teams pitch live working demos with zero slide-deck fluff.',
    highlights: [
      'Beginner track with dedicated mentors for first-time hackers',
      'Midday review checkpoints to keep scope realistic',
      'Snacks, tea, and workspace tables provided',
    ],
    image: IMG.hackathon,
    imageAlt: 'Students collaborating with laptops at warm wood tables under a bright skylight',
  },
  {
    id: 'mum-portfolio-desk',
    title: 'Design & Tech Portfolio Review Evening',
    category: 'Career Events',
    cityId: 'mumbai',
    dateISO: '2027-02-04',
    displayDate: '4 Feb 2027',
    timeRange: '4:00 PM – 7:00 PM',
    venue: 'Lower Parel Studio Space',
    organizer: 'Mumbai Creative Careers',
    organizerType: 'Verified organizer',
    isFree: false,
    admission: 'Paid · ₹199',
    summary: 'Book focused fifteen-minute reviews of your projects, GitHub work, or case studies with working mentors.',
    description:
      'Get clear, actionable suggestions to make your student projects easier to scan and more convincing before summer internship season begins.',
    highlights: [
      'Two 15-minute review slots per student',
      'Separate tables for frontend, backend, and product design',
      'Written feedback card to take home',
    ],
    image: IMG.workshop,
    imageAlt: 'Small group of Indian students reviewing laptop projects together in daylight',
  },
  {
    id: 'mum-bandra-meetup',
    title: 'Harbour Student Communities Social',
    category: 'Student Communities',
    cityId: 'mumbai',
    dateISO: '2027-02-14',
    displayDate: '14 Feb 2027',
    timeRange: '4:30 PM – 6:30 PM',
    venue: 'Bandra Garden Courtyard',
    organizer: 'Mumbai Inter-College Network',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free entry',
    summary: 'Meet student leads from photography clubs, coding societies, and literary circles across Mumbai.',
    description:
      'A relaxed Sunday evening meetup outdoors with short introductions, idea sharing, and plenty of time to meet collaborators beyond your own campus.',
    highlights: [
      'Open pinboard for upcoming college fest collaborations',
      'Relaxed conversation circles by interest area',
      'No formal registration queue required',
    ],
    image: IMG.community,
    imageAlt: 'Students smiling outdoors in a tree-lined campus courtyard',
  },

  // NASHIK (2)
  {
    id: 'nsk-cloud-workshop',
    title: 'Full-Stack Web Deployment Workshop',
    category: 'Workshops',
    cityId: 'nashik',
    dateISO: '2027-01-27',
    displayDate: '27 Jan 2027',
    timeRange: '10:30 AM – 2:30 PM',
    venue: 'College Road Tech Hub',
    organizer: 'Nashik Student Tech Society',
    organizerType: 'Verified student club',
    isFree: true,
    admission: 'Free with student ID',
    summary: 'Ship your first React frontend and lightweight API from laptop to a live shareable URL.',
    description:
      'A practical walkthrough covering Git workflows, environment variables, and clean deployment habits for students building academic or hackathon projects.',
    highlights: [
      'Step-by-step live deployment checklist',
      'Common debugging pitfalls explained clearly',
      'Open Q&A time for personal project setups',
    ],
    image: IMG.workshop,
    imageAlt: 'Students working with laptops in a bright natural-light study space',
  },
  {
    id: 'nsk-pitch-comp',
    title: 'Godavari Student Idea & Case Competition',
    category: 'Competitions',
    cityId: 'nashik',
    dateISO: '2027-02-09',
    displayDate: '9 Feb 2027',
    timeRange: '11:00 AM – 4:00 PM',
    venue: 'Panchavati Campus Auditorium',
    organizer: 'Nashik Young Innovators',
    organizerType: 'Verified organizer',
    isFree: false,
    admission: 'Paid · ₹100',
    summary: 'Present a concise business or sustainability solution to local founders and college faculty.',
    description:
      'Teams submit a one-page problem outline and deliver a five-minute talk explaining real-world feasibility, budget clarity, and community impact.',
    highlights: [
      'Constructive judging focused on practical clarity',
      'Networking break with local startup mentors',
      'Digital participation badges for all presenters',
    ],
    image: IMG.seminar,
    imageAlt: 'University students gathered inside a sunlit college auditorium',
  },

  // BENGALURU (3)
  {
    id: 'blr-ai-day-conf',
    title: 'Bengaluru Student Systems & AI Conference',
    category: 'Conferences',
    cityId: 'bengaluru',
    dateISO: '2027-01-22',
    displayDate: '22 Jan 2027',
    timeRange: '9:30 AM – 5:00 PM',
    venue: 'Indiranagar Civic Auditorium',
    organizer: 'Bangalore Campus Tech Collective',
    organizerType: 'Verified organizer',
    isFree: false,
    admission: 'Paid · ₹299',
    isFeatured: true,
    summary: 'Accessible talks on applied machine learning, browser performance, and engineering careers for students.',
    description:
      'Bring a notebook for a full day of clear, jargon-free engineering talks from researchers, open-source maintainers, and alumni who started in Bengaluru college clubs.',
    highlights: [
      'Six practical talks with live audience Q&A',
      'Dedicated student poster table during lunch',
      'Open notes archive shared after the conference',
    ],
    image: IMG.seminar,
    imageAlt: 'Indian college students seated in a sunlit wood-paneled auditorium',
  },
  {
    id: 'blr-weekend-meetup',
    title: 'Koramangala Frontend & Design Meetup',
    category: 'Tech Meetups',
    cityId: 'bengaluru',
    dateISO: '2027-02-01',
    displayDate: '1 Feb 2027',
    timeRange: '10:30 AM – 1:00 PM',
    venue: 'Koramangala Reading Garden',
    organizer: 'BLR Student Craft Group',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free entry',
    summary: 'A Sunday morning show-and-tell featuring student web apps, typography experiments, and design tips.',
    description:
      'No corporate booths or crowded queues—just curious students showing what they built this month and trading honest feedback over filter coffee.',
    highlights: [
      'Five quick live demos from student builders',
      'Casual peer design review corner',
      'Welcoming space for first-time attendees',
    ],
    image: IMG.community,
    imageAlt: 'Smiling students relaxing and chatting in a sunlit courtyard',
  },
  {
    id: 'blr-build-sprint',
    title: 'Garden City Accessibility Hackathon',
    category: 'Hackathons',
    cityId: 'bengaluru',
    dateISO: '2027-02-15',
    displayDate: '15 Feb 2027',
    timeRange: '9:00 AM – 6:00 PM',
    venue: 'Jayanagar Innovation Loft',
    organizer: 'Karnataka Student Guild',
    organizerType: 'Verified student club',
    isFree: true,
    admission: 'Free with student ID',
    summary: 'Build cleaner, keyboard-friendly, and screen-reader-ready tools alongside accessibility mentors.',
    description:
      'Teams focus on real readability and assistive-tech improvements for everyday student tools, transport sites, and public libraries.',
    highlights: [
      'Live screen-reader testing table on site',
      'Mentorship from inclusive design practitioners',
      'Lunch and refreshments included for all teams',
    ],
    image: IMG.hackathon,
    imageAlt: 'College students working in pairs during a daytime hackathon',
  },

  // HYDERABAD (2)
  {
    id: 'hyd-data-workshop',
    title: 'Applied Data Storytelling Workshop',
    category: 'Workshops',
    cityId: 'hyderabad',
    dateISO: '2027-01-25',
    displayDate: '25 Jan 2027',
    timeRange: '11:00 AM – 3:00 PM',
    venue: 'Gachibowli Student Hub',
    organizer: 'Hyderabad Campus Analytics',
    organizerType: 'Verified college club',
    isFree: false,
    admission: 'Paid · ₹150',
    summary: 'Turn messy public datasets into clear, honest charts and readable web reports.',
    description:
      'Focused on clarity over flashy dashboards, this hands-on session teaches students how to clean CSVs, pick the right visual encodings, and explain findings plainly.',
    highlights: [
      'Real municipal transport and weather datasets',
      'Guided exercise using Python and lightweight web charts',
      'Take-home checklist for clean data presentation',
    ],
    image: IMG.workshop,
    imageAlt: 'Indian college students collaborating with laptops and notebooks',
  },
  {
    id: 'hyd-tech-circle',
    title: 'Deccan Student Open Tech Evening',
    category: 'Tech Meetups',
    cityId: 'hyderabad',
    dateISO: '2027-02-08',
    displayDate: '8 Feb 2027',
    timeRange: '5:00 PM – 7:00 PM',
    venue: 'Jubilee Hills Courtyard Hall',
    organizer: 'Twin Cities Student Builders',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free entry',
    summary: 'Meet peers from IIIT, OU, and nearby colleges sharing side projects and learning resources.',
    description:
      'A friendly bi-weekly circle where students swap study resources, demonstrate weekend builds, and discuss upcoming summer internships.',
    highlights: [
      'Lightning project walkthroughs under five minutes',
      'Peer Q&A for first- and second-year learners',
      'Warm refreshments in the courtyard',
    ],
    image: IMG.community,
    imageAlt: 'University students chatting outdoors after a campus meetup',
  },

  // DELHI (2)
  {
    id: 'del-campus-summit',
    title: 'North Campus Student Ideas Conference',
    category: 'Conferences',
    cityId: 'delhi',
    dateISO: '2027-01-28',
    displayDate: '28 Jan 2027',
    timeRange: '10:00 AM – 4:30 PM',
    venue: 'Kamla Nagar Seminar Hall',
    organizer: 'Delhi Inter-University Forum',
    organizerType: 'Verified organizer',
    isFree: true,
    admission: 'Free with student ID',
    summary: 'A cross-disciplinary day bringing together technology, economics, journalism, and design students.',
    description:
      'Hear from researchers, civic journalists, and student founders on building meaningful public-interest projects while still in college.',
    highlights: [
      'Four moderated panels with extended student Q&A',
      'Poster gallery showcasing campus research clubs',
      'Midday courtyard networking break',
    ],
    image: IMG.seminar,
    imageAlt: 'Students smiling inside a sunlit college lecture hall',
  },
  {
    id: 'del-case-comp',
    title: 'NCR Product & Strategy Case Challenge',
    category: 'Competitions',
    cityId: 'delhi',
    dateISO: '2027-02-12',
    displayDate: '12 Feb 2027',
    timeRange: '10:30 AM – 5:00 PM',
    venue: 'Hauz Khas Studio Atrium',
    organizer: 'Delhi Student Consulting Circle',
    organizerType: 'Verified college club',
    isFree: false,
    admission: 'Paid · ₹200 per team',
    summary: 'Solve a practical product adoption brief for a growing education nonprofit in under five hours.',
    description:
      'Work in pairs or trios to analyze user research notes, propose simple improvements, and present clear next steps to a panel of mentors.',
    highlights: [
      'Real-world brief with structured research notes',
      'Short mentoring round before final presentations',
      'Feedback notes provided to every team',
    ],
    image: IMG.competition,
    imageAlt: 'Students presenting project work to reviewers in a bright exhibition hall',
  },

  // JAIPUR (1)
  {
    id: 'jai-design-workshop',
    title: 'Pink City Typography & Web Design Workshop',
    category: 'Workshops',
    cityId: 'jaipur',
    dateISO: '2027-01-30',
    displayDate: '30 Jan 2027',
    timeRange: '11:00 AM – 2:30 PM',
    venue: 'Malviya Nagar Study Hall',
    organizer: 'Jaipur Student Design Collective',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free registration',
    summary: 'Explore clean grid systems, readable type pairing, and warm color palettes for student websites.',
    description:
      'Drawing inspiration from Jaipur’s architectural symmetry and calm sandstone tones, learn practical principles for creating calm, readable digital interfaces.',
    highlights: [
      'Hands-on layout redesign exercise',
      'Peer critique of student blogs and portfolios',
      'Starter Figma and CSS spacing guide',
    ],
    image: IMG.workshop,
    imageAlt: 'Students gathered around notebooks and laptops at a bright table',
  },

  // AHMEDABAD (1)
  {
    id: 'amd-career-mixer',
    title: 'Design & Engineering Early Careers Roundtable',
    category: 'Career Events',
    cityId: 'ahmedabad',
    dateISO: '2027-02-03',
    displayDate: '3 Feb 2027',
    timeRange: '4:00 PM – 6:30 PM',
    venue: 'Navrangpura Campus Courtyard',
    organizer: 'Gujarat Student Makers',
    organizerType: 'Verified organizer',
    isFree: true,
    admission: 'Free with student ID',
    summary: 'Honest table conversations with studio designers, software engineers, and young founders in Ahmedabad.',
    description:
      'Explore career paths across product design, industrial prototyping, and web engineering through relaxed small-group discussions.',
    highlights: [
      'Three table rotations covering different career paths',
      'Practical tips on building a standout student project',
      'Tea and informal networking outdoors',
    ],
    image: IMG.community,
    imageAlt: 'Students chatting outdoors in warm afternoon sunlight',
  },

  // INDORE (1)
  {
    id: 'ind-hack-weekend',
    title: 'Malwa Student Code & Build Day',
    category: 'Hackathons',
    cityId: 'indore',
    dateISO: '2027-02-05',
    displayDate: '5 Feb 2027',
    timeRange: '9:30 AM – 6:00 PM',
    venue: 'Vijay Nagar Innovation Space',
    organizer: 'Indore Campus Devs',
    organizerType: 'Verified student club',
    isFree: true,
    admission: 'Free entry',
    summary: 'A welcoming one-day hackathon for students across Indore to build simple, useful community apps.',
    description:
      'Focused on learning by shipping, teams pick a small real-world problem and demonstrate a working solution by late afternoon.',
    highlights: [
      'Friendly team-matching board at registration',
      'Mentors available for frontend and database setup',
      'Certificate and community showcase for all teams',
    ],
    image: IMG.hackathon,
    imageAlt: 'Students collaborating with laptops inside a bright campus hub',
  },

  // BHOPAL (1)
  {
    id: 'bho-hardware-comp',
    title: 'Lake City Student Prototype Showcase',
    category: 'Competitions',
    cityId: 'bhopal',
    dateISO: '2027-02-07',
    displayDate: '7 Feb 2027',
    timeRange: '10:30 AM – 4:00 PM',
    venue: 'Arera Colony Exhibition Room',
    organizer: 'Bhopal Makers Society',
    organizerType: 'Verified college club',
    isFree: false,
    admission: 'Paid · ₹120',
    summary: 'Engineering and design students display working semester prototypes and receive mentor feedback.',
    description:
      'Walk the open exhibition floor to inspect student electronics, mechanical builds, and sustainability models from campuses across Bhopal.',
    highlights: [
      'Open demo booths for every participating team',
      'Live Q&A with faculty and industry reviewers',
      'Best practical prototype recognition',
    ],
    image: IMG.competition,
    imageAlt: 'Engineering students demonstrating a hardware prototype in a bright hall',
  },

  // CHENNAI (1)
  {
    id: 'che-open-meetup',
    title: 'Adyar Student Tech & Reading Meetup',
    category: 'Tech Meetups',
    cityId: 'chennai',
    dateISO: '2027-02-10',
    displayDate: '10 Feb 2027',
    timeRange: '4:30 PM – 6:30 PM',
    venue: 'Guindy Campus Reading Hall',
    organizer: 'Madras Student Developers',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free entry',
    summary: 'Short talks on open-source software, documentation, and technical writing for college students.',
    description:
      'Connect with fellow programmers and researchers across Adyar and Guindy for thoughtful conversation and lightweight lightning talks.',
    highlights: [
      'Three concise student engineering talks',
      'Open table for sharing learning links and notes',
      'Welcoming environment for beginners',
    ],
    image: IMG.seminar,
    imageAlt: 'Students smiling during a bright daytime technology seminar',
  },

  // KOLKATA (1)
  {
    id: 'kol-comm-gathering',
    title: 'Salt Lake Student Clubs & Zine Fair',
    category: 'Student Communities',
    cityId: 'kolkata',
    dateISO: '2027-02-13',
    displayDate: '13 Feb 2027',
    timeRange: '3:30 PM – 6:30 PM',
    venue: 'College Street Courtyard',
    organizer: 'Kolkata Campus Collective',
    organizerType: 'Verified community',
    isFree: true,
    admission: 'Free entry',
    summary: 'An afternoon uniting campus magazines, photography groups, film clubs, and coding circles.',
    description:
      'Celebrate independent student creativity across Jadavpur, Salt Lake, and North Kolkata with swap tables, mini-talks, and casual introductions.',
    highlights: [
      'Student publication and poster swap corner',
      'Open announcements board for campus collaborations',
      'Relaxed courtyard seating under the trees',
    ],
    image: IMG.community,
    imageAlt: 'Students relaxing outdoors in a green shaded campus courtyard',
  },

  // KOCHI (1)
  {
    id: 'koc-web-workshop',
    title: 'Kochi Student Product Prototyping Lab',
    category: 'Workshops',
    cityId: 'kochi',
    dateISO: '2027-02-16',
    displayDate: '16 Feb 2027',
    timeRange: '10:00 AM – 1:30 PM',
    venue: 'Kalamassery Maker Studio',
    organizer: 'Malabar Student Builders',
    organizerType: 'Verified college club',
    isFree: false,
    admission: 'Paid · ₹150',
    summary: 'Turn rough notebook sketches into clickable prototypes ready for student testing.',
    description:
      'A guided half-day workshop helping computer science and design students plan clear user flows before writing their first line of code.',
    highlights: [
      'Paper-to-screen prototyping sprint',
      'Hands-on usability walkthrough with peers',
      'Digital worksheet for future projects',
    ],
    image: IMG.workshop,
    imageAlt: 'Students working with laptops and sketches in a sunlit campus room',
  },

  // LUCKNOW (1)
  {
    id: 'lko-career-session',
    title: 'Student Portfolio & Career Guidance Session',
    category: 'Career Events',
    cityId: 'lucknow',
    dateISO: '2027-02-18',
    displayDate: '18 Feb 2027',
    timeRange: '3:00 PM – 5:30 PM',
    venue: 'Gomti Nagar Seminar Room',
    organizer: 'Awadh Student Network',
    organizerType: 'Verified organizer',
    isFree: true,
    admission: 'Free registration',
    summary: 'Practical advice on preparing resumes, academic projects, and technical interviews.',
    description:
      'Meet recent graduates working across design and software roles for calm, straightforward answers to your early-career questions.',
    highlights: [
      'Live review of anonymized student resumes',
      'Discussion on balancing coursework with side projects',
      'Open networking hour afterward',
    ],
    image: IMG.seminar,
    imageAlt: 'Indian college students attending a bright welcoming seminar',
  },

  // CHANDIGARH (1)
  {
    id: 'chd-tech-conf',
    title: 'Tricity Student Builders Symposium',
    category: 'Conferences',
    cityId: 'chandigarh',
    dateISO: '2027-02-20',
    displayDate: '20 Feb 2027',
    timeRange: '10:00 AM – 4:30 PM',
    venue: 'Sector 14 Campus Hall',
    organizer: 'Chandigarh Student Tech Guild',
    organizerType: 'Verified organizer',
    isFree: false,
    admission: 'Paid · ₹180',
    summary: 'A daylight conference connecting engineering, architecture, and design students across the Tricity.',
    description:
      'Featuring practical talks from alumni, student demos, and ample break time to connect with peers from PEC, PU, and nearby institutes.',
    highlights: [
      'Five talks on software craft, hardware, and open source',
      'Student project exhibition corridor',
      'Light lunch included with student pass',
    ],
    image: IMG.hackathon,
    imageAlt: 'Students collaborating brightly inside a sunlit modern innovation hub',
  },
];
