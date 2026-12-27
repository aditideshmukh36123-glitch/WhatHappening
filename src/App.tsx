import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CITIES } from './data/events';
import {
  getDiscoverEvents,
  HAS_ONLY_SAMPLE_EVENTS,
  type DiscoverEvent,
} from './data/eventRegistry';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { UpcomingEvents, type InterestFilter } from './components/UpcomingEvents';
import { BrowseByInterest } from './components/BrowseByInterest';
import { HowItWorks } from './components/HowItWorks';
import { ForOrganizers } from './components/ForOrganizers';
import { EventDetailsPage } from './components/EventDetailsPage';
import { OrganizerDashboardPage } from './components/OrganizerDashboardPage';
import { CreateEventPage } from './components/CreateEventPage';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { AuthPage, type AuthScreenMode } from './components/AuthPage';
import { Footer } from './components/Footer';
import {
  CitySelectorModal,
  InfoModal,
  type InfoModalContent,
} from './components/Modals';
import {
  SAMPLE_ORGANIZER_EVENTS,
  SAMPLE_ORGANIZER_PROFILE,
  organizerRecordToPreviewEvent,
  type OrganizerEventRecord,
} from './data/organizerSample';

function matchesInterest(event: DiscoverEvent, interest: InterestFilter): boolean {
  switch (interest) {
    case 'All':
      return true;
    case 'Hackathons':
      return event.category === 'Hackathons';
    case 'Workshops':
      return event.category === 'Workshops';
    case 'Competitions':
      return event.category === 'Competitions';
    case 'Meetups':
      return event.category === 'Tech Meetups' || event.category === 'Student Communities';
    case 'Seminars':
      return event.category === 'Conferences' || event.category === 'Career Events';
    case 'Tech Events':
      return (
        event.category === 'Hackathons' ||
        event.category === 'Tech Meetups' ||
        event.category === 'Workshops' ||
        event.category === 'Conferences'
      );
  }
}

type AppRoute =
  | { view: 'home' }
  | { view: 'event'; eventId: string }
  | { view: 'organizer' }
  | { view: 'organizer-create' }
  | { view: 'organizer-edit'; recordId: string }
  | { view: 'admin' }
  | { view: 'auth'; mode: AuthScreenMode };

function parseHashRoute(): AppRoute {
  const hash = window.location.hash;
  if (hash === '#/login') {
    return { view: 'auth', mode: 'login' };
  }
  if (hash === '#/signup') {
    return { view: 'auth', mode: 'signup' };
  }
  if (hash === '#/organizer-register') {
    return { view: 'auth', mode: 'organizer' };
  }
  if (hash === '#/forgot-password') {
    return { view: 'auth', mode: 'forgot' };
  }
  if (hash === '#/admin') {
    return { view: 'admin' };
  }
  if (hash === '#/organizer/create') {
    return { view: 'organizer-create' };
  }
  const editMatch = hash.match(/^#\/organizer\/edit\/(.+)$/);
  if (editMatch) {
    return { view: 'organizer-edit', recordId: decodeURIComponent(editMatch[1]) };
  }
  if (hash === '#/organizer') {
    return { view: 'organizer' };
  }
  const match = hash.match(/^#\/events\/(.+)$/);
  if (match) {
    return { view: 'event', eventId: decodeURIComponent(match[1]) };
  }
  return { view: 'home' };
}

export default function App() {
  const allEvents = useMemo(() => getDiscoverEvents(), []);

  const [selectedCityId, setSelectedCityId] = useState<string>('nagpur');
  const [activeInterest, setActiveInterest] = useState<InterestFilter>('All');
  const [showAllCities, setShowAllCities] = useState(false);

  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [organizerEvents, setOrganizerEvents] = useState<OrganizerEventRecord[]>(
    () => SAMPLE_ORGANIZER_EVENTS
  );
  const [previewingOrganizerEvent, setPreviewingOrganizerEvent] =
    useState<OrganizerEventRecord | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalContent | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setPreviewingOrganizerEvent(null);
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const selectedEvent = useMemo(
    () =>
      route.view === 'event'
        ? allEvents.find((e) => e.id === route.eventId) ?? null
        : null,
    [allEvents, route]
  );

  const selectedCity = useMemo(
    () => CITIES.find((c) => c.id === selectedCityId) ?? CITIES[0],
    [selectedCityId]
  );

  const cityEvents = useMemo(
    () =>
      allEvents
        .filter((ev) => ev.cityId === selectedCity.id)
        .sort((a, b) => a.dateISO.localeCompare(b.dateISO)),
    [allEvents, selectedCity.id]
  );

  const eventCountsByCity = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ev of allEvents) {
      counts[ev.cityId] = (counts[ev.cityId] ?? 0) + 1;
    }
    return counts;
  }, [allEvents]);

  const interestCounts = useMemo(() => {
    const keys: Exclude<InterestFilter, 'All'>[] = [
      'Hackathons',
      'Workshops',
      'Competitions',
      'Meetups',
      'Seminars',
      'Tech Events',
    ];
    const counts = {} as Record<Exclude<InterestFilter, 'All'>, number>;
    for (const key of keys) {
      counts[key] = allEvents.filter((ev) => matchesInterest(ev, key)).length;
    }
    return counts;
  }, [allEvents]);

  const filteredEvents = useMemo(() => {
    const source = showAllCities ? allEvents : cityEvents;
    return source
      .filter((ev) => matchesInterest(ev, activeInterest))
      .sort((a, b) => a.dateISO.localeCompare(b.dateISO));
  }, [allEvents, cityEvents, activeInterest, showAllCities]);

  const scrollToDiscover = () => {
    const el = document.getElementById('discover');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectCity = (cityId: string) => {
    setSelectedCityId(cityId);
    setShowAllCities(false);
  };

  const handleSelectInterest = (interest: InterestFilter) => {
    setActiveInterest(interest);
    scrollToDiscover();
  };

  const handleResetFilters = () => {
    setActiveInterest('All');
    setShowAllCities(false);
  };

  const handleOpenEvent = (ev: DiscoverEvent) => {
    setPreviewingOrganizerEvent(null);
    setRoute({ view: 'event', eventId: ev.id });
    window.location.hash = `#/events/${encodeURIComponent(ev.id)}`;
  };

  const handleBackToEvents = () => {
    setPreviewingOrganizerEvent(null);
    setRoute({ view: 'home' });
    if (window.location.hash.startsWith('#/events/') || window.location.hash === '#/organizer') {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById('discover');
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const handleOpenOrganizerDashboard = () => {
    setPreviewingOrganizerEvent(null);
    setRoute({ view: 'organizer' });
    window.location.hash = '#/organizer';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackHome = () => {
    setPreviewingOrganizerEvent(null);
    setRoute({ view: 'home' });
    if (window.location.hash) {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSaveOrganizerEvent = (record: OrganizerEventRecord) => {
    setOrganizerEvents((prev) => {
      const exists = prev.some((item) => item.id === record.id);
      if (exists) {
        return prev.map((item) => (item.id === record.id ? record : item));
      }
      return [record, ...prev];
    });
  };

  const handleOpenAuth = (mode: AuthScreenMode) => {
    setPreviewingOrganizerEvent(null);
    setRoute({ view: 'auth', mode });
    const hashMap: Record<AuthScreenMode, string> = {
      login: '#/login',
      signup: '#/signup',
      organizer: '#/organizer-register',
      forgot: '#/forgot-password',
    };
    window.location.hash = hashMap[mode];
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openSignInModal = () => handleOpenAuth('login');

  const openContactModal = () =>
    setInfoModal({
      title: 'Contact',
      body: 'Reach our team by email with event or city questions.',
      showContactEmail: true,
    });

  const previewDiscoverEvent = useMemo(() => {
    if (!previewingOrganizerEvent) return null;
    if (
      previewingOrganizerEvent.status === 'Published' &&
      previewingOrganizerEvent.publicEventId
    ) {
      const existing = allEvents.find((e) => e.id === previewingOrganizerEvent.publicEventId);
      if (existing) return existing;
    }
    return organizerRecordToPreviewEvent(previewingOrganizerEvent, SAMPLE_ORGANIZER_PROFILE);
  }, [allEvents, previewingOrganizerEvent]);

  const handleOpenCreateEvent = () => {
    setPreviewingOrganizerEvent(null);
    setRoute({ view: 'organizer-create' });
    window.location.hash = '#/organizer/create';
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenEditEvent = (record: OrganizerEventRecord) => {
    setPreviewingOrganizerEvent(null);
    setRoute({ view: 'organizer-edit', recordId: record.id });
    window.location.hash = `#/organizer/edit/${encodeURIComponent(record.id)}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const editingOrganizerRecord = useMemo(
    () =>
      route.view === 'organizer-edit'
        ? organizerEvents.find((item) => item.id === route.recordId) ?? null
        : null,
    [organizerEvents, route]
  );

  const openSubmitModal = handleOpenOrganizerDashboard;

  return (
    <MotionConfig reducedMotion="user">
      {previewingOrganizerEvent && previewDiscoverEvent ? (
        <EventDetailsPage
          event={previewDiscoverEvent}
          cityName={
            CITIES.find((c) => c.id === previewDiscoverEvent.cityId)?.name ?? selectedCity.name
          }
          onBack={() => setPreviewingOrganizerEvent(null)}
          backLabel="Back to dashboard"
          statusNote={
            previewingOrganizerEvent.status === 'Published'
              ? 'Published sample listing shown as it appears on Discover Events.'
              : `Organizer preview — status: ${previewingOrganizerEvent.status}. This listing is not visible publicly until approved by an admin.`
          }
        />
      ) : route.view === 'auth' ? (
        <AuthPage
          mode={route.mode}
          defaultCityId={selectedCity.id}
          onChangeMode={handleOpenAuth}
          onBackHome={handleBackHome}
          onOpenOrganizerDashboard={handleOpenOrganizerDashboard}
        />
      ) : route.view === 'admin' ? (
        <AdminDashboardPage onExit={handleBackHome} />
      ) : route.view === 'organizer-create' || route.view === 'organizer-edit' ? (
        <CreateEventPage
          key={editingOrganizerRecord?.id ?? 'new-event'}
          initialRecord={editingOrganizerRecord}
          defaultCityId={selectedCity.id}
          onSave={handleSaveOrganizerEvent}
          onBackToDashboard={handleOpenOrganizerDashboard}
          onCreateAnother={handleOpenCreateEvent}
        />
      ) : route.view === 'organizer' ? (
        <OrganizerDashboardPage
          events={organizerEvents}
          onCreateEvent={handleOpenCreateEvent}
          onEditEvent={handleOpenEditEvent}
          onViewEvent={(record) => setPreviewingOrganizerEvent(record)}
          onBackHome={handleBackHome}
        />
      ) : selectedEvent ? (
        <EventDetailsPage
          event={selectedEvent}
          cityName={
            CITIES.find((c) => c.id === selectedEvent.cityId)?.name ?? selectedCity.name
          }
          onBack={handleBackToEvents}
        />
      ) : (
        <div className="flex min-h-screen flex-col bg-[#151F27] text-[#F1F2EC]">
          <Navbar
            selectedCity={selectedCity}
            onOpenCityModal={() => setCityModalOpen(true)}
            onOpenSubmitModal={openSubmitModal}
            onOpenSignInModal={openSignInModal}
          />

          <main className="flex-1">
            <Hero onExploreEvents={scrollToDiscover} />

            <UpcomingEvents
              selectedCity={selectedCity}
              allCities={CITIES}
              activeInterest={activeInterest}
              showAllCities={showAllCities}
              filteredEvents={filteredEvents}
              isSampleOnly={HAS_ONLY_SAMPLE_EVENTS}
              onChangeInterest={setActiveInterest}
              onResetFilters={handleResetFilters}
              onToggleAllCities={setShowAllCities}
              onOpenCityModal={() => setCityModalOpen(true)}
              onSelectEvent={handleOpenEvent}
            />

            <BrowseByInterest
              activeInterest={activeInterest}
              interestCounts={interestCounts}
              onSelectInterest={handleSelectInterest}
            />

            <HowItWorks />

            <ForOrganizers onOpenSubmitModal={openSubmitModal} />
          </main>

          <Footer
            onOpenSubmitModal={openSubmitModal}
            onOpenContactModal={openContactModal}
            onOpenSignInModal={openSignInModal}
          />

          <CitySelectorModal
            isOpen={cityModalOpen}
            cities={CITIES}
            selectedCity={selectedCity}
            eventCountsByCity={eventCountsByCity}
            onSelectCity={handleSelectCity}
            onClose={() => setCityModalOpen(false)}
          />

          <InfoModal content={infoModal} onClose={() => setInfoModal(null)} />
        </div>
      )}
    </MotionConfig>
  );
}
