import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, CheckCircle2, Globe, MapPin, Star, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { DemoBanner, ErrorState } from '@/components/ui/States';
import { JobCard } from '@/components/shared/JobCard';
import { useAppData } from '@/contexts/AppDataContext';
import { calculateJobMatch } from '@/utils/readiness';

export function CompaniesPage() {
  const { t } = useTranslation();
  const { companies, jobs } = useAppData();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
          {t('nav.companies')}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t('home.companiesSubtitle')}</p>
      </div>
      <DemoBanner label={t('common.demoBannerTitle')} message={t('common.demoDataNote')} />
      <div className="grid gap-5 md:grid-cols-2">
        {companies.map((company) => {
          const openRoles = jobs.filter(
            (j) => j.companyId === company.id && j.status === 'Active'
          ).length;
          return (
            <Card key={company.id} hoverable>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-white ${company.logoColor}`}
                    >
                      {company.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[#0B1F45]">{company.name}</h2>
                      <p className="text-xs text-slate-500">{company.industry}</p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      company.verificationStatus === 'Verified' ? 'success' : 'warning'
                    }
                  >
                    {company.verificationStatus}
                  </Badge>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {company.description}
                </p>

                <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {company.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {company.size}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {company.rating} ({company.reviewCount} demo reviews)
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs font-bold text-[#2563EB]">
                    {openRoles} open roles
                  </span>
                  <Link to={`/companies/${company.id}`}>
                    <Button variant="outline" size="sm">
                      {t('common.viewDetails')}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function CompanyDetailsPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { companies, jobs, candidateProfile } = useAppData();

  const company = companies.find((c) => c.id === id);
  if (!company) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <ErrorState
          title="Company Not Found"
          description="The requested company profile does not exist."
          action={
            <Link to="/companies">
              <Button variant="primary">{t('nav.companies')}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const companyJobs = jobs.filter(
    (j) => j.companyId === company.id && j.status !== 'Closed'
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/companies"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('nav.companies')}
      </Link>

      <Card>
        <CardContent className="space-y-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white ${company.logoColor}`}
              >
                {company.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-[#0B1F45]">{company.name}</h1>
                  <Badge
                    variant={
                      company.verificationStatus === 'Verified' ? 'success' : 'warning'
                    }
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {company.verificationStatus}
                  </Badge>
                  <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                </div>
                <p className="mt-0.5 text-sm text-slate-500">
                  {company.industry} · Founded {company.founded}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Globe className="h-4 w-4 text-[#2563EB]" />
              <span>{company.website}</span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-700">{company.description}</p>

          <div className="grid gap-3 sm:grid-cols-3">
            {company.cultureHighlights.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200 bg-[#F4F8FF]/70 p-3.5 text-xs font-medium text-[#0B1F45]"
              >
                {item}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-bold text-[#0B1F45]">
          <Building2 className="h-5 w-5 text-[#2563EB]" />
          Available Roles ({companyJobs.length})
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {companyJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              matchScore={calculateJobMatch(candidateProfile, job).score}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
