import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input, Select } from '@/components/ui/FormControls';
import { DemoBanner, EmptyState } from '@/components/ui/States';
import { JobCard } from '@/components/shared/JobCard';
import { useAppData } from '@/contexts/AppDataContext';
import { calculateJobMatch } from '@/utils/readiness';

const PAGE_SIZE = 4;

export function ExploreJobsPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { jobs, candidateProfile } = useAppData();

  const [keyword, setKeyword] = useState(searchParams.get('q') ?? '');
  const [locationFilter, setLocationFilter] = useState(searchParams.get('loc') ?? '');
  const [employmentType, setEmploymentType] = useState('all');
  const [workMode, setWorkMode] = useState('all');
  const [experienceLevel, setExperienceLevel] = useState('all');
  const [category, setCategory] = useState(searchParams.get('category') ?? 'all');
  const [sortBy, setSortBy] = useState<'newest' | 'salary' | 'match'>('newest');
  const [page, setPage] = useState(1);

  const visibleJobs = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    const loc = locationFilter.trim().toLowerCase();

    const filtered = jobs.filter((job) => {
      if (job.status === 'Closed') return false;
      if (kw) {
        const matchText = [job.title, job.companyName, job.summary, ...job.skills]
          .join(' ')
          .toLowerCase();
        if (!matchText.includes(kw)) return false;
      }
      if (loc) {
        const locText = `${job.location} ${job.city} ${job.state}`.toLowerCase();
        if (!locText.includes(loc)) return false;
      }
      if (employmentType !== 'all' && job.employmentType !== employmentType) {
        return false;
      }
      if (workMode !== 'all' && job.workMode !== workMode) {
        return false;
      }
      if (experienceLevel !== 'all' && job.experienceLevel !== experienceLevel) {
        return false;
      }
      if (category !== 'all' && job.category !== category) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'salary') return b.salaryMax - a.salaryMax;
      if (sortBy === 'match') {
        return (
          calculateJobMatch(candidateProfile, b).score -
          calculateJobMatch(candidateProfile, a).score
        );
      }
      return a.postedDaysAgo - b.postedDaysAgo;
    });
  }, [
    jobs,
    keyword,
    locationFilter,
    employmentType,
    workMode,
    experienceLevel,
    category,
    sortBy,
    candidateProfile,
  ]);

  const totalPages = Math.max(1, Math.ceil(visibleJobs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedJobs = visibleJobs.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const resetAll = () => {
    setKeyword('');
    setLocationFilter('');
    setEmploymentType('all');
    setWorkMode('all');
    setExperienceLevel('all');
    setCategory('all');
    setSortBy('newest');
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
              {t('jobs.pageTitle')}
            </h1>
            <Badge variant="demo">{t('common.demoMode')}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600">{t('jobs.pageSubtitle')}</p>
        </div>
        <p className="text-sm font-semibold text-[#2563EB]">
          {t('common.resultsCount', { count: visibleJobs.length })}
        </p>
      </div>

      <DemoBanner label={t('common.demoBannerTitle')} message={t('common.demoDataNote')} />

      {/* Search & Filters */}
      <Card>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <SlidersHorizontal className="h-4 w-4 text-[#2563EB]" />
            <span>Smart Filters</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              label={t('jobs.keywordLabel')}
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPage(1);
              }}
              placeholder="React, Python, TypeScript..."
              leftIcon={<Search className="h-4 w-4" />}
            />
            <Input
              label={t('jobs.locationLabel')}
              value={locationFilter}
              onChange={(e) => {
                setLocationFilter(e.target.value);
                setPage(1);
              }}
              placeholder="Pune, Bengaluru, Remote..."
              leftIcon={<MapPin className="h-4 w-4" />}
            />
            <Select
              label={t('jobs.sortLabel')}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'salary' | 'match')}
              options={[
                { value: 'newest', label: t('jobs.sortNewest') },
                { value: 'salary', label: t('jobs.sortSalaryHigh') },
                { value: 'match', label: t('jobs.sortMatch') },
              ]}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Select
              label={t('jobs.typeLabel')}
              value={employmentType}
              onChange={(e) => {
                setEmploymentType(e.target.value);
                setPage(1);
              }}
              options={[
                { value: 'all', label: t('common.all') },
                { value: 'Full-time', label: 'Full-time' },
                { value: 'Internship', label: 'Internship' },
                { value: 'Part-time', label: 'Part-time' },
                { value: 'Freelance', label: 'Freelance' },
              ]}
            />
            <Select
              label={t('jobs.modeLabel')}
              value={workMode}
              onChange={(e) => {
                setWorkMode(e.target.value);
                setPage(1);
              }}
              options={[
                { value: 'all', label: t('common.all') },
                { value: 'Remote', label: 'Remote' },
                { value: 'Hybrid', label: 'Hybrid' },
                { value: 'Onsite', label: 'Onsite' },
              ]}
            />
            <Select
              label={t('jobs.experienceLabel')}
              value={experienceLevel}
              onChange={(e) => {
                setExperienceLevel(e.target.value);
                setPage(1);
              }}
              options={[
                { value: 'all', label: t('common.all') },
                { value: 'Student / Intern', label: 'Student / Intern' },
                { value: 'Fresher (0-1 yr)', label: 'Fresher (0-1 yr)' },
                { value: 'Early Career (1-3 yrs)', label: 'Early Career (1-3 yrs)' },
                { value: 'Mid-Senior (3-7 yrs)', label: 'Mid-Senior (3-7 yrs)' },
              ]}
            />
            <div className="flex items-end">
              <Button
                variant="outline"
                className="w-full"
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={resetAll}
              >
                {t('common.resetFilters')}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {paginatedJobs.length === 0 ? (
        <EmptyState
          title={t('jobs.emptyTitle')}
          description={t('jobs.emptyDesc')}
          action={
            <Button variant="primary" onClick={resetAll}>
              {t('common.resetFilters')}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {paginatedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              matchScore={calculateJobMatch(candidateProfile, job).score}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {visibleJobs.length > PAGE_SIZE && (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <Button
            variant="outline"
            size="sm"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            {t('common.previous')}
          </Button>
          <span className="text-xs font-semibold text-slate-600">
            {t('common.pageOf', { page: safePage, total: totalPages })}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            {t('common.next')}
          </Button>
        </div>
      )}
    </div>
  );
}
