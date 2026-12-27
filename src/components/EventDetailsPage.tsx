import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getAvailability } from '../data/events';
import type { DiscoverEvent } from '../data/eventRegistry';
import { EditorialImage } from './EditorialImage';

interface EventDetailsPageProps {
  event: DiscoverEvent;
  cityName: string;
  onBack: () => void;
  backLabel?: string;
  statusNote?: string;
}

export function EventDetailsPage({
  event,
  cityName,
  onBack,
  backLabel = 'Back to events',
  statusNote,
}: EventDetailsPageProps) {
  const availability = getAvailability(event);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [event.id]);

  return (
    <div className="min-h-screen bg-[#151F27] text-[#F1F2EC] flex flex-col">
      {/* Minimal Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#39464C] bg-[#151F27]">
        <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm text-[#A4B2B6] transition-colors hover:text-[#F1F2EC] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D96A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </button>

          <span className="text-xs font-semibold tracking-[-0.015em] text-[#F1F2EC]">
            What&apos;s Happening?
          </span>
        </div>
      </header>

      {/* Main Content */}
      <motion.main
        key={event.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-[960px] flex-1 px-5 sm:px-8 py-12 sm:py-16"
      >
        {statusNote && (
          <div className="mb-8 border-l-2 border-[#B8D96A] pl-4 text-xs leading-relaxed text-[#A4B2B6]">
            {statusNote}
          </div>
        )}

        {/* Title & Category Header */}
        <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-start sm:justify-between border-b border-[#39464C] pb-8">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]">
              {event.category.toUpperCase()}
              {event.dataSource === 'sample' ? ' · SAMPLE LISTING' : ''}
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#F1F2EC] text-balance">
              {event.title}
            </h1>
            <p className="mt-3 text-sm text-[#A4B2B6]">
              Organized by <span className="font-medium text-[#F1F2EC]">{event.organizer}</span>
              <span aria-hidden="true"> · </span>
              <span>{event.organizerType}</span>
            </p>
          </div>

          {/* Optional Small Event Thumbnail */}
          <div className="relative h-14 w-20 sm:h-16 sm:w-24 shrink-0 overflow-hidden border border-[#39464C] bg-[#293941]">
            <EditorialImage
              src={event.image}
              alt={event.imageAlt}
              fallbackLabel={event.category}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Key Schedule & Registration Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pt-8">
          {/* Primary Details Column */}
          <div className="lg:col-span-8 space-y-9">
            {/* Short Description */}
            <section aria-labelledby="desc-heading">
              <h2
                id="desc-heading"
                className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
              >
                DESCRIPTION
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F1F2EC]/90">
                {event.description}
              </p>
            </section>

            {/* Eligibility & Participation */}
            <section
              aria-labelledby="participation-heading"
              className="border-t border-[#39464C] pt-8"
            >
              <h2
                id="participation-heading"
                className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
              >
                ELIGIBILITY &amp; PARTICIPATION
              </h2>
              <dl className="mt-4 divide-y divide-[#39464C] border-b border-[#39464C] text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-[#A4B2B6]">Eligibility</dt>
                  <dd className="sm:col-span-2 text-[#F1F2EC] leading-relaxed">
                    {event.eligibility}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-[#A4B2B6]">Participation</dt>
                  <dd className="sm:col-span-2 text-[#F1F2EC] leading-relaxed">
                    {event.participation}
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-[#A4B2B6]">Entry</dt>
                  <dd className="sm:col-span-2 text-[#F1F2EC]">
                    {event.admission}
                    <span className="ml-2 text-xs text-[#B8D96A]">({availability.label})</span>
                  </dd>
                </div>
              </dl>
            </section>

            {/* Highlights */}
            <section aria-labelledby="highlights-heading" className="pt-2">
              <h2
                id="highlights-heading"
                className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
              >
                WHAT TO EXPECT
              </h2>
              <ul className="mt-3 divide-y divide-[#39464C] border-t border-b border-[#39464C] text-sm text-[#A4B2B6]">
                {event.highlights.map((item) => (
                  <li key={item} className="py-3 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Information Column */}
          <aside className="lg:col-span-4">
            <div className="border border-[#39464C] bg-[#293941] p-6">
              <dl className="divide-y divide-[#39464C] text-sm">
                <div className="pb-4">
                  <dt className="text-xs text-[#A4B2B6]">Date</dt>
                  <dd className="mt-1 font-medium text-[#F1F2EC] tabular-nums">
                    {event.displayDate}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs text-[#A4B2B6]">Time</dt>
                  <dd className="mt-1 font-medium text-[#F1F2EC] tabular-nums">
                    {event.timeRange}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs text-[#A4B2B6]">Venue</dt>
                  <dd className="mt-1 font-medium text-[#F1F2EC]">{event.venue}</dd>
                  <dd className="text-xs text-[#A4B2B6] mt-0.5">{cityName}</dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs text-[#A4B2B6]">Registration deadline</dt>
                  <dd className="mt-1 font-medium text-[#F1F2EC] tabular-nums">
                    {event.registrationDeadline}
                  </dd>
                </div>
              </dl>

              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 bg-[#B8D96A] px-5 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8D96A]"
              >
                <span>Register Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {event.dataSource === 'sample' && (
                <p className="mt-3 text-[11px] leading-relaxed text-[#A4B2B6]">
                  Sample event data. Opens an example external registration URL.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onBack}
              className="mt-5 inline-flex items-center gap-2 text-xs text-[#A4B2B6] transition-colors hover:text-[#F1F2EC] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{backLabel === 'Back to events' ? 'Back to all events' : backLabel}</span>
            </button>
          </aside>
        </div>
      </motion.main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#39464C] bg-[#151F27] text-[#A4B2B6]">
        <div className="mx-auto flex max-w-[960px] items-center justify-between px-5 sm:px-8 py-6 text-xs">
          <span>What&apos;s Happening?</span>
          <button
            type="button"
            onClick={onBack}
            className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
          >
            {backLabel}
          </button>
        </div>
      </footer>
    </div>
  );
}
