import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, FileText, Search } from 'lucide-react';
import { CITIES } from '../data/events';
import {
  buildInitialPublishedEvents,
  SAMPLE_ADMIN_SUBMISSIONS,
  SAMPLE_ORGANIZER_APPLICATIONS,
  type AdminEventSubmission,
  type AdminPublishedEvent,
  type ApprovalStatus,
  type OrganizerApplication,
  type OrganizerReviewStatus,
  type VerificationDocument,
} from '../data/adminSample';

interface AdminDashboardPageProps {
  onExit: () => void;
}

type SubmissionFilter = 'All' | ApprovalStatus;
type OrganizerFilter = 'All' | OrganizerReviewStatus;

function getCityName(cityId: string): string {
  return CITIES.find((c) => c.id === cityId)?.name ?? cityId;
}

function approvalColor(status: ApprovalStatus): string {
  switch (status) {
    case 'Approved':
      return 'text-[#B8D96A]';
    case 'Pending':
      return 'text-[#F1F2EC]';
    case 'Rejected':
      return 'text-[#E08B7A]';
  }
}

function organizerColor(status: OrganizerReviewStatus): string {
  switch (status) {
    case 'Verified':
      return 'text-[#B8D96A]';
    case 'Pending':
      return 'text-[#F1F2EC]';
    case 'Rejected':
      return 'text-[#E08B7A]';
  }
}

export function AdminDashboardPage({ onExit }: AdminDashboardPageProps) {
  const [submissions, setSubmissions] = useState<AdminEventSubmission[]>(
    () => SAMPLE_ADMIN_SUBMISSIONS
  );
  const [applications, setApplications] = useState<OrganizerApplication[]>(
    () => SAMPLE_ORGANIZER_APPLICATIONS
  );
  const [publishedEvents, setPublishedEvents] = useState<AdminPublishedEvent[]>(() =>
    buildInitialPublishedEvents()
  );

  // Filters
  const [submissionFilter, setSubmissionFilter] = useState<SubmissionFilter>('All');
  const [organizerFilter, setOrganizerFilter] = useState<OrganizerFilter>('All');
  const [publishedQuery, setPublishedQuery] = useState('');

  // Active review panels
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(
    SAMPLE_ADMIN_SUBMISSIONS[0]?.id ?? null
  );
  const [eventRejectOpen, setEventRejectOpen] = useState(false);
  const [eventRejectReason, setEventRejectReason] = useState('');
  const [eventRejectError, setEventRejectError] = useState<string | null>(null);

  const [selectedAppId, setSelectedAppId] = useState<string | null>(
    SAMPLE_ORGANIZER_APPLICATIONS[0]?.id ?? null
  );
  const [previewDoc, setPreviewDoc] = useState<VerificationDocument | null>(null);
  const [orgRejectOpen, setOrgRejectOpen] = useState(false);
  const [orgRejectReason, setOrgRejectReason] = useState('');
  const [orgRejectError, setOrgRejectError] = useState<string | null>(null);

  // Two-step remove confirm for published events (no window.confirm)
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  // Status banner
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const metrics = useMemo(() => {
    const totalPublished = publishedEvents.filter((e) => e.state === 'Published').length;
    const pendingSubmissions = submissions.filter((s) => s.status === 'Pending').length;
    const totalOrganizers = applications.filter((a) => a.status === 'Verified').length;
    const pendingVerifications = applications.filter((a) => a.status === 'Pending').length;
    return {
      totalPublished,
      pendingSubmissions,
      totalOrganizers,
      pendingVerifications,
    };
  }, [submissions, applications, publishedEvents]);

  const filteredSubmissions = useMemo(() => {
    if (submissionFilter === 'All') return submissions;
    return submissions.filter((s) => s.status === submissionFilter);
  }, [submissions, submissionFilter]);

  const filteredApplications = useMemo(() => {
    if (organizerFilter === 'All') return applications;
    return applications.filter((a) => a.status === organizerFilter);
  }, [applications, organizerFilter]);

  const filteredPublished = useMemo(() => {
    const q = publishedQuery.trim().toLowerCase();
    if (!q) return publishedEvents;
    return publishedEvents.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.organizer.toLowerCase().includes(q) ||
        getCityName(ev.cityId).toLowerCase().includes(q)
    );
  }, [publishedEvents, publishedQuery]);

  const toggleSubmissionReview = (id: string) => {
    if (selectedSubmissionId === id) {
      setSelectedSubmissionId(null);
    } else {
      setSelectedSubmissionId(id);
    }
    setEventRejectOpen(false);
    setEventRejectReason('');
    setEventRejectError(null);
  };

  const toggleAppReview = (id: string) => {
    if (selectedAppId === id) {
      setSelectedAppId(null);
    } else {
      setSelectedAppId(id);
    }
    setPreviewDoc(null);
    setOrgRejectOpen(false);
    setOrgRejectReason('');
    setOrgRejectError(null);
  };

  const handleApproveSubmission = (sub: AdminEventSubmission) => {
    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === sub.id
          ? { ...item, status: 'Approved', rejectionReason: undefined }
          : item
      )
    );
    setPublishedEvents((prev) => {
      if (prev.some((p) => p.id === sub.id)) {
        return prev.map((p) => (p.id === sub.id ? { ...p, state: 'Published' } : p));
      }
      return [
        {
          id: sub.id,
          title: sub.title,
          category: sub.category,
          organizer: sub.organizer,
          cityId: sub.cityId,
          displayDate: sub.displayDate,
          dateISO: sub.eventDateISO,
          venue: sub.venue,
          state: 'Published',
        },
        ...prev,
      ];
    });
    setEventRejectOpen(false);
    setEventRejectReason('');
    setEventRejectError(null);
    setFeedback(`Approved "${sub.title}" in preview mode and added to Published Events.`);
  };

  const handleConfirmRejectSubmission = (sub: AdminEventSubmission) => {
    const trimmed = eventRejectReason.trim();
    if (!trimmed) {
      setEventRejectError('A rejection reason is required before rejecting this event.');
      return;
    }
    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === sub.id
          ? { ...item, status: 'Rejected', rejectionReason: trimmed }
          : item
      )
    );
    setPublishedEvents((prev) => prev.filter((p) => p.id !== sub.id));
    setEventRejectOpen(false);
    setEventRejectReason('');
    setEventRejectError(null);
    setFeedback(`Rejected "${sub.title}" with feedback (preview only).`);
  };

  const handleVerifyOrganizer = (app: OrganizerApplication) => {
    setApplications((prev) =>
      prev.map((item) =>
        item.id === app.id
          ? { ...item, status: 'Verified', rejectionReason: undefined }
          : item
      )
    );
    setOrgRejectOpen(false);
    setOrgRejectReason('');
    setOrgRejectError(null);
    setFeedback(`Marked "${app.organizationName}" as Verified (preview only).`);
  };

  const handleConfirmRejectOrganizer = (app: OrganizerApplication) => {
    const trimmed = orgRejectReason.trim();
    if (!trimmed) {
      setOrgRejectError('Enter a reason explaining why verification was rejected.');
      return;
    }
    setApplications((prev) =>
      prev.map((item) =>
        item.id === app.id
          ? { ...item, status: 'Rejected', rejectionReason: trimmed }
          : item
      )
    );
    setOrgRejectOpen(false);
    setOrgRejectReason('');
    setOrgRejectError(null);
    setFeedback(`Rejected verification for "${app.organizationName}" (preview only).`);
  };

  const handleToggleUnpublish = (ev: AdminPublishedEvent) => {
    const nextState = ev.state === 'Published' ? 'Unpublished' : 'Published';
    setPublishedEvents((prev) =>
      prev.map((item) => (item.id === ev.id ? { ...item, state: nextState } : item))
    );
    setConfirmRemoveId(null);
    setFeedback(
      nextState === 'Unpublished'
        ? `Unpublished "${ev.title}" in preview mode.`
        : `Restored "${ev.title}" to Published in preview mode.`
    );
  };

  const handleRemovePublished = (ev: AdminPublishedEvent) => {
    setPublishedEvents((prev) => prev.filter((item) => item.id !== ev.id));
    setConfirmRemoveId(null);
    setFeedback(`Removed "${ev.title}" from the published list (preview only).`);
  };

  const jumpTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#151F27] text-[#F1F2EC] flex flex-col">
      {/* Private Admin Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#39464C] bg-[#151F27]">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-sm font-semibold tracking-[-0.015em] text-[#F1F2EC] whitespace-nowrap">
              What&apos;s Happening?
            </span>
            <span aria-hidden="true" className="text-[#39464C]">
              /
            </span>
            <span className="text-xs font-medium tracking-[0.06em] text-[#B8D96A] whitespace-nowrap">
              ADMIN
            </span>
          </div>

          <nav
            aria-label="Admin sections"
            className="hidden md:flex items-center gap-6 text-xs text-[#A4B2B6]"
          >
            <button
              type="button"
              onClick={() => jumpTo('admin-overview')}
              className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => jumpTo('admin-approvals')}
              className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
            >
              Event Approvals
            </button>
            <button
              type="button"
              onClick={() => jumpTo('admin-verification')}
              className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
            >
              Verification
            </button>
            <button
              type="button"
              onClick={() => jumpTo('admin-published')}
              className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
            >
              Published
            </button>
          </nav>

          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-xs text-[#A4B2B6] hover:text-[#F1F2EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exit admin</span>
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-5 sm:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-16"
        >
          {/* Page Header */}
          <div className="border-b border-[#39464C] pb-8">
            <p className="text-xs font-medium tracking-[0.08em] text-[#B8D96A]">
              PRIVATE PLATFORM ADMINISTRATION · SAMPLE PREVIEW
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F1F2EC]">
              Admin Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A4B2B6]">
              Review submitted events, verify college clubs and organizers, and manage
              published listings.
            </p>
          </div>

          {/* Honest Security Notice */}
          <div className="border-l-2 border-[#39464C] pl-4 text-xs leading-relaxed text-[#A4B2B6] max-w-3xl">
            Frontend demonstration only using sample data. This route is not linked from
            student or organizer views, but UI hiding is not security. Real authentication,
            admin-only permissions, and approval rules must be enforced on the backend.
          </div>

          {feedback && (
            <div
              role="status"
              className="flex items-center justify-between gap-4 border border-[#39464C] bg-[#293941] px-4 py-3 text-xs text-[#F1F2EC]"
            >
              <span>{feedback}</span>
              <button
                type="button"
                onClick={() => setFeedback(null)}
                className="text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 1. OVERVIEW */}
          <section id="admin-overview" aria-labelledby="overview-heading" className="scroll-mt-24">
            <h2
              id="overview-heading"
              className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
            >
              1. OVERVIEW
            </h2>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#39464C] bg-[#293941] divide-y sm:divide-y-0 sm:divide-x divide-[#39464C]">
              <div className="px-6 py-5">
                <p className="text-xs text-[#A4B2B6]">Total published events</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#B8D96A] tabular-nums">
                  {metrics.totalPublished}
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="text-xs text-[#A4B2B6]">Pending event submissions</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#F1F2EC] tabular-nums">
                  {metrics.pendingSubmissions}
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="text-xs text-[#A4B2B6]">Registered organizers</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#F1F2EC] tabular-nums">
                  {metrics.totalOrganizers}
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="text-xs text-[#A4B2B6]">Pending verifications</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#F1F2EC] tabular-nums">
                  {metrics.pendingVerifications}
                </p>
              </div>
            </div>
          </section>

          {/* 2. EVENT APPROVALS */}
          <section id="admin-approvals" aria-labelledby="approvals-heading" className="scroll-mt-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="approvals-heading"
                className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
              >
                2. EVENT APPROVALS
              </h2>

              <div
                role="tablist"
                aria-label="Filter event submissions"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
              >
                {(['All', 'Pending', 'Approved', 'Rejected'] as SubmissionFilter[]).map(
                  (filter) => {
                    const active = submissionFilter === filter;
                    const count =
                      filter === 'All'
                        ? submissions.length
                        : submissions.filter((s) => s.status === filter).length;
                    return (
                      <button
                        key={filter}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setSubmissionFilter(filter)}
                        className={`pb-1 border-b transition-colors cursor-pointer ${
                          active
                            ? 'border-[#B8D96A] font-medium text-[#F1F2EC]'
                            : 'border-transparent text-[#A4B2B6] hover:text-[#F1F2EC]'
                        }`}
                      >
                        {filter} <span className="tabular-nums opacity-70">{count}</span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {filteredSubmissions.length > 0 ? (
              <div className="mt-5 border-t border-b border-[#39464C]">
                <div className="hidden md:grid md:grid-cols-12 gap-4 py-3 border-b border-[#39464C] text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]">
                  <span className="col-span-4">EVENT</span>
                  <span className="col-span-3">ORGANIZER</span>
                  <span className="col-span-1">CITY</span>
                  <span className="col-span-2">SUBMITTED</span>
                  <span className="col-span-1">STATUS</span>
                  <span className="col-span-1 text-right">ACTION</span>
                </div>

                <ul className="divide-y divide-[#39464C]">
                  {filteredSubmissions.map((sub) => {
                    const isOpen = selectedSubmissionId === sub.id;
                    return (
                      <li key={sub.id} className="py-4">
                        <div className="md:grid md:grid-cols-12 md:items-center md:gap-4">
                          <div className="md:col-span-4 min-w-0">
                            <p className="text-sm font-medium text-[#F1F2EC] truncate">
                              {sub.title}
                            </p>
                            <p className="text-xs text-[#A4B2B6] mt-0.5">
                              {sub.category} · {sub.displayDate}
                            </p>
                          </div>

                          <div className="mt-1.5 md:mt-0 md:col-span-3 text-xs text-[#F1F2EC]/85 truncate">
                            {sub.organizer}
                          </div>

                          <div className="mt-1 md:mt-0 md:col-span-1 text-xs text-[#A4B2B6]">
                            {getCityName(sub.cityId)}
                          </div>

                          <div className="mt-1 md:mt-0 md:col-span-2 text-xs text-[#A4B2B6] tabular-nums">
                            {sub.submittedDate}
                          </div>

                          <div className="mt-1.5 md:mt-0 md:col-span-1">
                            <span
                              className={`text-xs font-medium ${approvalColor(sub.status)}`}
                            >
                              {sub.status}
                            </span>
                          </div>

                          <div className="mt-3 md:mt-0 md:col-span-1 md:text-right">
                            <button
                              type="button"
                              onClick={() => toggleSubmissionReview(sub.id)}
                              className="text-xs font-medium text-[#B8D96A] hover:text-[#F1F2EC] transition-colors cursor-pointer"
                            >
                              {isOpen ? 'Close' : 'Review'}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="mt-5 border border-[#39464C] bg-[#293941] p-5 sm:p-6 space-y-5">
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                              <div className="lg:col-span-7 space-y-4">
                                <div>
                                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]">
                                    DESCRIPTION
                                  </p>
                                  <p className="mt-1.5 text-sm leading-relaxed text-[#F1F2EC]/90">
                                    {sub.description}
                                  </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2 border-t border-[#39464C]">
                                  <div>
                                    <span className="text-[#A4B2B6]">Eligibility</span>
                                    <p className="mt-1 text-[#F1F2EC] leading-relaxed">
                                      {sub.eligibility}
                                    </p>
                                  </div>
                                  <div>
                                    <span className="text-[#A4B2B6]">Team size</span>
                                    <p className="mt-1 text-[#F1F2EC]">
                                      {sub.teamSize || 'Not specified'}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <dl className="lg:col-span-5 divide-y divide-[#39464C] border-t lg:border-t-0 lg:border-l border-[#39464C] pt-4 lg:pt-0 lg:pl-6 text-xs">
                                <div className="pb-2.5 flex justify-between gap-4">
                                  <dt className="text-[#A4B2B6]">Schedule</dt>
                                  <dd className="text-[#F1F2EC] text-right tabular-nums">
                                    {sub.displayDate} · {sub.startTime}
                                  </dd>
                                </div>
                                <div className="py-2.5 flex justify-between gap-4">
                                  <dt className="text-[#A4B2B6]">Format</dt>
                                  <dd className="text-[#F1F2EC]">{sub.eventFormat}</dd>
                                </div>
                                <div className="py-2.5 flex justify-between gap-4">
                                  <dt className="text-[#A4B2B6]">Venue</dt>
                                  <dd className="text-[#F1F2EC] text-right">{sub.venue}</dd>
                                </div>
                                <div className="py-2.5 flex justify-between gap-4">
                                  <dt className="text-[#A4B2B6]">Deadline</dt>
                                  <dd className="text-[#F1F2EC] text-right tabular-nums">
                                    {sub.registrationDeadline}
                                  </dd>
                                </div>
                                <div className="pt-2.5 flex justify-between gap-4 items-center">
                                  <dt className="text-[#A4B2B6]">Registration URL</dt>
                                  <dd>
                                    <a
                                      href={sub.registrationUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-[#B8D96A] hover:text-[#F1F2EC]"
                                    >
                                      <span>Open link</span>
                                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                    </a>
                                  </dd>
                                </div>
                              </dl>
                            </div>

                            {sub.rejectionReason && (
                              <p className="border-l-2 border-[#E08B7A] pl-3 text-xs text-[#E08B7A] leading-relaxed">
                                Rejection reason: {sub.rejectionReason}
                              </p>
                            )}

                            {eventRejectOpen ? (
                              <div className="border-t border-[#39464C] pt-4 space-y-3">
                                <label
                                  htmlFor={`reject-event-${sub.id}`}
                                  className="block text-xs font-medium text-[#F1F2EC]"
                                >
                                  Rejection reason <span className="text-[#E08B7A]">*</span>
                                </label>
                                <textarea
                                  id={`reject-event-${sub.id}`}
                                  rows={2}
                                  value={eventRejectReason}
                                  onChange={(e) => {
                                    setEventRejectReason(e.target.value);
                                    if (eventRejectError) setEventRejectError(null);
                                  }}
                                  placeholder="Explain what the organizer must fix before resubmitting..."
                                  className="w-full border border-[#39464C] bg-[#151F27] px-3 py-2 text-xs text-[#F1F2EC] placeholder:text-[#A4B2B6]/60 focus:border-[#E08B7A] focus:outline-none"
                                />
                                {eventRejectError && (
                                  <p role="alert" className="text-xs text-[#E08B7A]">
                                    {eventRejectError}
                                  </p>
                                )}
                                <div className="flex flex-wrap items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmRejectSubmission(sub)}
                                    className="inline-flex h-9 items-center bg-[#E08B7A] px-4 text-xs font-semibold text-[#151F27] cursor-pointer"
                                  >
                                    Confirm Rejection
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEventRejectOpen(false);
                                      setEventRejectError(null);
                                    }}
                                    className="text-xs text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="border-t border-[#39464C] pt-4 flex flex-wrap items-center justify-end gap-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEventRejectOpen(true);
                                    setEventRejectReason(sub.rejectionReason ?? '');
                                    setEventRejectError(null);
                                  }}
                                  className="inline-flex h-9 items-center border border-[#39464C] px-4 text-xs font-medium text-[#E08B7A] hover:border-[#E08B7A] transition-colors cursor-pointer"
                                >
                                  Reject
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleApproveSubmission(sub)}
                                  className="inline-flex h-9 items-center bg-[#B8D96A] px-4 text-xs font-semibold text-[#151F27] hover:bg-[#a9ca5c] transition-colors cursor-pointer"
                                >
                                  {sub.status === 'Approved' ? 'Approved' : 'Approve'}
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <div className="mt-5 border-t border-b border-[#39464C] py-8 text-sm text-[#A4B2B6]">
                No event submissions match &ldquo;{submissionFilter}&rdquo;.
              </div>
            )}
          </section>

          {/* 3. ORGANIZER VERIFICATION */}
          <section
            id="admin-verification"
            aria-labelledby="verification-heading"
            className="scroll-mt-24"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="verification-heading"
                className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
              >
                3. ORGANIZER VERIFICATION
              </h2>

              <div
                role="tablist"
                aria-label="Filter organizer applications"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
              >
                {(['All', 'Pending', 'Verified', 'Rejected'] as OrganizerFilter[]).map(
                  (filter) => {
                    const active = organizerFilter === filter;
                    const count =
                      filter === 'All'
                        ? applications.length
                        : applications.filter((a) => a.status === filter).length;
                    return (
                      <button
                        key={filter}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setOrganizerFilter(filter)}
                        className={`pb-1 border-b transition-colors cursor-pointer ${
                          active
                            ? 'border-[#B8D96A] font-medium text-[#F1F2EC]'
                            : 'border-transparent text-[#A4B2B6] hover:text-[#F1F2EC]'
                        }`}
                      >
                        {filter} <span className="tabular-nums opacity-70">{count}</span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {filteredApplications.length > 0 ? (
              <div className="mt-5 border-t border-b border-[#39464C]">
                <div className="hidden md:grid md:grid-cols-12 gap-4 py-3 border-b border-[#39464C] text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]">
                  <span className="col-span-4">ORGANIZATION</span>
                  <span className="col-span-3">TYPE</span>
                  <span className="col-span-2">CITY</span>
                  <span className="col-span-2">STATUS</span>
                  <span className="col-span-1 text-right">ACTION</span>
                </div>

                <ul className="divide-y divide-[#39464C]">
                  {filteredApplications.map((app) => {
                    const isOpen = selectedAppId === app.id;
                    return (
                      <li key={app.id} className="py-4">
                        <div className="md:grid md:grid-cols-12 md:items-center md:gap-4">
                          <div className="md:col-span-4 min-w-0">
                            <p className="text-sm font-medium text-[#F1F2EC] truncate">
                              {app.organizationName}
                            </p>
                            <p className="text-xs text-[#A4B2B6] mt-0.5 truncate">
                              {app.contactPerson} · {app.submittedDate}
                            </p>
                          </div>

                          <div className="mt-1 md:mt-0 md:col-span-3 text-xs text-[#A4B2B6]">
                            {app.organizationType}
                          </div>

                          <div className="mt-1 md:mt-0 md:col-span-2 text-xs text-[#A4B2B6]">
                            {getCityName(app.cityId)}
                          </div>

                          <div className="mt-1.5 md:mt-0 md:col-span-2">
                            <span
                              className={`text-xs font-medium ${organizerColor(app.status)}`}
                            >
                              {app.status}
                            </span>
                          </div>

                          <div className="mt-3 md:mt-0 md:col-span-1 md:text-right">
                            <button
                              type="button"
                              onClick={() => toggleAppReview(app.id)}
                              className="text-xs font-medium text-[#B8D96A] hover:text-[#F1F2EC] transition-colors cursor-pointer"
                            >
                              {isOpen ? 'Close' : 'Review'}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="mt-5 border border-[#39464C] bg-[#293941] p-5 sm:p-6 space-y-5">
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                              <div className="lg:col-span-6 space-y-4">
                                <div>
                                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]">
                                    SUBMITTED INFORMATION
                                  </p>
                                  <p className="mt-1.5 text-sm leading-relaxed text-[#F1F2EC]/90">
                                    {app.description}
                                  </p>
                                </div>

                                <dl className="divide-y divide-[#39464C] border-t border-[#39464C] text-xs">
                                  <div className="py-2.5 flex justify-between gap-4">
                                    <dt className="text-[#A4B2B6]">Institution</dt>
                                    <dd className="text-[#F1F2EC] text-right">
                                      {app.institution}
                                    </dd>
                                  </div>
                                  <div className="py-2.5 flex justify-between gap-4">
                                    <dt className="text-[#A4B2B6]">Contact email</dt>
                                    <dd className="text-[#F1F2EC] text-right">
                                      {app.contactEmail}
                                    </dd>
                                  </div>
                                  <div className="py-2.5 flex justify-between gap-4">
                                    <dt className="text-[#A4B2B6]">Phone</dt>
                                    <dd className="text-[#F1F2EC] tabular-nums">
                                      {app.contactPhone}
                                    </dd>
                                  </div>
                                  <div className="pt-2.5 flex justify-between gap-4">
                                    <dt className="text-[#A4B2B6]">Website</dt>
                                    <dd className="text-[#F1F2EC]">{app.website}</dd>
                                  </div>
                                </dl>
                              </div>

                              <div className="lg:col-span-6 lg:border-l lg:border-[#39464C] lg:pl-6 space-y-3">
                                <p className="text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]">
                                  SUBMITTED DOCUMENTS
                                </p>

                                {app.documents.length > 0 ? (
                                  <ul className="divide-y divide-[#39464C] border-t border-b border-[#39464C]">
                                    {app.documents.map((doc) => {
                                      const activeDoc = previewDoc?.id === doc.id;
                                      return (
                                        <li key={doc.id} className="py-3">
                                          <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-start gap-2.5 min-w-0">
                                              <FileText
                                                className="h-4 w-4 text-[#A4B2B6] shrink-0 mt-0.5"
                                                aria-hidden="true"
                                              />
                                              <div className="min-w-0">
                                                <p className="text-xs font-medium text-[#F1F2EC]">
                                                  {doc.label}
                                                </p>
                                                <p className="text-[11px] text-[#A4B2B6] truncate">
                                                  {doc.fileName} · {doc.fileMeta}
                                                </p>
                                              </div>
                                            </div>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                setPreviewDoc(activeDoc ? null : doc)
                                              }
                                              className="text-xs text-[#B8D96A] hover:text-[#F1F2EC] shrink-0 cursor-pointer"
                                            >
                                              {activeDoc ? 'Hide' : 'Inspect'}
                                            </button>
                                          </div>
                                          {activeDoc && (
                                            <p className="mt-2.5 border-l-2 border-[#B8D96A] pl-3 text-xs leading-relaxed text-[#A4B2B6]">
                                              {doc.summaryNote}
                                            </p>
                                          )}
                                        </li>
                                      );
                                    })}
                                  </ul>
                                ) : (
                                  <p className="border-t border-b border-[#39464C] py-4 text-xs text-[#A4B2B6]">
                                    No verification documents attached.
                                  </p>
                                )}
                              </div>
                            </div>

                            {app.rejectionReason && (
                              <p className="border-l-2 border-[#E08B7A] pl-3 text-xs text-[#E08B7A] leading-relaxed">
                                Rejection reason: {app.rejectionReason}
                              </p>
                            )}

                            {orgRejectOpen ? (
                              <div className="border-t border-[#39464C] pt-4 space-y-3">
                                <label
                                  htmlFor={`reject-org-${app.id}`}
                                  className="block text-xs font-medium text-[#F1F2EC]"
                                >
                                  Rejection reason <span className="text-[#E08B7A]">*</span>
                                </label>
                                <textarea
                                  id={`reject-org-${app.id}`}
                                  rows={2}
                                  value={orgRejectReason}
                                  onChange={(e) => {
                                    setOrgRejectReason(e.target.value);
                                    if (orgRejectError) setOrgRejectError(null);
                                  }}
                                  placeholder="Explain why this organization could not be verified..."
                                  className="w-full border border-[#39464C] bg-[#151F27] px-3 py-2 text-xs text-[#F1F2EC] placeholder:text-[#A4B2B6]/60 focus:border-[#E08B7A] focus:outline-none"
                                />
                                {orgRejectError && (
                                  <p role="alert" className="text-xs text-[#E08B7A]">
                                    {orgRejectError}
                                  </p>
                                )}
                                <div className="flex flex-wrap items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmRejectOrganizer(app)}
                                    className="inline-flex h-9 items-center bg-[#E08B7A] px-4 text-xs font-semibold text-[#151F27] cursor-pointer"
                                  >
                                    Confirm Rejection
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOrgRejectOpen(false);
                                      setOrgRejectError(null);
                                    }}
                                    className="text-xs text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="border-t border-[#39464C] pt-4 flex flex-wrap items-center justify-end gap-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOrgRejectOpen(true);
                                    setOrgRejectReason(app.rejectionReason ?? '');
                                    setOrgRejectError(null);
                                  }}
                                  className="inline-flex h-9 items-center border border-[#39464C] px-4 text-xs font-medium text-[#E08B7A] hover:border-[#E08B7A] transition-colors cursor-pointer"
                                >
                                  Reject
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleVerifyOrganizer(app)}
                                  className="inline-flex h-9 items-center bg-[#B8D96A] px-4 text-xs font-semibold text-[#151F27] hover:bg-[#a9ca5c] transition-colors cursor-pointer"
                                >
                                  {app.status === 'Verified' ? 'Verified' : 'Verify'}
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <div className="mt-5 border-t border-b border-[#39464C] py-8 text-sm text-[#A4B2B6]">
                No organizer applications match &ldquo;{organizerFilter}&rdquo;.
              </div>
            )}
          </section>

          {/* 4. PUBLISHED EVENTS */}
          <section
            id="admin-published"
            aria-labelledby="published-heading"
            className="scroll-mt-24"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="published-heading"
                className="text-xs font-medium tracking-[0.08em] text-[#A4B2B6]"
              >
                4. PUBLISHED EVENTS
              </h2>

              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#A4B2B6]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={publishedQuery}
                  onChange={(e) => setPublishedQuery(e.target.value)}
                  placeholder="Search title, organizer, city..."
                  className="h-9 w-full border border-[#39464C] bg-[#293941]/45 pl-8 pr-3 text-xs text-[#F1F2EC] placeholder:text-[#A4B2B6]/60 focus:border-[#B8D96A] focus:outline-none"
                />
              </div>
            </div>

            {filteredPublished.length > 0 ? (
              <div className="mt-5 border-t border-b border-[#39464C]">
                <div className="hidden md:grid md:grid-cols-12 gap-4 py-3 border-b border-[#39464C] text-[11px] font-medium tracking-[0.06em] text-[#A4B2B6]">
                  <span className="col-span-4">EVENT</span>
                  <span className="col-span-3">ORGANIZER</span>
                  <span className="col-span-1">CITY</span>
                  <span className="col-span-1">DATE</span>
                  <span className="col-span-1">STATE</span>
                  <span className="col-span-2 text-right">ACTIONS</span>
                </div>

                <ul className="divide-y divide-[#39464C]">
                  {filteredPublished.map((ev) => (
                    <li
                      key={ev.id}
                      className="py-4 md:grid md:grid-cols-12 md:items-center md:gap-4"
                    >
                      <div className="md:col-span-4 min-w-0">
                        <p className="text-sm font-medium text-[#F1F2EC] truncate">
                          {ev.title}
                        </p>
                        <p className="text-xs text-[#A4B2B6] mt-0.5 truncate">
                          {ev.category} · {ev.venue}
                        </p>
                      </div>

                      <div className="mt-1 md:mt-0 md:col-span-3 text-xs text-[#A4B2B6] truncate">
                        {ev.organizer}
                      </div>

                      <div className="mt-1 md:mt-0 md:col-span-1 text-xs text-[#A4B2B6]">
                        {getCityName(ev.cityId)}
                      </div>

                      <div className="mt-1 md:mt-0 md:col-span-1 text-xs text-[#A4B2B6] tabular-nums whitespace-nowrap">
                        {ev.displayDate}
                      </div>

                      <div className="mt-1.5 md:mt-0 md:col-span-1">
                        <span
                          className={`text-xs font-medium ${
                            ev.state === 'Published' ? 'text-[#B8D96A]' : 'text-[#A4B2B6]'
                          }`}
                        >
                          {ev.state}
                        </span>
                      </div>

                      <div className="mt-3 md:mt-0 md:col-span-2 flex flex-wrap items-center md:justify-end gap-3 text-xs">
                        {confirmRemoveId === ev.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleRemovePublished(ev)}
                              className="font-semibold text-[#E08B7A] hover:text-[#F1F2EC] cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmRemoveId(null)}
                              className="text-[#A4B2B6] hover:text-[#F1F2EC] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleToggleUnpublish(ev)}
                              className="text-[#F1F2EC] underline underline-offset-4 decoration-[#39464C] hover:decoration-[#B8D96A] hover:text-[#B8D96A] transition-colors cursor-pointer"
                            >
                              {ev.state === 'Published' ? 'Unpublish' : 'Republish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmRemoveId(ev.id)}
                              className="text-[#E08B7A] hover:text-[#F1F2EC] transition-colors cursor-pointer"
                            >
                              Remove
                            </button>
                          </>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="mt-5 border-t border-b border-[#39464C] py-8 text-sm text-[#A4B2B6]">
                No published events match &ldquo;{publishedQuery}&rdquo;.
              </div>
            )}
          </section>
        </motion.div>
      </main>

      <footer className="border-t border-[#39464C] bg-[#151F27] text-[#A4B2B6]">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-5 sm:px-8 py-6 text-xs">
          <span>What&apos;s Happening? · Admin Preview</span>
          <button
            type="button"
            onClick={onExit}
            className="hover:text-[#F1F2EC] transition-colors cursor-pointer"
          >
            Exit admin
          </button>
        </div>
      </footer>
    </div>
  );
}
