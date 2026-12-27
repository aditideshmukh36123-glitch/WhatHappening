import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { CityInfo } from '../data/events';
import type { DiscoverEvent } from '../data/eventRegistry';
import { EditorialImage } from './EditorialImage';

export type InterestFilter =
  | 'All'
  | 'Hackathons'
  | 'Workshops'
  | 'Competitions'
  | 'Meetups'
  | 'Seminars'
  | 'Tech Events';

const FILTER_CATEGORIES: InterestFilter[] = [
  'All',
  'Hackathons',
  'Workshops',
  'Competitions',
  'Meetups',
  'Seminars',
  'Tech Events',
];

interface UpcomingEventsProps {
  selectedCity: CityInfo;
  allCities: CityInfo[];
  activeInterest: InterestFilter;
  showAllCities: boolean;
  filteredEvents: DiscoverEvent[];
  isSampleOnly: boolean;
  onChangeInterest: (interest: InterestFilter) => void;
  onResetFilters: () => void;
  onToggleAllCities: (showAll: boolean) => void;
  onOpenCityModal: () => void;
  onSelectEvent: (event: DiscoverEvent) => void;
}

export function UpcomingEvents({
  selectedCity,
  allCities,
  activeInterest,
  showAllCities,
  filteredEvents,
  isSampleOnly,
  onChangeInterest,
  onResetFilters,
  onToggleAllCities,
  onOpenCityModal,
  onSelectEvent,
}: UpcomingEventsProps) {
  const cityNameMap = Object.fromEntries(allCities.map((c) => [c.id, c.name]));

  return (
    <motion.section
      id="discover"
      aria-labelledby="discover-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#151F27] text-[#F1F2EC] border-b border-[#39464C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header & Functional City Selector */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-[#39464C] pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.1em] text-[#B8D96A]">
              DISCOVER EVENTS
            </p>
            <h2
              id="discover-heading"
              className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#F1F2EC]"
            >
              Upcoming events
            </h2>
            {isSampleOnly && (
              <p className="mt-1.5 text-xs text-[#A4B2B6]">
                Showing sample demonstration listings (not yet live published events).
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <button
              type="button"
              onClick={onOpenCityModal}
              aria-label={`Select city, currently ${selectedCity.name}`}
              className="inline-flex h-10 items-center gap-2 border border-[#39464C] bg-[#293941] px-4 text-sm font-medium text-[#F1F2EC] transition-colors hover:border-[#B8D96A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8D96A]"
            >
              <span>{selectedCity.name}</span>
              <ChevronDown className="h-4 w-4 text-[#A4B2B6]" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => onToggleAllCities(false)}
                className={`border-b pb-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !showAllCities
                    ? 'border-[#B8D96A] font-medium text-[#F1F2EC]'
                    : 'border-transparent text-[#A4B2B6] hover:text-[#F1F2EC]'
                }`}
              >
                {selectedCity.name}
              </button>
              <button
                type="button"
                onClick={() => onToggleAllCities(true)}
                className={`border-b pb-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showAllCities
                    ? 'border-[#B8D96A] font-medium text-[#F1F2EC]'
                    : 'border-transparent text-[#A4B2B6] hover:text-[#F1F2EC]'
                }`}
              >
                All cities
              </button>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter events by category"
          className="no-scrollbar flex items-center justify-between gap-6 overflow-x-auto border-b border-[#39464C] py-3.5 text-xs sm:text-sm"
        >
          <div className="flex items-center gap-6">
            {FILTER_CATEGORIES.map((label) => {
              const active = activeInterest === label;
              return (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeInterest(label)}
                  className={`whitespace-nowrap shrink-0 border-b pb-0.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D96A] ${
                    active
                      ? 'border-[#B8D96A] font-medium text-[#B8D96A]'
                      : 'border-transparent text-[#A4B2B6] hover:text-[#F1F2EC]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline text-xs text-[#A4B2B6] tabular-nums whitespace-nowrap shrink-0">
            {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
          </span>
        </div>

        {/* Desktop Column Labels */}
        {filteredEvents.length > 0 && (
          <div
            aria-hidden="true"
            className="hidden md:grid md:grid-cols-[72px_minmax(0,2fr)_minmax(0,1.2fr)_110px_112px] items-center gap-5 border-b border-[#39464C] py-2.5 text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]"
          >
            <span />
            <span>EVENT &amp; CATEGORY</span>
            <span>ORGANIZER</span>
            <span>CITY</span>
            <span className="text-right">DATE</span>
          </div>
        )}

        {/* Compact Well-Spaced Events List */}
        <AnimatePresence mode="wait">
          {filteredEvents.length > 0 ? (
            <motion.ul
              key={`${selectedCity.id}-${activeInterest}-${showAllCities}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="divide-y divide-[#39464C] border-b border-[#39464C]"
            >
              {filteredEvents.map((ev) => {
                const cityName = cityNameMap[ev.cityId] ?? selectedCity.name;
                return (
                  <li key={ev.id}>
                    <button
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      className="group grid w-full grid-cols-[60px_1fr] md:grid-cols-[72px_minmax(0,2fr)_minmax(0,1.2fr)_110px_112px] items-center gap-4 md:gap-5 py-4 text-left transition-colors duration-150 hover:bg-[#293941] px-2 -mx-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B8D96A]"
                    >
                      {/* Small Thumbnail */}
                      <div className="relative h-11 w-[60px] md:h-12 md:w-[72px] shrink-0 overflow-hidden border border-[#39464C] bg-[#293941]">
                        <EditorialImage
                          src={ev.image}
                          alt={ev.imageAlt}
                          fallbackLabel={ev.category}
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      {/* Title & Category */}
                      <div className="min-w-0">
                        <h3 className="truncate text-sm sm:text-[15px] font-medium text-[#F1F2EC] transition-colors group-hover:text-[#B8D96A]">
                          {ev.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#A4B2B6] truncate">
                          {ev.category}
                        </p>
                        {/* Compact mobile metadata */}
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#A4B2B6] md:hidden tabular-nums">
                          <span className="text-[#F1F2EC]">{cityName}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ev.displayDate}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{ev.organizer}</span>
                        </p>
                      </div>

                      {/* Desktop Organizer */}
                      <span className="hidden md:block truncate text-xs text-[#A4B2B6]">
                        {ev.organizer}
                      </span>

                      {/* Desktop City */}
                      <span className="hidden md:block truncate text-xs font-medium text-[#F1F2EC]">
                        {cityName}
                      </span>

                      {/* Desktop Date */}
                      <span className="hidden md:block text-right text-xs text-[#A4B2B6] tabular-nums whitespace-nowrap">
                        {ev.displayDate}
                      </span>
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="border-b border-[#39464C] bg-[#293941]/40 px-6 py-14"
            >
              <p className="text-base font-medium text-[#F1F2EC]">
                No matching events found.
              </p>
              <p className="mt-1.5 text-sm text-[#A4B2B6]">
                {activeInterest !== 'All' && !showAllCities
                  ? `No ${activeInterest.toLowerCase()} are listed in ${selectedCity.name} right now.`
                  : `No events match the current filter selection.`}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                {!showAllCities && activeInterest !== 'All' && (
                  <button
                    type="button"
                    onClick={() => onToggleAllCities(true)}
                    className="inline-flex h-9 items-center bg-[#B8D96A] px-4 text-xs font-semibold text-[#151F27] hover:bg-[#a9ca5c] cursor-pointer"
                  >
                    See {activeInterest} in all cities
                  </button>
                )}
                {activeInterest !== 'All' && (
                  <button
                    type="button"
                    onClick={() => onChangeInterest('All')}
                    className="inline-flex h-9 items-center border border-[#39464C] px-4 text-xs font-medium text-[#F1F2EC] hover:border-[#B8D96A] cursor-pointer"
                  >
                    All categories in {selectedCity.name}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="text-xs text-[#A4B2B6] underline underline-offset-4 hover:text-[#F1F2EC] cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
