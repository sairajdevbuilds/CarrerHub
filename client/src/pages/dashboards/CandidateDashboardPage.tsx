import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  Bookmark,
  Briefcase,
  Calendar,
  CheckCircle2,
  FileText,
  Info,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input, Select } from '@/components/ui/FormControls';
import { EmptyState } from '@/components/ui/States';
import { TableWrapper } from '@/components/ui/DataDisplay';
import { JobCard } from '@/components/shared/JobCard';
import { useAppData } from '@/contexts/AppDataContext';
import { useToast } from '@/contexts/ToastContext';
import { DEMO_ROADMAP, DEMO_SKILLS_PROGRESS } from '@/data/demoData';
import type { CareerStage } from '@/types';
import { calculateCareerReadiness, calculateJobMatch } from '@/utils/readiness';

type CandidateTab = 'overview' | 'applications' | 'saved' | 'profile';

export function CandidateDashboardPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const {
    jobs,
    candidateProfile,
    applications,
    savedJobIds,
    interviews,
    updateCandidateProfile,
    withdrawApplication,
  } = useAppData();

  const [activeTab, setActiveTab] = useState<CandidateTab>('overview');

  // Profile form draft state
  const [fullName, setFullName] = useState(candidateProfile.fullName);
  const [headline, setHeadline] = useState(candidateProfile.headline);
  const [phone, setPhone] = useState(candidateProfile.phone);
  const [location, setLocation] = useState(candidateProfile.location);
  const [careerStage, setCareerStage] = useState<CareerStage>(
    candidateProfile.careerStage
  );
  const [skillsText, setSkillsText] = useState(candidateProfile.skills.join(', '));
  const [githubUrl, setGithubUrl] = useState(candidateProfile.githubUrl);
  const [linkedInUrl, setLinkedInUrl] = useState(candidateProfile.linkedInUrl);
  const [portfolioUrl, setPortfolioUrl] = useState(candidateProfile.portfolioUrl);
  const [resumeFileName, setResumeFileName] = useState(candidateProfile.resumeFileName);
  const [portfolioPublic, setPortfolioPublic] = useState(candidateProfile.portfolioPublic);

  const readiness = calculateCareerReadiness(candidateProfile);
  const myApplications = applications.filter(
    (app) => app.candidateId === candidateProfile.id
  );
  const savedJobs = jobs.filter((j) => savedJobIds.includes(j.id));
  const recommendedJobs = jobs
    .filter((j) => j.status === 'Active')
    .sort(
      (a, b) =>
        calculateJobMatch(candidateProfile, b).score -
        calculateJobMatch(candidateProfile, a).score
    )
    .slice(0, 2);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    const parsedSkills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateCandidateProfile({
      ...candidateProfile,
      fullName: fullName.trim() || candidateProfile.fullName,
      headline: headline.trim(),
      phone: phone.trim(),
      location: location.trim(),
      careerStage,
      skills: parsedSkills,
      githubUrl: githubUrl.trim(),
      linkedInUrl: linkedInUrl.trim(),
      portfolioUrl: portfolioUrl.trim(),
      resumeFileName: resumeFileName.trim(),
      resumeUpdatedAt: new Date().toISOString().slice(0, 10),
      portfolioPublic,
    });
    showToast(t('toast.profileUpdated'), 'success');
  };

  return (
    <DashboardLayout
      title={t('candidate.title')}
      subtitle={t('candidate.subtitle')}
    >
      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['overview', t('candidate.tabOverview')],
            ['applications', `${t('candidate.tabApplications')} (${myApplications.length})`],
            ['saved', `${t('candidate.tabSaved')} (${savedJobs.length})`],
            ['profile', t('candidate.tabProfile')],
          ] as [CandidateTab, string][]
        ).map(([key, label]) => (
          <Button
            key={key}
            variant={activeTab === key ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveTab(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Welcome + KPIs */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-brand-gradient text-white md:col-span-2">
              <CardContent className="flex h-full flex-col justify-between gap-4 p-6">
                <div>
                  <Badge variant="sky" className="bg-white/15 text-[#38BDF8] border-white/20">
                    {candidateProfile.careerStage.toUpperCase()}
                  </Badge>
                  <h2 className="mt-3 text-xl font-extrabold">
                    {t('candidate.welcome', { name: candidateProfile.fullName })}
                  </h2>
                  <p className="mt-1 text-xs text-blue-100">{candidateProfile.headline}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link to="/jobs">
                    <Button size="sm" className="bg-white text-[#0B1F45] hover:bg-blue-50">
                      {t('nav.exploreJobs')}
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                    onClick={() => setActiveTab('profile')}
                  >
                    {t('candidate.tabProfile')}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-2 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('candidate.profileCompletion')}</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="text-3xl font-extrabold text-[#0B1F45]">
                  {readiness.profileCompletion}%
                </p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#2563EB]"
                    style={{ width: `${readiness.profileCompletion}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {t('candidate.resumeStatus')}: {candidateProfile.resumeFileName}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-2 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('candidate.readinessScore')}</span>
                  <Sparkles className="h-4 w-4 text-[#2563EB]" />
                </div>
                <p className="text-3xl font-extrabold text-[#2563EB]">
                  {readiness.totalScore}
                  <span className="text-base font-semibold text-slate-400">/100</span>
                </p>
                <p className="text-[11px] leading-snug text-slate-500">
                  {candidateProfile.assessmentsCompleted} assessments · Avg{' '}
                  {candidateProfile.assessmentAverage}%
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Transparent Readiness Breakdown + Skills Chart */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#0B1F45]">
                    {t('candidate.readinessScore')} Breakdown
                  </h3>
                  <Badge variant="primary">{readiness.totalScore}/100</Badge>
                </div>

                <div className="space-y-2.5">
                  {readiness.categories.map((cat) => (
                    <div key={cat.key} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-700 capitalize">
                          {cat.key}
                        </span>
                        <span className="font-bold text-[#0B1F45]">
                          {cat.score}/{cat.max}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#38BDF8]"
                          style={{ width: `${(cat.score / cat.max) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold text-emerald-700">
                      {t('candidate.strengths')}
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-slate-600">
                      {readiness.strengths.slice(0, 3).map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-amber-700">
                      {t('candidate.nextActions')}
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-slate-600">
                      {readiness.improvements.slice(0, 3).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-[#F4F8FF] p-3 text-[11px] text-slate-600">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  <span>{t('candidate.readinessDisclaimer')}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F45]">
                    <TrendingUp className="h-4 w-4 text-[#2563EB]" />
                    {t('candidate.skillsProgress')}
                  </h3>
                  <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DEMO_SKILLS_PROGRESS}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="skill" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="score" name="Current" fill="#2563EB" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="target" name="Target" fill="#38BDF8" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Interviews & Weekly Career Report + Roadmap */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card>
              <CardContent className="space-y-3 p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F45]">
                  <Calendar className="h-4 w-4 text-[#2563EB]" />
                  {t('candidate.upcomingInterviews')}
                </h3>
                {interviews.length === 0 ? (
                  <p className="text-xs text-slate-500">No upcoming interviews scheduled.</p>
                ) : (
                  interviews.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-slate-200 bg-[#F4F8FF]/60 p-3 text-xs"
                    >
                      <p className="font-bold text-[#0B1F45]">{item.jobTitle}</p>
                      <p className="text-slate-600">
                        {item.companyName} · {item.interviewType}
                      </p>
                      <p className="mt-1 font-semibold text-[#2563EB]">{item.dateTime}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">{item.meetingLink}</p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-3 p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F45]">
                  <FileText className="h-4 w-4 text-[#2563EB]" />
                  {t('candidate.weeklyReport')}
                </h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li>• Active applications tracked: {myApplications.length}</li>
                  <li>• Saved opportunities bookmarked: {savedJobs.length}</li>
                  <li>• Assessments completed: {candidateProfile.assessmentsCompleted}</li>
                  <li>• Verified Hub projects: {candidateProfile.projects.filter((p) => p.verifiedViaHub).length}</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-3 p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1F45]">
                  <Award className="h-4 w-4 text-[#2563EB]" />
                  {t('candidate.careerRoadmap')}
                </h3>
                <div className="space-y-2">
                  {DEMO_ROADMAP.map((step) => (
                    <div
                      key={step.id}
                      className="flex items-start justify-between gap-2 rounded-xl border border-slate-100 p-2.5 text-xs"
                    >
                      <span className="font-medium text-[#0B1F45]">{step.title}</span>
                      <Badge
                        variant={
                          step.status === 'completed'
                            ? 'success'
                            : step.status === 'in_progress'
                            ? 'primary'
                            : 'default'
                        }
                      >
                        {step.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommended Jobs */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#0B1F45]">
              {t('candidate.recommendedJobs')}
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              {recommendedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  matchScore={calculateJobMatch(candidateProfile, job).score}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="space-y-4">
          {myApplications.length === 0 ? (
            <EmptyState
              title="No applications yet"
              description="Explore open opportunities and submit your first application."
              action={
                <Link to="/jobs">
                  <Button variant="primary">{t('nav.exploreJobs')}</Button>
                </Link>
              }
            />
          ) : (
            <TableWrapper>
              <thead className="bg-[#F4F8FF] text-xs font-bold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Applied Date</th>
                  <th className="px-4 py-3">Match</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-semibold text-[#0B1F45]">
                      <Link to={`/jobs/${app.jobId}`} className="hover:text-[#2563EB]">
                        {app.jobTitle}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{app.companyName}</td>
                    <td className="px-4 py-3 text-slate-500">{app.appliedAt}</td>
                    <td className="px-4 py-3 font-semibold text-[#2563EB]">
                      {app.matchScore}%
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          app.status === 'Selected' || app.status === 'Shortlisted'
                            ? 'success'
                            : app.status === 'Interview Scheduled'
                            ? 'primary'
                            : app.status === 'Rejected' || app.status === 'Withdrawn'
                            ? 'danger'
                            : 'default'
                        }
                      >
                        {app.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {app.status !== 'Withdrawn' && app.status !== 'Rejected' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            withdrawApplication(app.id);
                            showToast(t('toast.applicationWithdrawn'), 'info');
                          }}
                        >
                          {t('candidate.withdrawApp')}
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </TableWrapper>
          )}
        </div>
      )}

      {activeTab === 'saved' && (
        <div>
          {savedJobs.length === 0 ? (
            <EmptyState
              title="No saved jobs"
              description="Bookmark jobs while browsing to compare requirements and deadlines."
              action={
                <Link to="/jobs">
                  <Button variant="primary" leftIcon={<Bookmark className="h-4 w-4" />}>
                    {t('nav.exploreJobs')}
                  </Button>
                </Link>
              }
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {savedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  matchScore={calculateJobMatch(candidateProfile, job).score}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'profile' && (
        <Card>
          <CardContent className="space-y-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B1F45]">
                  <Briefcase className="h-5 w-5 text-[#2563EB]" />
                  {t('candidate.tabProfile')}
                </h2>
                <p className="text-xs text-slate-500">
                  Updating skills or resume recalculates your Career Readiness Score immediately.
                </p>
              </div>
              <Badge variant={portfolioPublic ? 'success' : 'default'}>
                Portfolio: {portfolioPublic ? 'Public' : 'Private'}
              </Badge>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <Input
                  label="Headline"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                />
                <Input
                  label="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <Input
                  label="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <Select
                  label="Career Stage"
                  value={careerStage}
                  onChange={(e) => setCareerStage(e.target.value as CareerStage)}
                  options={[
                    { value: 'student', label: 'Student' },
                    { value: 'fresher', label: 'Fresher' },
                    { value: 'experienced', label: 'Experienced Professional' },
                  ]}
                />
                <Input
                  label="Resume File Name"
                  value={resumeFileName}
                  onChange={(e) => setResumeFileName(e.target.value)}
                />
              </div>

              <Input
                label="Skills (comma-separated)"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                hint="Example: React, TypeScript, Node.js, SQL"
              />

              <div className="grid gap-4 sm:grid-cols-3">
                <Input
                  label="GitHub URL"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                />
                <Input
                  label="LinkedIn URL"
                  value={linkedInUrl}
                  onChange={(e) => setLinkedInUrl(e.target.value)}
                />
                <Input
                  label="Portfolio Website"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                />
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-[#0B1F45]">
                <input
                  type="checkbox"
                  checked={portfolioPublic}
                  onChange={(e) => setPortfolioPublic(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#2563EB]"
                />
                <span>Make Proof-of-Skills Portfolio visible to verified recruiters</span>
              </label>

              <Button type="submit" variant="primary">
                {t('candidate.editProfile')}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
}
