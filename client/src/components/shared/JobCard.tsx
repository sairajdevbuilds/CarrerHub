import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Share2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { useAppData } from '@/contexts/AppDataContext';
import { useToast } from '@/contexts/ToastContext';
import type { Job } from '@/types';
import { cn } from '@/utils/cn';

interface JobCardProps {
  job: Job;
  matchScore?: number;
}

export function JobCard({ job, matchScore }: JobCardProps) {
  const { t } = useTranslation();
  const { savedJobIds, toggleSaveJob, hasAppliedToJob } = useAppData();
  const { showToast } = useToast();

  const isSaved = savedJobIds.includes(job.id);
  const alreadyApplied = hasAppliedToJob(job.id);

  const handleSave = () => {
    const added = toggleSaveJob(job.id);
    showToast(added ? t('toast.jobSaved') : t('toast.jobUnsaved'), 'info');
  };

  const handleShare = () => {
    const url = `${window.location.origin}/jobs/${job.id}`;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(url);
    }
    showToast(t('toast.linkCopied'), 'info');
  };

  return (
    <Card hoverable className="flex h-full flex-col justify-between">
      <CardContent className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#2563EB]">
                  {job.companyName}
                </span>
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
                {job.isDemo && <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>}
              </div>
              <Link
                to={`/jobs/${job.id}`}
                className="mt-1.5 block text-lg font-bold text-[#0B1F45] transition-colors hover:text-[#2563EB]"
              >
                {job.title}
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleSave}
                aria-label={isSaved ? t('common.saved') : t('common.save')}
                className={cn(
                  'rounded-lg p-2 transition-colors',
                  isSaved
                    ? 'bg-blue-50 text-[#2563EB]'
                    : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                )}
              >
                <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current')} />
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label={t('common.share')}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="line-clamp-2 text-sm text-slate-600">{job.summary}</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5 text-slate-400" />
              {job.employmentType} · {job.workMode}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {t('jobs.postedAgo', { days: job.postedDaysAgo })}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {job.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-[#F4F8FF] px-2.5 py-1 text-xs font-medium text-[#0B1F45]"
              >
                {skill}
              </span>
            ))}
          </div>

          {job.trustSignals.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
              <strong className="font-semibold">{t('jobs.safetySignal')}: </strong>
              {job.trustSignals[0]}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
          <div>
            <p className="text-sm font-bold text-[#0B1F45]">{job.salaryLabel}</p>
            <p className="text-[11px] text-slate-500">
              {job.salaryDataType === 'Verified'
                ? t('jobs.salaryVerified')
                : t('jobs.salaryEstimated')}
              {typeof matchScore === 'number' && ` · ${matchScore}% match`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {alreadyApplied && <Badge variant="primary">{t('common.applied')}</Badge>}
            <Link to={`/jobs/${job.id}`}>
              <Button variant={alreadyApplied ? 'outline' : 'primary'} size="sm">
                {t('common.viewDetails')}
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
