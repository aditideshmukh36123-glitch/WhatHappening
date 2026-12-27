import { motion } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Pick your city to see upcoming student events near you.',
  },
  {
    number: '02',
    title: 'Explore',
    description: 'Filter by interest and scan dates, venues, and organizers.',
  },
  {
    number: '03',
    title: 'Participate',
    description: 'Show up, meet people from nearby campuses, and build.',
  },
];

export function HowItWorks() {
  return (
    <motion.section
      id="how-it-works"
      aria-labelledby="how-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#151F27] text-[#F1F2EC] border-b border-[#39464C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="border-b border-[#39464C] pb-6">
          <p className="text-xs font-medium tracking-[0.1em] text-[#B8D96A]">HOW IT WORKS</p>
          <h2
            id="how-heading"
            className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#F1F2EC]"
          >
            Simple from start to finish.
          </h2>
        </div>

        <ol className="divide-y divide-[#39464C] md:grid md:grid-cols-3 md:divide-y-0 md:gap-12 pt-8">
          {STEPS.map((step) => (
            <li key={step.number} className="py-6 first:pt-0 last:pb-0 md:py-0">
              <span className="text-xs font-medium text-[#B8D96A] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-[#F1F2EC]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#A4B2B6]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </motion.section>
  );
}
