import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  FileText,
  FolderGit2,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { DemoBanner } from '@/components/ui/States';
import { JobCard } from '@/components/shared/JobCard';
import { useAppData } from '@/contexts/AppDataContext';
import { DEMO_ROADMAP, DEMO_TESTIMONIALS } from '@/data/demoData';
import { calculateJobMatch } from '@/utils/readiness';

export function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { jobs, companies, candidateProfile } = useAppData();

  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const activeJobs = jobs.filter((job) => job.status === 'Active');
  const featuredJobs = activeJobs.filter((job) => job.isFeatured).slice(0, 4);
  const verifiedCompaniesCount = companies.filter(
    (c) => c.verificationStatus === 'Verified'
  ).length;

  const categories = [
    { name: 'Software Engineering', icon: Code2, count: activeJobs.filter((j) => j.category === 'Software Engineering').length },
    { name: 'Internships', icon: Award, count: activeJobs.filter((j) => j.category === 'Internships').length },
    { name: 'Data & AI', icon: Bot, count: activeJobs.filter((j) => j.category === 'Data & AI').length },
    { name: 'Design & Product', icon: Layers, count: activeJobs.filter((j) => j.category === 'Design & Product').length },
  ];

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (location.trim()) params.set('loc', location.trim());
    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-gradient text-white">
        <div className="bg-sky-glow pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#38BDF8] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t('home.heroBadge')}</span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
              {t('home.heroTitle')}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {t('home.heroSubtitle')}
            </p>

            {/* Job Search Form */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-9 flex max-w-3xl flex-col gap-2.5 rounded-2xl border border-white/15 bg-white p-2.5 shadow-elevated sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('home.searchRolePlaceholder')}
                  aria-label={t('home.searchRolePlaceholder')}
                  className="h-11 w-full rounded-xl bg-transparent pl-10 pr-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <div className="hidden h-7 w-px bg-slate-200 sm:block" />
              <div className="relative flex-1">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t('home.searchLocationPlaceholder')}
                  aria-label={t('home.searchLocationPlaceholder')}
                  className="h-11 w-full rounded-xl bg-transparent pl-10 pr-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                {t('home.searchCta')}
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-blue-100">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:text-[#38BDF8] hover:underline"
              >
                {t('home.explorePortal')}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <span className="text-white/30">•</span>
              <span>{t('brand.tagline')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Live Catalog Metrics */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DemoBanner
          label={t('common.demoBannerTitle')}
          message={t('home.statsSubtitle')}
          className="mb-6"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: t('home.statJobs'), value: activeJobs.length, icon: Briefcase },
            { label: t('home.statCompanies'), value: verifiedCompaniesCount, icon: Building2 },
            { label: t('home.statLanguages'), value: 3, icon: Compass },
            { label: t('home.statModules'), value: 8, icon: Layers },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-[#0B1F45]">
                      {stat.value}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4F8FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
              {t('home.featuredJobsTitle')}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{t('home.featuredJobsSubtitle')}</p>
          </div>
          <Link to="/jobs">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
              {t('home.explorePortal')}
            </Button>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              matchScore={calculateJobMatch(candidateProfile, job).score}
            />
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
            {t('home.categoriesTitle')}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t('home.categoriesSubtitle')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/jobs?category=${encodeURIComponent(cat.name)}`}
                className="group"
              >
                <Card hoverable>
                  <CardContent className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F8FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#0B1F45]">{cat.name}</h3>
                      <p className="text-xs text-slate-500">
                        {cat.count} demo listings
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Companies */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
              {t('home.companiesTitle')}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{t('home.companiesSubtitle')}</p>
          </div>
          <Link to="/companies">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
              {t('nav.companies')}
            </Button>
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {companies.map((company) => (
            <Link key={company.id} to={`/companies/${company.id}`}>
              <Card hoverable className="h-full">
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-white ${company.logoColor}`}
                    >
                      {company.name.slice(0, 2).toUpperCase()}
                    </div>
                    <Badge
                      variant={
                        company.verificationStatus === 'Verified' ? 'success' : 'warning'
                      }
                    >
                      {company.verificationStatus === 'Verified'
                        ? t('common.verified')
                        : t('common.pending')}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F45]">{company.name}</h3>
                    <p className="text-xs text-slate-500">{company.industry}</p>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {company.description}
                  </p>
                  <p className="text-xs font-semibold text-[#2563EB]">
                    {company.location}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* How CareerSetu Works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
              {t('home.howItWorksTitle')}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{t('home.howItWorksSubtitle')}</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { step: '01', title: t('home.step1Title'), desc: t('home.step1Desc'), icon: ShieldCheck },
              { step: '02', title: t('home.step2Title'), desc: t('home.step2Desc'), icon: Sparkles },
              { step: '03', title: t('home.step3Title'), desc: t('home.step3Desc'), icon: TrendingUp },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-100 bg-[#F4F8FF]/70 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-widest text-[#2563EB]">
                      STEP {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#0B1F45]" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#0B1F45]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Career Studio & Skill/Project Hub Previews */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-blue-100 bg-gradient-to-br from-white to-[#F4F8FF]">
            <CardContent className="space-y-4 p-6 sm:p-8">
              <Badge variant="primary">Phase 4 Architecture Preview</Badge>
              <h2 className="text-2xl font-extrabold text-[#0B1F45]">
                {t('home.aiStudioTitle')}
              </h2>
              <p className="text-sm text-slate-600">{t('home.aiStudioSubtitle')}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <Bot className="h-5 w-5 text-[#2563EB]" />
                  <h3 className="mt-2 text-sm font-bold text-[#0B1F45]">
                    {t('home.aiAssistantCardTitle')}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {t('home.aiAssistantCardDesc')}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <FileText className="h-5 w-5 text-[#2563EB]" />
                  <h3 className="mt-2 text-sm font-bold text-[#0B1F45]">
                    {t('home.aiResumeCardTitle')}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {t('home.aiResumeCardDesc')}
                  </p>
                </div>
              </div>
              <Link to="/dashboard/candidate" className="inline-block">
                <Button variant="primary" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  {t('nav.candidateDashboard')}
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 p-6 sm:p-8">
              <Badge variant="sky">Proof-of-Skills Ecosystem</Badge>
              <h2 className="text-2xl font-extrabold text-[#0B1F45]">
                {t('home.skillProjectTitle')}
              </h2>
              <p className="text-sm text-slate-600">{t('home.skillProjectSubtitle')}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  to="/skills"
                  className="rounded-xl border border-slate-200 p-4 transition-colors hover:border-[#2563EB]"
                >
                  <Award className="h-5 w-5 text-[#2563EB]" />
                  <h3 className="mt-2 text-sm font-bold text-[#0B1F45]">
                    {t('nav.skillHub')}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    React, TypeScript, Python, SQL & Aptitude tracks.
                  </p>
                </Link>
                <Link
                  to="/projects"
                  className="rounded-xl border border-slate-200 p-4 transition-colors hover:border-[#2563EB]"
                >
                  <FolderGit2 className="h-5 w-5 text-[#2563EB]" />
                  <h3 className="mt-2 text-sm font-bold text-[#0B1F45]">
                    {t('nav.projectHub')}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Practical company tasks reviewed for verified portfolios.
                  </p>
                </Link>
              </div>
              <Link to="/mentors" className="inline-block">
                <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  {t('nav.mentors')}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Career Roadmap Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
            {t('home.roadmapTitle')}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t('home.roadmapSubtitle')}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {DEMO_ROADMAP.map((step) => (
            <Card key={step.id}>
              <CardContent className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <Badge variant={step.status === 'completed' ? 'success' : step.status === 'in_progress' ? 'primary' : 'default'}>
                    {step.phase}
                  </Badge>
                  <CheckCircle2
                    className={`h-4 w-4 ${
                      step.status === 'completed' ? 'text-emerald-600' : 'text-slate-300'
                    }`}
                  />
                </div>
                <h3 className="text-base font-bold text-[#0B1F45]">{step.title}</h3>
                <p className="text-xs leading-relaxed text-slate-600">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials (Demo Data) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
            {t('home.testimonialsTitle')}
          </h2>
          <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {DEMO_TESTIMONIALS.map((item) => (
            <Card key={item.id}>
              <CardContent className="space-y-3">
                <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                <p className="text-sm italic leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-sm font-bold text-[#0B1F45]">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.role} · {item.stage}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-gradient px-6 py-12 text-center text-white shadow-elevated sm:px-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">{t('home.ctaTitle')}</h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-blue-100 sm:text-base">
            {t('home.ctaSubtitle')}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link to="/register">
              <Button variant="primary" size="lg" className="bg-white text-[#0B1F45] hover:bg-blue-50">
                {t('home.ctaCandidate')}
              </Button>
            </Link>
            <Link to="/login">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                {t('home.ctaRecruiter')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
