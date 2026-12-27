import { motion } from 'framer-motion';

interface ForOrganizersProps {
  onOpenSubmitModal: () => void;
}

export function ForOrganizers({ onOpenSubmitModal }: ForOrganizersProps) {
  return (
    <motion.section
      id="organizers"
      aria-labelledby="organizers-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#293941] text-[#F1F2EC] border-b border-[#39464C] py-20 sm:py-24"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 sm:px-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.1em] text-[#B8D96A]">FOR ORGANIZERS</p>
          <h2
            id="organizers-heading"
            className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#F1F2EC]"
          >
            Run a college club or tech community?
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#A4B2B6]">
            Verified student clubs and organizers can list upcoming events for their city.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSubmitModal}
          className="inline-flex h-11 items-center self-start sm:self-auto bg-[#B8D96A] px-6 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8D96A]"
        >
          Open Organizer Dashboard
        </button>
      </div>
    </motion.section>
  );
}
