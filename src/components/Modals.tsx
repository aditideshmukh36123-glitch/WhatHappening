import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Search, X } from 'lucide-react';
import type { CityInfo } from '../data/events';

function useEscapeKey(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);
}

interface CitySelectorModalProps {
  isOpen: boolean;
  cities: CityInfo[];
  selectedCity: CityInfo;
  eventCountsByCity: Record<string, number>;
  onSelectCity: (cityId: string) => void;
  onClose: () => void;
}

export function CitySelectorModal({
  isOpen,
  cities,
  selectedCity,
  eventCountsByCity,
  onSelectCity,
  onClose,
}: CitySelectorModalProps) {
  const [search, setSearch] = useState('');
  useEscapeKey(isOpen, onClose);

  useEffect(() => {
    if (!isOpen) setSearch('');
  }, [isOpen]);

  const filteredCities = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return cities;
    return cities.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q)
    );
  }, [cities, search]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="city-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#151F27]/78"
          />

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden border border-[#39464C] bg-[#151F27] text-[#F1F2EC]"
          >
            <div className="flex items-center justify-between border-b border-[#39464C] px-6 py-4">
              <h2 id="city-modal-title" className="text-base font-semibold">
                Select city
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close city selector"
                className="inline-flex h-8 w-8 items-center justify-center text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[#39464C] bg-[#293941] px-6 py-3">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-0 h-4 w-4 text-[#A4B2B6]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={search}
                  autoFocus
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search city or state..."
                  className="h-9 w-full bg-transparent pl-7 pr-3 text-sm text-[#F1F2EC] placeholder:text-[#A4B2B6]/80 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-y-auto px-6 py-2">
              {filteredCities.length > 0 ? (
                <ul className="divide-y divide-[#39464C]">
                  {filteredCities.map((city) => {
                    const isSelected = city.id === selectedCity.id;
                    const count = eventCountsByCity[city.id] ?? 0;

                    return (
                      <li key={city.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectCity(city.id);
                            onClose();
                          }}
                          className="flex w-full items-center justify-between gap-4 py-3 text-left text-sm transition-colors hover:bg-[#293941] px-2 -mx-2 cursor-pointer"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className={
                                isSelected
                                  ? 'font-semibold text-[#B8D96A]'
                                  : 'font-normal text-[#F1F2EC]'
                              }
                            >
                              {city.name}
                            </span>
                            <span className="text-xs text-[#A4B2B6]">{city.state}</span>
                          </div>

                          <div className="flex items-center gap-2.5 text-xs text-[#A4B2B6] tabular-nums">
                            <span>{count}</span>
                            {isSelected && (
                              <Check className="h-4 w-4 text-[#B8D96A]" aria-hidden="true" />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="py-8 text-sm text-[#A4B2B6]">
                  No cities match &ldquo;{search}&rdquo;.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export interface InfoModalContent {
  title: string;
  body: string;
  showContactEmail?: boolean;
}

interface InfoModalProps {
  content: InfoModalContent | null;
  onClose: () => void;
}

const CONTACT_EMAIL = 'hello@whatshappening.in';

export function InfoModal({ content, onClose }: InfoModalProps) {
  const [copied, setCopied] = useState(false);
  useEscapeKey(Boolean(content), onClose);

  useEffect(() => {
    if (!content) setCopied(false);
  }, [content]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {content && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#151F27]/78"
          />

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-md border border-[#39464C] bg-[#151F27] p-6 sm:p-7 text-[#F1F2EC]"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="info-modal-title" className="text-base font-semibold">
                {content.title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="inline-flex h-8 w-8 items-center justify-center text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#A4B2B6]">{content.body}</p>

            {content.showContactEmail && (
              <div className="mt-5 flex items-center justify-between gap-3 border-y border-[#39464C] py-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm font-medium text-[#F1F2EC] underline underline-offset-4 truncate"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8D96A] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#F1F2EC]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-4">
              {content.showContactEmail && (
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-xs text-[#A4B2B6] hover:text-[#F1F2EC]"
                >
                  Send email
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 items-center bg-[#B8D96A] px-5 text-xs font-semibold text-[#151F27] hover:bg-[#a9ca5c] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
