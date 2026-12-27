import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { CityInfo } from '../data/events';

interface NavbarProps {
  selectedCity: CityInfo;
  onOpenCityModal: () => void;
  onOpenSubmitModal: () => void;
  onOpenSignInModal: () => void;
}

export function Navbar({
  selectedCity,
  onOpenCityModal,
  onOpenSubmitModal,
  onOpenSignInModal,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-250 ${
        solid
          ? 'border-b border-[#39464C] bg-[#151F27]/95 backdrop-blur-sm'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className="text-base font-semibold tracking-[-0.02em] text-[#F1F2EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D96A]"
        >
          What&apos;s Happening?
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-[#F1F2EC]/82"
        >
          <a
            href="#discover"
            className="transition-colors hover:text-[#F1F2EC] whitespace-nowrap shrink-0"
          >
            Discover
          </a>
          <a
            href="#interests"
            className="transition-colors hover:text-[#F1F2EC] whitespace-nowrap shrink-0"
          >
            Interests
          </a>
          <button
            type="button"
            onClick={onOpenSubmitModal}
            className="transition-colors hover:text-[#F1F2EC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Submit Event
          </button>

          <span aria-hidden="true" className="h-3.5 w-px bg-[#F1F2EC]/25" />

          <button
            type="button"
            onClick={onOpenCityModal}
            aria-label={`Change city, currently ${selectedCity.name}`}
            className="border-b border-[#B8D96A] pb-0.5 font-medium text-[#F1F2EC] transition-colors hover:text-[#B8D96A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {selectedCity.name}
          </button>

          <button
            type="button"
            onClick={onOpenSignInModal}
            className="transition-colors hover:text-[#F1F2EC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign in
          </button>
        </nav>

        <div className="flex md:hidden items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenCityModal}
            className="border-b border-[#B8D96A] pb-0.5 text-xs font-medium text-[#F1F2EC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {selectedCity.name}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center text-[#F1F2EC] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="md:hidden border-t border-[#39464C] bg-[#151F27] px-5 py-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#39464C]">
              <a
                href="#discover"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#F1F2EC]"
              >
                Discover
              </a>
              <a
                href="#interests"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#F1F2EC]"
              >
                Interests
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSubmitModal();
                }}
                className="py-3 text-left text-base font-medium text-[#F1F2EC] cursor-pointer"
              >
                Submit Event
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCityModal();
                }}
                className="py-3 text-left text-base font-medium text-[#B8D96A] cursor-pointer"
              >
                City: {selectedCity.name}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSignInModal();
                }}
                className="py-3 text-left text-base font-normal text-[#A4B2B6] cursor-pointer"
              >
                Sign in
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
