import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Flag,
  MapPin,
  Share2,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Select, Textarea } from '@/components/ui/FormControls';
import { Modal } from '@/components/ui/Modal';
import { DemoBanner, ErrorState } from '@/components/ui/States';
import { JobCard } from '@/components/shared/JobCard';
import { useAppData } from '@/contexts/AppDataContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { calculateJobMatch } from '@/utils/readiness';

export function JobDetailsPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { user } = useAuth();
  const {
    jobs,
    companies,
    candidateProfile,
    savedJobIds,
    toggleSaveJob,
    hasAppliedToJob,
    applyToJob,
    reportSuspiciousTarget,
  } = useAppData();
  const { showToast } = useToast();

  const job = jobs.find((item) => item.id === id);
  const company = companies.find((c) => c.id === job?.companyId);

  const [applyOpen, setApplyOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [resumeFileName, setResumeFileName] = useState(candidateProfile.resumeFileName);
  const [coverNote, setCoverNote] = useState('');
  const [reportReason, setReportReason] = useState('Requests registration or security fee');
  const [reportDetails, setReportDetails] = useState('');

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <ErrorState
          title={t('jobDetail.notFoundTitle')}
          description={t('jobDetail.notFoundDesc')}
          action={
            <Link to="/jobs">
              <Button variant="primary">{t('nav.exploreJobs')}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const isSaved = savedJobIds.includes(job.id);
  const alreadyApplied = hasAppliedToJob(job.id);
  const match = calculateJobMatch(candidateProfile, job);
  const similarJobs = jobs
    .filter((item) => item.id !== job.id && item.status === 'Active')
    .slice(0, 2);

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = applyToJob(job, resumeFileName, coverNote);
    if (!ok) {
      showToast(t('jobDetail.duplicateBlocked'), 'error');
      return;
    }
    setApplyOpen(false);
    setCoverNote('');
    showToast(t('toast.applicationSubmitted'), 'success');
  };

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault();
    reportSuspiciousTarget(
      'Job',
      job.id,
      `${job.title} — ${job.companyName}`,
      reportReason,
      reportDetails || 'Submitted via Job Details Trust & Safety check.',
      user?.email ?? 'Guest Visitor'
    );
    setReportOpen(false);
    setReportDetails('');
    showToast(t('toast.reportSubmitted'), 'info');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('common.back')}
      </Link>

      <DemoBanner label={t('common.demoBannerTitle')} message={t('common.demoDataNote')} />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Job Content */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardContent className="space-y-5 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/companies/${job.companyId}`}
                      className="text-sm font-bold text-[#2563EB] hover:underline"
                    >
                      {job.companyName}
                    </Link>
                    {job.companyVerified ? (
                      <Badge variant="success">
                        <CheckCircle2 className="h-3 w-3" />
                        {t('jobs.verifiedCompany')}
                      </Badge>
                    ) : (
                      <Badge variant="warning">
                        <AlertTriangle className="h-3 w-3" />
                        {t('jobs.pendingCompany')}
                      </Badge>
                    )}
                    <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                  </div>
                  <h1 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
                    {job.title}
                  </h1>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Bookmark className="h-4 w-4" />}
                    onClick={() => {
                      const added = toggleSaveJob(job.id);
                      showToast(
                        added ? t('toast.jobSaved') : t('toast.jobUnsaved'),
                        'info'
                      );
                    }}
                  >
                    {isSaved ? t('common.saved') : t('common.save')}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Share2 className="h-4 w-4" />}
                    onClick={() => {
                      if (navigator.clipboard?.writeText) {
                        void navigator.clipboard.writeText(window.location.href);
                      }
                      showToast(t('toast.linkCopied'), 'info');
                    }}
                  >
                    {t('common.share')}
                  </Button>
                </div>
              </div>

              <div className="grid gap-3 rounded-2xl bg-[#F4F8FF] p-4 text-xs text-slate-700 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#2563EB]" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-[#2563EB]" />
                  <span>
                    {job.employmentType} · {job.workMode}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#2563EB]" />
                  <span>{t('jobs.deadline', { date: job.deadline })}</span>
                </div>
                <div className="font-bold text-[#0B1F45]">
                  {job.salaryLabel} ({job.salaryDataType})
                </div>
              </div>

              {job.trustSignals.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  <div className="flex items-center gap-2 font-bold">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <span>{t('jobs.safetySignal')}</span>
                  </div>
                  <p className="mt-1 text-xs">{job.trustSignals.join(' • ')}</p>
                </div>
              )}

              <p className="text-sm leading-relaxed text-slate-700">{job.summary}</p>

              <div>
                <h2 className="text-base font-bold text-[#0B1F45]">
                  {t('jobDetail.responsibilities')}
                </h2>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#0B1F45]">
                  {t('jobDetail.requirements')}
                </h2>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                  {job.requirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <Badge key={skill} variant="primary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {company && (
            <Card>
              <CardContent className="space-y-3 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-base font-bold text-[#0B1F45]">
                    <Building2 className="h-4 w-4 text-[#2563EB]" />
                    {t('jobDetail.aboutCompany')}
                  </h2>
                  <Link
                    to={`/companies/${company.id}`}
                    className="text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    {t('common.viewDetails')}
                  </Link>
                </div>
                <p className="text-sm text-slate-600">{company.description}</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar Actions & Match */}
        <div className="space-y-5">
          <Card>
            <CardContent className="space-y-4 p-6">
              {alreadyApplied ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-800">
                  {t('jobDetail.alreadyApplied')}
                </div>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setApplyOpen(true)}
                >
                  {t('common.applyNow')}
                </Button>
              )}

              <p className="text-center text-xs text-slate-500">
                {t('jobs.applicants', { count: job.applicantsCount })} ·{' '}
                {job.experienceLevel}
              </p>

              <button
                type="button"
                onClick={() => setReportOpen(true)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                <Flag className="h-3.5 w-3.5" />
                {t('jobDetail.reportJob')}
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#2563EB]" />
                <h2 className="text-sm font-bold text-[#0B1F45]">
                  {t('jobDetail.matchPanelTitle')}
                </h2>
              </div>

              <div className="rounded-2xl bg-[#F4F8FF] p-4">
                <p className="text-xs font-semibold text-slate-500">
                  {t('jobDetail.matchScoreLabel')}
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#2563EB]">
                  {match.score}%
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                  {t('jobDetail.matchingSkills')}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {match.matchingSkills.length > 0 ? (
                    match.matchingSkills.map((s) => (
                      <Badge key={s} variant="success">
                        {s}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">None yet</span>
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                  {t('jobDetail.missingSkills')}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {match.missingSkills.length > 0 ? (
                    match.missingSkills.map((s) => (
                      <Badge key={s} variant="warning">
                        {s}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-700">All listed skills matched</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Similar Jobs */}
      {similarJobs.length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="text-xl font-bold text-[#0B1F45]">{t('jobDetail.similarJobs')}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {similarJobs.map((item) => (
              <JobCard
                key={item.id}
                job={item}
                matchScore={calculateJobMatch(candidateProfile, item).score}
              />
            ))}
          </div>
        </div>
      )}

      {/* Apply Modal */}
      <Modal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        title={t('jobDetail.applyModalTitle', { title: job.title })}
        subtitle={t('jobDetail.applyModalSubtitle', { company: job.companyName })}
      >
        <form onSubmit={handleApplySubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              {t('jobDetail.resumeLabel')}
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-[#F4F8FF]/60 px-4 py-3 text-sm hover:border-[#2563EB]">
              <span className="truncate font-medium text-[#0B1F45]">{resumeFileName}</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                <Upload className="h-4 w-4" />
                Choose PDF/DOCX
              </span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setResumeFileName(file.name);
                }}
              />
            </label>
          </div>

          <Textarea
            label={t('jobDetail.coverNoteLabel')}
            rows={4}
            value={coverNote}
            onChange={(e) => setCoverNote(e.target.value)}
            placeholder={t('jobDetail.coverNotePlaceholder')}
            required
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setApplyOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" variant="primary">
              {t('jobDetail.submitApplication')}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Report Modal */}
      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title={t('jobDetail.reportModalTitle')}
      >
        <form onSubmit={handleReportSubmit} className="space-y-4">
          <Select
            label={t('jobDetail.reportReason')}
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            options={[
              {
                value: 'Requests registration or security fee',
                label: 'Requests registration or security fee',
              },
              {
                value: 'Misleading job description or salary',
                label: 'Misleading job description or salary',
              },
              {
                value: 'Unverified company or impersonation',
                label: 'Unverified company or impersonation',
              },
            ]}
          />
          <Textarea
            label={t('jobDetail.reportDetails')}
            rows={3}
            value={reportDetails}
            onChange={(e) => setReportDetails(e.target.value)}
            placeholder="Describe what seemed suspicious..."
            required
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setReportOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" variant="danger">
              {t('common.submit')}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
