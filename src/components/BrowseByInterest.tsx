import { motion } from 'framer-motion';
import type { InterestFilter } from './UpcomingEvents';

interface BrowseByInterestProps {
  activeInterest: InterestFilter;
  interestCounts: Record<Exclude<InterestFilter, 'All'>, number>;
  onSelectInterest: (interest: InterestFilter) => void;
}

const INTERESTS: Exclude<InterestFilter, 'All'>[] = [
  'Hackathons',
  'Workshops',
  'Competitions',
  'Meetups',
  'Seminars',
  'Tech Events',
];

export function BrowseByInterest({
  activeInterest,
  interestCounts,
  onSelectInterest,
}: BrowseByInterestProps) {
  return (
    <motion.section
      id="interests"
      aria-labelledby="interests-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#293941] text-[#F1F2EC] border-b border-[#39464C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.1em] text-[#B8D96A]">
              BROWSE BY INTEREST
            </p>
            <h2
              id="interests-heading"
              className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#F1F2EC]"
            >
              Find what fits you.
            </h2>
          </div>

          <nav
            aria-label="Browse by interest"
            className="lg:col-span-8 flex flex-wrap items-baseline gap-x-8 sm:gap-x-10 gap-y-5"
          >
            {INTERESTS.map((label) => {
              const active = activeInterest === label;
              const count = interestCounts[label] ?? 0;

              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => onSelectInterest(label)}
                  className={`inline-flex items-baseline gap-2 border-b pb-1 text-2xl sm:text-3xl lg:text-[2.1rem] tracking-[-0.025em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D96A] ${
                    active
                      ? 'border-[#B8D96A] font-semibold text-[#B8D96A]'
                      : 'border-transparent font-medium text-[#F1F2EC] hover:border-[#F1F2EC]/40 hover:text-[#B8D96A]'
                  }`}
                >
                  <span>{label}</span>
                  <span className="text-xs font-normal text-[#A4B2B6] tabular-nums">{count}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </motion.section>
  );
}
