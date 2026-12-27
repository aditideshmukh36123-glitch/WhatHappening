import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus } from 'lucide-react';
import { CITIES } from '../data/events';
import {
  SAMPLE_ORGANIZER_PROFILE,
  type OrganizerEventRecord,
  type SubmissionStatus,
} from '../data/organizerSample';

interface OrganizerDashboardPageProps {
  events: OrganizerEventRecord[];
  onCreateEvent: () => void;
  onEditEvent: (record: OrganizerEventRecord) => void;
  onViewEvent: (record: OrganizerEventRecord) => void;
  onBackHome: () => void;
}

type StatusFilter = 'All' | SubmissionStatus;

const STATUS_FILTERS: StatusFilter[] = [
  'All',
  'Published',
  'Pending Review',
  'Draft',
  'Rejected',
];

function getStatusTextColor(status: SubmissionStatus): string {
  switch (status) {
    case 'Published':
      return 'text-[#B8D96A]';
    case 'Pending Review':
      return 'text-[#F1F2EC]';
    case 'Draft':
      return 'text-[#A4B2B6]';
    case 'Rejected':
      return 'text-[#E08B7A]';
  }
}

export function OrganizerDashboardPage({
  events,
  onCreateEvent,
  onEditEvent,
  onViewEvent,
  onBackHome,
}: OrganizerDashboardPageProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');

  const profile = SAMPLE_ORGANIZER_PROFILE;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const metrics = useMemo(() => {
    const submitted = events.filter((e) => e.status !== 'Draft').length;
    const published = events.filter((e) => e.status === 'Published').length;
    const pending = events.filter((e) => e.status === 'Pending Review').length;
    const drafts = events.filter((e) => e.status === 'Draft').length;
    return { submitted, published, pending, drafts };
  }, [events]);

  const filteredEvents = useMemo(() => {
    const list =
      statusFilter === 'All'
        ? events
        : events.filter((ev) => ev.status === statusFilter);
    return [...list].sort((a, b) => a.dateISO.localeCompare(b.dateISO));
  }, [events, statusFilter]);

  const getCityName = (cityId: string) =>
    CITIES.find((c) => c.id === cityId)?.name ?? cityId;

  return (
    <div className="min-h-screen bg-[#151F27] text-[#F1F2EC] flex flex-col">
      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#39464C] bg-[#151F27]">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm text-[#A4B2B6] transition-colors hover:text-[#F1F2EC] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D96A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </button>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold tracking-[-0.015em] text-[#F1F2EC]">
              What&apos;s Happening?
            </span>
            <span aria-hidden="true" className="text-[#39464C]">
              /
            </span>
            <span className="text-[#A4B2B6]">Organizer Dashboard</span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1120px] flex-1 px-5 sm:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-14"
        >
          {/* Header & Primary Action */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-[#39464C] pb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]">
                ORGANIZER WORKSPACE · SAMPLE PREVIEW
              </p>
              <h1 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F1F2EC]">
                Organizer Dashboard
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A4B2B6]">
                Manage event drafts and track review status. All submissions require admin
                approval before appearing publicly.
              </p>
            </div>

            <button
              type="button"
              onClick={onCreateEvent}
              className="inline-flex h-11 items-center gap-2 self-start sm:self-auto bg-[#B8D96A] px-5 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8D96A]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Create Event</span>
            </button>
          </div>

          {/* Honest Preview Notice */}
          <div className="border-l-2 border-[#39464C] pl-4 text-xs leading-relaxed text-[#A4B2B6]">
            Frontend preview using sample data. Login, organizer verification, and admin
            approval rules are not enforced yet and will be handled server-side.
          </div>

            {/* 1. Dashboard Overview */}
            <section aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
              >
                OVERVIEW
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 border border-[#39464C] bg-[#293941] divide-y sm:divide-y-0 sm:divide-x divide-[#39464C]">
                <div className="px-6 py-5">
                  <p className="text-xs text-[#A4B2B6]">Total submitted events</p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#F1F2EC] tabular-nums">
                    {metrics.submitted}
                  </p>
                  <p className="mt-1 text-xs text-[#A4B2B6]">
                    {metrics.drafts} {metrics.drafts === 1 ? 'draft' : 'drafts'} in progress
                  </p>
                </div>

                <div className="px-6 py-5">
                  <p className="text-xs text-[#A4B2B6]">Published events</p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#B8D96A] tabular-nums">
                    {metrics.published}
                  </p>
                  <p className="mt-1 text-xs text-[#A4B2B6]">Approved for public discovery</p>
                </div>

                <div className="px-6 py-5">
                  <p className="text-xs text-[#A4B2B6]">Pending approval</p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#F1F2EC] tabular-nums">
                    {metrics.pending}
                  </p>
                  <p className="mt-1 text-xs text-[#A4B2B6]">Awaiting admin review</p>
                </div>
              </div>
            </section>

            {/* 2. My Events */}
            <section aria-labelledby="my-events-heading">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="my-events-heading"
                  className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
                >
                  MY EVENTS
                </h2>

                <div
                  role="tablist"
                  aria-label="Filter submissions by status"
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
                >
                  {STATUS_FILTERS.map((filter) => {
                    const active = statusFilter === filter;
                    const count =
                      filter === 'All'
                        ? events.length
                        : events.filter((e) => e.status === filter).length;
                    return (
                      <button
                        key={filter}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setStatusFilter(filter)}
                        className={`pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#B8D96A] font-medium text-[#F1F2EC]'
                            : 'border-transparent text-[#A4B2B6] hover:text-[#F1F2EC]'
                        }`}
                      >
                        {filter}{' '}
                        <span className="tabular-nums opacity-70">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredEvents.length > 0 ? (
                <div className="mt-5 border-t border-b border-[#39464C]">
                  {/* Desktop Column Header */}
                  <div className="hidden md:grid md:grid-cols-12 gap-4 py-3 border-b border-[#39464C] text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]">
                    <span className="col-span-5">EVENT</span>
                    <span className="col-span-2">DATE</span>
                    <span className="col-span-1">CITY</span>
                    <span className="col-span-2">STATUS</span>
                    <span className="col-span-2 text-right">ACTIONS</span>
                  </div>

                  <ul className="divide-y divide-[#39464C]">
                    {filteredEvents.map((ev) => (
                      <li
                        key={ev.id}
                        className="py-4 md:grid md:grid-cols-12 md:items-center md:gap-4 transition-colors hover:bg-[#293941]/45 md:px-2 md:-mx-2"
                      >
                        <div className="md:col-span-5 min-w-0">
                          <p className="text-sm font-medium text-[#F1F2EC] truncate">
                            {ev.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#A4B2B6]">
                            {ev.category} · Updated {ev.updatedAtLabel}
                          </p>
                          {ev.status === 'Rejected' && ev.reviewNote && (
                            <p className="mt-1.5 text-xs text-[#E08B7A] leading-relaxed">
                              Note: {ev.reviewNote}
                            </p>
                          )}
                        </div>

                        <div className="mt-2 md:mt-0 md:col-span-2 text-xs text-[#A4B2B6] tabular-nums">
                          {ev.displayDate}
                        </div>

                        <div className="mt-1 md:mt-0 md:col-span-1 text-xs text-[#A4B2B6]">
                          {getCityName(ev.cityId)}
                        </div>

                        <div className="mt-2 md:mt-0 md:col-span-2">
                          <span
                            className={`text-xs font-medium ${getStatusTextColor(ev.status)}`}
                          >
                            {ev.status}
                          </span>
                        </div>

                        <div className="mt-3 md:mt-0 md:col-span-2 flex items-center md:justify-end gap-4 text-xs">
                          <button
                            type="button"
                            onClick={() => onEditEvent(ev)}
                            className="text-[#F1F2EC] underline underline-offset-4 decoration-[#39464C] hover:decoration-[#B8D96A] hover:text-[#B8D96A] transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onViewEvent(ev)}
                            className="text-[#A4B2B6] hover:text-[#F1F2EC] transition-colors cursor-pointer"
                          >
                            View
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="mt-5 border-t border-b border-[#39464C] py-10 flex flex-col items-start gap-3">
                  <p className="text-sm text-[#A4B2B6]">
                    No events with status &ldquo;{statusFilter}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('All')}
                    className="text-xs font-medium text-[#B8D96A] hover:text-[#F1F2EC] cursor-pointer"
                  >
                    Show all events
                  </button>
                </div>
              )}
            </section>

            {/* 3. Organizer Profile */}
            <section
              aria-labelledby="profile-heading"
              className="border-t border-[#39464C] pt-12"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2
                    id="profile-heading"
                    className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
                  >
                    ORGANIZER PROFILE
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A4B2B6]">
                    Only verified clubs and organizers can submit events once backend
                    verification is enabled.
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <dl className="divide-y divide-[#39464C] border-t border-b border-[#39464C] text-sm">
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                      <dt className="text-[#A4B2B6]">Organization name</dt>
                      <dd className="sm:col-span-2 font-medium text-[#F1F2EC]">
                        {profile.organizationName}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                      <dt className="text-[#A4B2B6]">Organization type</dt>
                      <dd className="sm:col-span-2 text-[#F1F2EC]">
                        {profile.organizationType}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                      <dt className="text-[#A4B2B6]">Primary city</dt>
                      <dd className="sm:col-span-2 text-[#F1F2EC]">{profile.primaryCity}</dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                      <dt className="text-[#A4B2B6]">Contact details</dt>
                      <dd className="sm:col-span-2 text-[#F1F2EC] space-y-1">
                        <p>{profile.contactEmail}</p>
                        <p className="text-xs text-[#A4B2B6] tabular-nums">
                          {profile.contactPhone} · {profile.website}
                        </p>
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                      <dt className="text-[#A4B2B6]">Verification status</dt>
                      <dd className="sm:col-span-2">
                        <span className="font-medium text-[#A4B2B6]">
                          {profile.verificationLabel}
                        </span>
                        <p className="mt-1 text-xs text-[#A4B2B6]">
                          Verification is assigned by platform administrators after confirming
                          club identity.
                        </p>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>
        </motion.div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#39464C] bg-[#151F27] text-[#A4B2B6]">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 sm:px-8 py-6 text-xs">
          <span>What&apos;s Happening?</span>
          <button
            type="button"
            onClick={onBackHome}
            className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
          >
            Back to home
          </button>
        </div>
      </footer>
    </div>
  );
}
