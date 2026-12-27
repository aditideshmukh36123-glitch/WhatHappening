import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/events';
import { EditorialImage } from './EditorialImage';

interface HeroProps {
  onExploreEvents: () => void;
}

export function Hero({ onExploreEvents }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle hero image scroll movement (compositor-only transform)
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden border-b border-[#39464C] bg-[#151F27]"
    >
      {/* Full-screen edge-to-edge background photograph */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.05, opacity: 0.9 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <EditorialImage
          src={HERO_IMAGE}
          alt="Indian college students collaborating over laptops and diagrams during an evening university hackathon"
          fallbackLabel="What's Happening?"
          priority
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Subtle flat dark overlay (zero gradients) */}
      <div aria-hidden="true" className="absolute inset-0 z-10 bg-[#151F27]/56" />

      {/* Direct editorial typography over the image */}
      <div className="relative z-20 mx-auto w-full max-w-[1240px] px-5 sm:px-8 pb-14 sm:pb-20 pt-28">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[1.02] tracking-[-0.032em] text-[#F1F2EC] text-balance"
        >
          There&apos;s more happening around you.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-base sm:text-lg font-normal text-[#F1F2EC]/88"
        >
          Discover events. Meet people. Build something.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9"
        >
          <button
            type="button"
            onClick={onExploreEvents}
            className="group inline-flex h-12 items-center gap-2.5 bg-[#B8D96A] px-7 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8D96A]"
          >
            <span>Explore Events</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
