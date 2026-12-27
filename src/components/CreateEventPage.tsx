import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, ImagePlus, X } from 'lucide-react';
import { CATEGORIES, CITIES, type EventCategory } from '../data/events';
import {
  formatDisplayDate,
  formatTime12h,
  type EventFormat,
  type OrganizerEventRecord,
} from '../data/organizerSample';

interface CreateEventPageProps {
  initialRecord: OrganizerEventRecord | null;
  defaultCityId: string;
  onSave: (record: OrganizerEventRecord) => void;
  onBackToDashboard: () => void;
  onCreateAnother: () => void;
}

type FieldErrors = Partial<
  Record<
    | 'title'
    | 'category'
    | 'description'
    | 'coverImage'
    | 'dateISO'
    | 'endDateISO'
    | 'startTime'
    | 'cityId'
    | 'venue'
    | 'registrationUrl'
    | 'registrationDeadlineISO'
    | 'eligibility',
    string
  >
>;

const FORMAT_OPTIONS: EventFormat[] = ['Offline', 'Online', 'Hybrid'];
const MAX_COVER_BYTES = 5 * 1024 * 1024;

function extractStartTime(record: OrganizerEventRecord | null): string {
  if (!record) return '10:00';
  if (record.startTime) return record.startTime;
  const match = record.timeRange.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return '';
  let hour = Number(match[1]);
  const minutes = match[2];
  const period = match[3].toUpperCase();
  if (period === 'PM' && hour < 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  return `${String(hour).padStart(2, '0')}:${minutes}`;
}

export function CreateEventPage({
  initialRecord,
  defaultCityId,
  onSave,
  onBackToDashboard,
  onCreateAnother,
}: CreateEventPageProps) {
  const isEditing = Boolean(initialRecord);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState(initialRecord?.title ?? '');
  const [category, setCategory] = useState<EventCategory>(
    initialRecord?.category ?? 'Hackathons'
  );
  const [description, setDescription] = useState(initialRecord?.description ?? '');
  const [coverImageUrl, setCoverImageUrl] = useState<string>(
    initialRecord?.coverImageUrl ?? ''
  );
  const [coverImageName, setCoverImageName] = useState<string>('');

  const [dateISO, setDateISO] = useState(initialRecord?.dateISO ?? '');
  const [endDateISO, setEndDateISO] = useState(initialRecord?.endDateISO ?? '');
  const [startTime, setStartTime] = useState(() => extractStartTime(initialRecord));
  const [cityId, setCityId] = useState(initialRecord?.cityId ?? defaultCityId);
  const [venue, setVenue] = useState(initialRecord?.venue ?? '');
  const [eventFormat, setEventFormat] = useState<EventFormat>(
    initialRecord?.eventFormat ?? 'Offline'
  );

  const [registrationUrl, setRegistrationUrl] = useState(
    initialRecord?.registrationUrl ?? ''
  );
  const [registrationDeadlineISO, setRegistrationDeadlineISO] = useState(
    initialRecord?.registrationDeadlineISO ?? ''
  );
  const [eligibility, setEligibility] = useState(initialRecord?.eligibility ?? '');
  const [teamSize, setTeamSize] = useState(initialRecord?.teamSize ?? '');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formBannerError, setFormBannerError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<OrganizerEventRecord | null>(
    null
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [initialRecord?.id, submittedRecord]);

  const clearError = (key: keyof FieldErrors) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (formBannerError) setFormBannerError(null);
  };

  const handleCoverChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        coverImage: 'Select a valid image file (PNG, JPG, or WebP).',
      }));
      e.target.value = '';
      return;
    }

    if (file.size > MAX_COVER_BYTES) {
      setErrors((prev) => ({
        ...prev,
        coverImage: 'Image must be 5 MB or smaller.',
      }));
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverImageUrl(reader.result);
        setCoverImageName(file.name);
        clearError('coverImage');
      }
    };
    reader.readAsDataURL(file);
  };

  const removeCoverImage = () => {
    setCoverImageUrl('');
    setCoverImageName('');
    clearError('coverImage');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validate = (mode: 'Draft' | 'Pending Review'): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      next.title = 'Enter an event title.';
    }

    if (mode === 'Draft') {
      if (registrationUrl.trim() && !/^https?:\/\//i.test(registrationUrl.trim())) {
        next.registrationUrl = 'URL must start with https:// or http://.';
      }
      if (dateISO && endDateISO && endDateISO < dateISO) {
        next.endDateISO = 'End date cannot be earlier than the start date.';
      }
      return next;
    }

    if (!category) {
      next.category = 'Choose an event category.';
    }
    if (!description.trim()) {
      next.description = 'Add a short description of what attendees can expect.';
    } else if (description.trim().length < 20) {
      next.description = 'Write at least 20 characters so students have useful context.';
    }

    if (!dateISO) {
      next.dateISO = 'Select a start date.';
    }
    if (endDateISO && dateISO && endDateISO < dateISO) {
      next.endDateISO = 'End date cannot be earlier than the start date.';
    }
    if (!startTime) {
      next.startTime = 'Select a start time.';
    }
    if (!cityId) {
      next.cityId = 'Select a city.';
    }
    if ((eventFormat === 'Offline' || eventFormat === 'Hybrid') && !venue.trim()) {
      next.venue = 'Enter the venue name for in-person or hybrid events.';
    }

    const trimmedUrl = registrationUrl.trim();
    if (!trimmedUrl) {
      next.registrationUrl = 'Provide an external registration URL (e.g., Unstop, Devfolio, or Google Forms).';
    } else if (!/^https?:\/\/.+\..+/i.test(trimmedUrl)) {
      next.registrationUrl = 'Enter a valid URL starting with https:// or http://.';
    }

    if (!registrationDeadlineISO) {
      next.registrationDeadlineISO = 'Select a registration deadline date.';
    } else if (dateISO) {
      const latestEventDate = endDateISO && endDateISO >= dateISO ? endDateISO : dateISO;
      if (registrationDeadlineISO > latestEventDate) {
        next.registrationDeadlineISO = 'Deadline cannot be after the event date.';
      }
    }

    if (!eligibility.trim()) {
      next.eligibility = 'Specify who is eligible to participate.';
    }

    return next;
  };

  const buildRecord = (status: 'Draft' | 'Pending Review'): OrganizerEventRecord => {
    const trimmedVenue = venue.trim();
    const formattedDate = dateISO
      ? endDateISO && endDateISO !== dateISO
        ? `${formatDisplayDate(dateISO)} – ${formatDisplayDate(endDateISO)}`
        : formatDisplayDate(dateISO)
      : 'Date to be announced';

    const formattedDeadline = registrationDeadlineISO
      ? `${formatDisplayDate(registrationDeadlineISO)}, 11:59 PM IST`
      : initialRecord?.registrationDeadline || 'To be announced';

    return {
      id: initialRecord?.id ?? `org-ev-${Date.now()}`,
      publicEventId: status === 'Pending Review' ? undefined : initialRecord?.publicEventId,
      title: title.trim(),
      category,
      cityId,
      dateISO: dateISO || initialRecord?.dateISO || '2027-03-15',
      endDateISO: endDateISO || undefined,
      startTime: startTime || undefined,
      eventFormat,
      displayDate: formattedDate,
      timeRange: startTime
        ? formatTime12h(startTime)
        : initialRecord?.timeRange || 'Time to be announced',
      venue:
        trimmedVenue || (eventFormat === 'Online' ? 'Online event' : 'Venue to be announced'),
      description: description.trim(),
      eligibility: eligibility.trim(),
      participation: teamSize.trim()
        ? `${eventFormat} format · Team size: ${teamSize.trim()}`
        : `${eventFormat} format`,
      teamSize: teamSize.trim() || undefined,
      registrationDeadline: formattedDeadline,
      registrationDeadlineISO: registrationDeadlineISO || undefined,
      registrationUrl: registrationUrl.trim(),
      coverImageUrl: coverImageUrl || undefined,
      isFree: initialRecord?.isFree ?? true,
      admission: initialRecord?.admission ?? 'See registration page',
      status,
      reviewNote: status === 'Pending Review' ? undefined : initialRecord?.reviewNote,
      updatedAtLabel: 'Just now',
      isSample: true,
    };
  };

  const handleAction = (mode: 'Draft' | 'Pending Review') => {
    const nextErrors = validate(mode);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFormBannerError(
        mode === 'Draft'
          ? 'Fix the highlighted field before saving your draft.'
          : 'Complete the required fields highlighted below before submitting for review.'
      );
      return;
    }

    setErrors({});
    setFormBannerError(null);
    const saved = buildRecord(mode);
    onSave(saved);
    setSubmittedRecord(saved);
  };

  const onFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleAction('Pending Review');
  };

  const resetForNew = () => {
    setSubmittedRecord(null);
    setTitle('');
    setCategory('Hackathons');
    setDescription('');
    setCoverImageUrl('');
    setCoverImageName('');
    setDateISO('');
    setEndDateISO('');
    setStartTime('10:00');
    setCityId(defaultCityId);
    setVenue('');
    setEventFormat('Offline');
    setRegistrationUrl('');
    setRegistrationDeadlineISO('');
    setEligibility('');
    setTeamSize('');
    setErrors({});
    setFormBannerError(null);
    onCreateAnother();
  };

  const inputClass = (hasError?: boolean) =>
    `mt-1.5 w-full border ${
      hasError ? 'border-[#E08B7A]' : 'border-[#39464C]'
    } bg-[#293941]/45 px-3.5 py-2.5 text-sm text-[#F1F2EC] placeholder:text-[#A4B2B6]/60 focus:border-[#B8D96A] focus:outline-none transition-colors`;

  const labelClass = 'block text-xs font-medium text-[#F1F2EC]';
  const hintClass = 'mt-1 text-[11px] text-[#A4B2B6]';
  const errorClass = 'mt-1.5 text-xs text-[#E08B7A]';

  const getCityName = (id: string) => CITIES.find((c) => c.id === id)?.name ?? id;

  return (
    <div className="min-h-screen bg-[#151F27] text-[#F1F2EC] flex flex-col">
      {/* Minimal Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#39464C] bg-[#151F27]">
        <div className="mx-auto flex h-16 max-w-[780px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 text-sm text-[#A4B2B6] transition-colors hover:text-[#F1F2EC] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8D96A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to dashboard</span>
          </button>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline font-semibold tracking-[-0.015em] text-[#F1F2EC]">
              What&apos;s Happening?
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#39464C]">
              /
            </span>
            <span className="text-[#A4B2B6]">
              {isEditing ? 'Edit Event' : 'Create Event'}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[780px] flex-1 px-5 sm:px-8 py-12 sm:py-16">
        {submittedRecord ? (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-live="polite"
            className="space-y-8"
          >
            <div className="border-b border-[#39464C] pb-8">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#B8D96A]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {submittedRecord.status === 'Pending Review'
                    ? 'SUBMITTED · PENDING REVIEW'
                    : 'SAVED AS DRAFT'}
                </span>
              </div>

              <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F1F2EC]">
                {submittedRecord.status === 'Pending Review'
                  ? 'Event submitted for review'
                  : 'Draft saved locally'}
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A4B2B6]">
                {submittedRecord.status === 'Pending Review'
                  ? 'Your event is now marked Pending Review. It is not published yet and will appear publicly only after admin approval.'
                  : 'Your draft is saved in this preview session. Complete the required fields and submit for review whenever you are ready.'}
              </p>
            </div>

            <dl className="divide-y divide-[#39464C] border-b border-[#39464C] text-sm">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#A4B2B6]">Event title</dt>
                <dd className="sm:col-span-2 font-medium text-[#F1F2EC]">
                  {submittedRecord.title}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#A4B2B6]">Status</dt>
                <dd
                  className={`sm:col-span-2 font-medium ${
                    submittedRecord.status === 'Pending Review'
                      ? 'text-[#F1F2EC]'
                      : 'text-[#A4B2B6]'
                  }`}
                >
                  {submittedRecord.status}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#A4B2B6]">Schedule</dt>
                <dd className="sm:col-span-2 text-[#F1F2EC] tabular-nums">
                  {submittedRecord.displayDate}
                  {submittedRecord.startTime
                    ? ` · ${formatTime12h(submittedRecord.startTime)}`
                    : ''}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#A4B2B6]">Location</dt>
                <dd className="sm:col-span-2 text-[#F1F2EC]">
                  {getCityName(submittedRecord.cityId)}
                  {submittedRecord.eventFormat ? ` · ${submittedRecord.eventFormat}` : ''}
                  {submittedRecord.venue ? ` — ${submittedRecord.venue}` : ''}
                </dd>
              </div>
              {submittedRecord.registrationDeadlineISO && (
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-[#A4B2B6]">Registration deadline</dt>
                  <dd className="sm:col-span-2 text-[#F1F2EC] tabular-nums">
                    {submittedRecord.registrationDeadline}
                  </dd>
                </div>
              )}
            </dl>

            <p className="text-xs leading-relaxed text-[#A4B2B6]">
              Frontend preview only: this submission is stored in browser memory. Backend
              validation and real review workflows will be connected later.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex h-11 items-center bg-[#B8D96A] px-5 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] cursor-pointer"
              >
                Back to Organizer Dashboard
              </button>
              {submittedRecord.status === 'Draft' && (
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="inline-flex h-11 items-center border border-[#39464C] bg-[#293941] px-5 text-sm font-medium text-[#F1F2EC] transition-colors hover:border-[#B8D96A] cursor-pointer"
                >
                  Continue editing
                </button>
              )}
              <button
                type="button"
                onClick={resetForNew}
                className="inline-flex h-11 items-center border border-[#39464C] px-5 text-sm font-medium text-[#A4B2B6] transition-colors hover:border-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
              >
                Create another event
              </button>
            </div>
          </motion.section>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Page Heading */}
            <div className="border-b border-[#39464C] pb-7">
              <p className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]">
                {isEditing ? 'EDIT SUBMISSION' : 'SUBMIT AN EVENT'}
              </p>
              <h1 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F1F2EC]">
                {isEditing ? initialRecord?.title || 'Edit event' : 'Create Event'}
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A4B2B6]">
                Fields marked with <span className="text-[#B8D96A]">*</span> are required to
                submit for review. Submitted listings enter Pending Review before publication.
              </p>
              {initialRecord?.reviewNote && (
                <p className="mt-3 border-l-2 border-[#E08B7A] pl-3 text-xs leading-relaxed text-[#E08B7A]">
                  Reviewer note: {initialRecord.reviewNote}
                </p>
              )}
            </div>

            {formBannerError && (
              <div
                role="alert"
                className="mt-6 border-l-2 border-[#E08B7A] pl-4 text-sm text-[#E08B7A]"
              >
                {formBannerError}
              </div>
            )}

            <form onSubmit={onFormSubmit} noValidate className="mt-9 space-y-12">
              {/* SECTION 1 — EVENT INFORMATION */}
              <section aria-labelledby="section-info" className="space-y-6">
                <h2
                  id="section-info"
                  className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]"
                >
                  SECTION 1 — EVENT INFORMATION
                </h2>

                <div>
                  <label htmlFor="ce-title" className={labelClass}>
                    Event title <span className="text-[#B8D96A]">*</span>
                  </label>
                  <input
                    id="ce-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      clearError('title');
                    }}
                    aria-invalid={Boolean(errors.title)}
                    placeholder="e.g. Central India Open-Source Sprint"
                    className={inputClass(Boolean(errors.title))}
                  />
                  {errors.title && <p className={errorClass}>{errors.title}</p>}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ce-category" className={labelClass}>
                      Category <span className="text-[#B8D96A]">*</span>
                    </label>
                    <select
                      id="ce-category"
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value as EventCategory);
                        clearError('category');
                      }}
                      aria-invalid={Boolean(errors.category)}
                      className={inputClass(Boolean(errors.category))}
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.name} value={cat.name} className="bg-[#151F27]">
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    {errors.category && <p className={errorClass}>{errors.category}</p>}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor="ce-description" className={labelClass}>
                      Short description <span className="text-[#B8D96A]">*</span>
                    </label>
                    <span className="text-[11px] text-[#A4B2B6] tabular-nums">
                      {description.length}/500
                    </span>
                  </div>
                  <textarea
                    id="ce-description"
                    rows={4}
                    maxLength={500}
                    required
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      clearError('description');
                    }}
                    aria-invalid={Boolean(errors.description)}
                    placeholder="Describe what attendees will learn, build, or take away."
                    className={`${inputClass(Boolean(errors.description))} resize-y`}
                  />
                  {errors.description ? (
                    <p className={errorClass}>{errors.description}</p>
                  ) : (
                    <p className={hintClass}>Keep it clear and factual (2–4 sentences).</p>
                  )}
                </div>

                <div>
                  <span className={labelClass}>
                    Event cover image{' '}
                    <span className="font-normal text-[#A4B2B6]">(optional)</span>
                  </span>

                  <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
                    {coverImageUrl ? (
                      <div className="relative h-20 w-32 shrink-0 overflow-hidden border border-[#39464C] bg-[#293941]">
                        <img
                          src={coverImageUrl}
                          alt="Selected cover preview"
                          className="h-full w-full object-cover object-center"
                        />
                        <button
                          type="button"
                          onClick={removeCoverImage}
                          aria-label="Remove cover image"
                          className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center bg-[#151F27]/90 text-[#F1F2EC] hover:text-[#B8D96A] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : null}

                    <div className="flex flex-col items-start gap-1.5">
                      <input
                        ref={fileInputRef}
                        id="ce-cover"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleCoverChange}
                        className="sr-only"
                      />
                      <label
                        htmlFor="ce-cover"
                        className="inline-flex h-10 items-center gap-2 border border-[#39464C] bg-[#293941] px-4 text-xs font-medium text-[#F1F2EC] transition-colors hover:border-[#B8D96A] cursor-pointer"
                      >
                        <ImagePlus className="h-3.5 w-3.5 text-[#B8D96A]" aria-hidden="true" />
                        <span>{coverImageUrl ? 'Replace image' : 'Choose image'}</span>
                      </label>
                      <p className={hintClass}>
                        {coverImageName || 'PNG, JPG, or WebP up to 5 MB. Preview only.'}
                      </p>
                    </div>
                  </div>
                  {errors.coverImage && <p className={errorClass}>{errors.coverImage}</p>}
                </div>
              </section>

              {/* SECTION 2 — DATE & LOCATION */}
              <section
                aria-labelledby="section-location"
                className="space-y-6 border-t border-[#39464C] pt-10"
              >
                <h2
                  id="section-location"
                  className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]"
                >
                  SECTION 2 — DATE &amp; LOCATION
                </h2>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div>
                    <label htmlFor="ce-start-date" className={labelClass}>
                      Start date <span className="text-[#B8D96A]">*</span>
                    </label>
                    <input
                      id="ce-start-date"
                      type="date"
                      required
                      value={dateISO}
                      onChange={(e) => {
                        setDateISO(e.target.value);
                        clearError('dateISO');
                        clearError('endDateISO');
                      }}
                      aria-invalid={Boolean(errors.dateISO)}
                      className={`${inputClass(Boolean(errors.dateISO))} tabular-nums`}
                    />
                    {errors.dateISO && <p className={errorClass}>{errors.dateISO}</p>}
                  </div>

                  <div>
                    <label htmlFor="ce-end-date" className={labelClass}>
                      End date{' '}
                      <span className="font-normal text-[#A4B2B6]">(optional)</span>
                    </label>
                    <input
                      id="ce-end-date"
                      type="date"
                      value={endDateISO}
                      min={dateISO || undefined}
                      onChange={(e) => {
                        setEndDateISO(e.target.value);
                        clearError('endDateISO');
                      }}
                      aria-invalid={Boolean(errors.endDateISO)}
                      className={`${inputClass(Boolean(errors.endDateISO))} tabular-nums`}
                    />
                    {errors.endDateISO && <p className={errorClass}>{errors.endDateISO}</p>}
                  </div>

                  <div>
                    <label htmlFor="ce-start-time" className={labelClass}>
                      Start time <span className="text-[#B8D96A]">*</span>
                    </label>
                    <input
                      id="ce-start-time"
                      type="time"
                      required
                      value={startTime}
                      onChange={(e) => {
                        setStartTime(e.target.value);
                        clearError('startTime');
                      }}
                      aria-invalid={Boolean(errors.startTime)}
                      className={`${inputClass(Boolean(errors.startTime))} tabular-nums`}
                    />
                    {errors.startTime && <p className={errorClass}>{errors.startTime}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ce-city" className={labelClass}>
                      City <span className="text-[#B8D96A]">*</span>
                    </label>
                    <select
                      id="ce-city"
                      value={cityId}
                      onChange={(e) => {
                        setCityId(e.target.value);
                        clearError('cityId');
                      }}
                      aria-invalid={Boolean(errors.cityId)}
                      className={inputClass(Boolean(errors.cityId))}
                    >
                      {CITIES.map((city) => (
                        <option key={city.id} value={city.id} className="bg-[#151F27]">
                          {city.name}, {city.state}
                        </option>
                      ))}
                    </select>
                    {errors.cityId && <p className={errorClass}>{errors.cityId}</p>}
                  </div>

                  <div>
                    <span className={labelClass}>
                      Format <span className="text-[#B8D96A]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Event format"
                      className="mt-1.5 grid grid-cols-3 border border-[#39464C] divide-x divide-[#39464C]"
                    >
                      {FORMAT_OPTIONS.map((option) => {
                        const selected = eventFormat === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setEventFormat(option);
                              clearError('venue');
                            }}
                            className={`h-[42px] text-xs font-medium transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#B8D96A] text-[#151F27] font-semibold'
                                : 'bg-[#293941]/45 text-[#A4B2B6] hover:text-[#F1F2EC]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="ce-venue" className={labelClass}>
                    Venue name{' '}
                    {eventFormat === 'Online' ? (
                      <span className="font-normal text-[#A4B2B6]">(optional)</span>
                    ) : (
                      <span className="text-[#B8D96A]">*</span>
                    )}
                  </label>
                  <input
                    id="ce-venue"
                    type="text"
                    value={venue}
                    onChange={(e) => {
                      setVenue(e.target.value);
                      clearError('venue');
                    }}
                    aria-invalid={Boolean(errors.venue)}
                    placeholder={
                      eventFormat === 'Online'
                        ? 'e.g. Zoom / Google Meet (shared after registration)'
                        : 'e.g. VNIT Innovation Hall, South Ambazari Road'
                    }
                    className={inputClass(Boolean(errors.venue))}
                  />
                  {errors.venue && <p className={errorClass}>{errors.venue}</p>}
                </div>
              </section>

              {/* SECTION 3 — REGISTRATION */}
              <section
                aria-labelledby="section-registration"
                className="space-y-6 border-t border-[#39464C] pt-10"
              >
                <h2
                  id="section-registration"
                  className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]"
                >
                  SECTION 3 — REGISTRATION
                </h2>

                <div>
                  <label htmlFor="ce-url" className={labelClass}>
                    External registration URL <span className="text-[#B8D96A]">*</span>
                  </label>
                  <input
                    id="ce-url"
                    type="url"
                    required
                    value={registrationUrl}
                    onChange={(e) => {
                      setRegistrationUrl(e.target.value);
                      clearError('registrationUrl');
                    }}
                    aria-invalid={Boolean(errors.registrationUrl)}
                    placeholder="https://unstop.com/... or Google Forms / Devfolio link"
                    className={inputClass(Boolean(errors.registrationUrl))}
                  />
                  {errors.registrationUrl ? (
                    <p className={errorClass}>{errors.registrationUrl}</p>
                  ) : (
                    <p className={hintClass}>
                      Direct link to Google Forms, Unstop, Devfolio, or your club&apos;s page.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ce-deadline" className={labelClass}>
                      Registration deadline <span className="text-[#B8D96A]">*</span>
                    </label>
                    <input
                      id="ce-deadline"
                      type="date"
                      required
                      value={registrationDeadlineISO}
                      max={endDateISO || dateISO || undefined}
                      onChange={(e) => {
                        setRegistrationDeadlineISO(e.target.value);
                        clearError('registrationDeadlineISO');
                      }}
                      aria-invalid={Boolean(errors.registrationDeadlineISO)}
                      className={`${inputClass(Boolean(errors.registrationDeadlineISO))} tabular-nums`}
                    />
                    {errors.registrationDeadlineISO && (
                      <p className={errorClass}>{errors.registrationDeadlineISO}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="ce-team-size" className={labelClass}>
                      Team size{' '}
                      <span className="font-normal text-[#A4B2B6]">(optional)</span>
                    </label>
                    <input
                      id="ce-team-size"
                      type="text"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      placeholder="e.g. 2–4 members or Individual"
                      className={inputClass()}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ce-eligibility" className={labelClass}>
                    Eligibility <span className="text-[#B8D96A]">*</span>
                  </label>
                  <input
                    id="ce-eligibility"
                    type="text"
                    required
                    value={eligibility}
                    onChange={(e) => {
                      setEligibility(e.target.value);
                      clearError('eligibility');
                    }}
                    aria-invalid={Boolean(errors.eligibility)}
                    placeholder="e.g. Open to all undergraduate and diploma students"
                    className={inputClass(Boolean(errors.eligibility))}
                  />
                  {errors.eligibility && <p className={errorClass}>{errors.eligibility}</p>}
                </div>
              </section>

              {/* Actions Bar */}
              <div className="border-t border-[#39464C] pt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-[#A4B2B6] max-w-sm">
                  Preview mode: submissions stay local and enter Pending Review. Admin approval
                  and verification run server-side later.
                </p>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleAction('Draft')}
                    className="inline-flex h-11 items-center border border-[#39464C] bg-[#293941] px-5 text-sm font-medium text-[#F1F2EC] transition-colors hover:border-[#B8D96A] cursor-pointer"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center bg-[#B8D96A] px-6 text-sm font-semibold text-[#151F27] transition-colors hover:bg-[#a9ca5c] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8D96A]"
                  >
                    Submit for Review
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#39464C] bg-[#151F27] text-[#A4B2B6]">
        <div className="mx-auto flex max-w-[780px] items-center justify-between px-5 sm:px-8 py-6 text-xs">
          <span>What&apos;s Happening?</span>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
          >
            Back to dashboard
          </button>
        </div>
      </footer>
    </div>
  );
}
