import { useState } from 'react';
import type { FormEvent } from 'react';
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
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input, Select, Textarea } from '@/components/ui/FormControls';
import { Modal } from '@/components/ui/Modal';
import { TableWrapper } from '@/components/ui/DataDisplay';
import { EmptyState } from '@/components/ui/States';
import { useAppData } from '@/contexts/AppDataContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import type { Application, ApplicationStatus, InterviewItem, Job } from '@/types';

type RecruiterTab = 'overview' | 'jobs' | 'pipeline' | 'interviews';

const PIPELINE_STAGES: ApplicationStatus[] = [
  'Applied',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected',
];

export function RecruiterDashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { showToast } = useToast();
  const {
    jobs,
    companies,
    applications,
    interviews,
    createJobPosting,
    toggleJobStatus,
    deleteJobPosting,
    updateApplicationStage,
    saveRecruiterNote,
    scheduleInterview,
  } = useAppData();

  const [activeTab, setActiveTab] = useState<RecruiterTab>('overview');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [interviewTarget, setInterviewTarget] = useState<Application | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  // Post job form state
  const [jobTitle, setJobTitle] = useState('');
  const [jobCategory, setJobCategory] = useState('Software Engineering');
  const [jobType, setJobType] = useState<Job['employmentType']>('Full-time');
  const [workMode, setWorkMode] = useState<Job['workMode']>('Hybrid');
  const [expLevel, setExpLevel] = useState<Job['experienceLevel']>('Fresher (0-1 yr)');
  const [jobLocation, setJobLocation] = useState('Bengaluru, Karnataka');
  const [salaryLabel, setSalaryLabel] = useState('₹8.0L – ₹12.0L / yr');
  const [skillsText, setSkillsText] = useState('React, TypeScript, REST APIs');
  const [deadline, setDeadline] = useState('2027-01-15');
  const [summary, setSummary] = useState('');

  // Schedule interview form state
  const [intDateTime, setIntDateTime] = useState('2026-12-14 03:00 PM IST');
  const [intType, setIntType] = useState<InterviewItem['interviewType']>('Technical');
  const [meetingLink, setMeetingLink] = useState('');

  const companyId = user?.companyId ?? 'comp-1';
  const company = companies.find((c) => c.id === companyId) ?? companies[0];
  const companyJobs = jobs.filter((j) => j.companyId === company.id);
  const companyJobIds = new Set(companyJobs.map((j) => j.id));
  const companyApps = applications.filter((a) => companyJobIds.has(a.jobId));
  const filteredApps =
    stageFilter === 'all'
      ? companyApps
      : companyApps.filter((a) => a.status === stageFilter);

  const stageAnalytics = PIPELINE_STAGES.map((stage) => ({
    stage,
    count: companyApps.filter((a) => a.status === stage).length,
  }));

  const handleCreateJob = (e: FormEvent) => {
    e.preventDefault();
    createJobPosting({
      companyId: company.id,
      companyName: company.name,
      companyVerified: company.verificationStatus === 'Verified',
      title: jobTitle.trim(),
      category: jobCategory,
      employmentType: jobType,
      workMode,
      experienceLevel: expLevel,
      location: jobLocation.trim(),
      salaryLabel: salaryLabel.trim(),
      skills: skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      deadline,
      summary: summary.trim(),
      responsibilities: [
        'Deliver clean, tested product increments with the engineering squad.',
        'Participate in code reviews and technical documentation.',
      ],
      requirements: [
        'Demonstrated project experience in the listed core skills.',
        'Strong problem-solving and communication skills.',
      ],
    });
    setPostModalOpen(false);
    setJobTitle('');
    setSummary('');
    showToast(t('toast.jobPosted'), 'success');
  };

  const handleScheduleInterview = (e: FormEvent) => {
    e.preventDefault();
    if (!interviewTarget) return;
    scheduleInterview(interviewTarget, intDateTime, intType, meetingLink);
    setInterviewTarget(null);
    setMeetingLink('');
    showToast(t('toast.interviewScheduled'), 'success');
  };

  return (
    <DashboardLayout title={t('recruiter.title')} subtitle={t('recruiter.subtitle')}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['overview', t('recruiter.tabOverview')],
              ['jobs', `${t('recruiter.tabJobs')} (${companyJobs.length})`],
              ['pipeline', `${t('recruiter.tabPipeline')} (${companyApps.length})`],
              ['interviews', `${t('recruiter.tabInterviews')} (${interviews.length})`],
            ] as [RecruiterTab, string][]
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

        <Button
          variant="primary"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => setPostModalOpen(true)}
        >
          {t('recruiter.postNewJob')}
        </Button>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('recruiter.companyStatus')}</span>
                  <Building2 className="h-4 w-4 text-[#2563EB]" />
                </div>
                <p className="text-lg font-extrabold text-[#0B1F45]">{company.name}</p>
                <Badge
                  variant={
                    company.verificationStatus === 'Verified' ? 'success' : 'warning'
                  }
                >
                  <CheckCircle2 className="h-3 w-3" />
                  {company.verificationStatus}
                </Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('recruiter.activeJobs')}</span>
                  <Briefcase className="h-4 w-4 text-[#2563EB]" />
                </div>
                <p className="text-3xl font-extrabold text-[#0B1F45]">
                  {companyJobs.filter((j) => j.status === 'Active').length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('recruiter.totalApplicants')}</span>
                  <Users className="h-4 w-4 text-[#2563EB]" />
                </div>
                <p className="text-3xl font-extrabold text-[#0B1F45]">
                  {companyApps.length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="space-y-1 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{t('recruiter.shortlistedCount')}</span>
                  <Calendar className="h-4 w-4 text-[#2563EB]" />
                </div>
                <p className="text-3xl font-extrabold text-[#2563EB]">
                  {
                    companyApps.filter(
                      (a) =>
                        a.status === 'Shortlisted' || a.status === 'Interview Scheduled'
                    ).length
                  }
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#0B1F45]">
                  {t('recruiter.analyticsTitle')}
                </h2>
                <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stageAnalytics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="stage" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="count" name="Candidates" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'jobs' && (
        <TableWrapper>
          <thead className="bg-[#F4F8FF] text-xs font-bold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Type & Mode</th>
              <th className="px-4 py-3">Compensation</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {companyJobs.map((job) => (
              <tr key={job.id}>
                <td className="px-4 py-3 font-semibold text-[#0B1F45]">{job.title}</td>
                <td className="px-4 py-3 text-slate-600">
                  {job.employmentType} · {job.workMode}
                </td>
                <td className="px-4 py-3 text-slate-600">{job.salaryLabel}</td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      job.status === 'Active'
                        ? 'success'
                        : job.status === 'Pending Moderation'
                        ? 'warning'
                        : 'default'
                    }
                  >
                    {job.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        toggleJobStatus(job.id);
                        showToast(t('toast.jobClosed'), 'info');
                      }}
                    >
                      {job.status === 'Active' ? 'Close' : 'Reopen'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        deleteJobPosting(job.id);
                        showToast('Job posting removed.', 'info');
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-rose-600" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}

      {activeTab === 'pipeline' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#0B1F45]">
              {t('recruiter.pipelineTitle')}
            </h2>
            <div className="w-56">
              <Select
                label={t('recruiter.filterStatus')}
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value)}
                options={[
                  { value: 'all', label: t('common.all') },
                  ...PIPELINE_STAGES.map((s) => ({ value: s, label: s })),
                ]}
              />
            </div>
          </div>

          {filteredApps.length === 0 ? (
            <EmptyState
              title="No candidates in this stage"
              description="Try selecting another pipeline filter."
            />
          ) : (
            <div className="grid gap-4">
              {filteredApps.map((app) => {
                const draftValue = notesDraft[app.id] ?? app.recruiterNotes ?? '';
                return (
                  <Card key={app.id}>
                    <CardContent className="space-y-4 p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-[#0B1F45]">
                              {app.candidateName}
                            </h3>
                            <Badge variant="primary">{app.matchScore}% match</Badge>
                            <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                          </div>
                          <p className="text-xs text-slate-500">
                            Applied for <strong>{app.jobTitle}</strong> on {app.appliedAt} · Resume: {app.resumeFileName}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            aria-label={`Stage for ${app.candidateName}`}
                            value={app.status}
                            onChange={(e) => {
                              updateApplicationStage(
                                app.id,
                                e.target.value as ApplicationStatus
                              );
                              showToast(t('toast.statusUpdated'), 'success');
                            }}
                            className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0B1F45]"
                          >
                            {PIPELINE_STAGES.map((stage) => (
                              <option key={stage} value={stage}>
                                {stage}
                              </option>
                            ))}
                          </select>
                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<Calendar className="h-3.5 w-3.5" />}
                            onClick={() => setInterviewTarget(app)}
                          >
                            {t('recruiter.scheduleInterview')}
                          </Button>
                        </div>
                      </div>

                      <p className="rounded-xl bg-[#F4F8FF] p-3 text-xs text-slate-700">
                        “{app.coverNote}”
                      </p>

                      <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                        <div className="flex-1">
                          <Input
                            label={t('recruiter.privateNotes')}
                            value={draftValue}
                            onChange={(e) =>
                              setNotesDraft((prev) => ({
                                ...prev,
                                [app.id]: e.target.value,
                              }))
                            }
                            placeholder="Add private evaluation notes..."
                          />
                        </div>
                        <Button
                          variant="secondary"
                          size="md"
                          onClick={() => {
                            saveRecruiterNote(app.id, draftValue);
                            showToast(t('toast.noteSaved'), 'success');
                          }}
                        >
                          {t('recruiter.saveNotes')}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'interviews' && (
        <div className="grid gap-4 md:grid-cols-2">
          {interviews.map((item) => (
            <Card key={item.id}>
              <CardContent className="space-y-2 p-5">
                <div className="flex items-center justify-between">
                  <Badge variant="primary">{item.interviewType}</Badge>
                  <Badge variant="success">{item.status}</Badge>
                </div>
                <h3 className="text-base font-bold text-[#0B1F45]">
                  {item.candidateName} — {item.jobTitle}
                </h3>
                <p className="text-xs font-semibold text-[#2563EB]">{item.dateTime}</p>
                <p className="text-xs text-slate-600">Link: {item.meetingLink}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Post New Job Modal */}
      <Modal
        open={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        title={t('recruiter.postNewJob')}
        subtitle={`Publishing as ${company.name}`}
        size="lg"
      >
        <form onSubmit={handleCreateJob} className="space-y-4">
          <Input
            label="Job Title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g. Junior Full-Stack Engineer"
            required
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <Select
              label="Employment Type"
              value={jobType}
              onChange={(e) => setJobType(e.target.value as Job['employmentType'])}
              options={[
                { value: 'Full-time', label: 'Full-time' },
                { value: 'Internship', label: 'Internship' },
                { value: 'Part-time', label: 'Part-time' },
                { value: 'Freelance', label: 'Freelance' },
              ]}
            />
            <Select
              label="Work Mode"
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value as Job['workMode'])}
              options={[
                { value: 'Hybrid', label: 'Hybrid' },
                { value: 'Remote', label: 'Remote' },
                { value: 'Onsite', label: 'Onsite' },
              ]}
            />
            <Select
              label="Experience Level"
              value={expLevel}
              onChange={(e) => setExpLevel(e.target.value as Job['experienceLevel'])}
              options={[
                { value: 'Student / Intern', label: 'Student / Intern' },
                { value: 'Fresher (0-1 yr)', label: 'Fresher (0-1 yr)' },
                { value: 'Early Career (1-3 yrs)', label: 'Early Career (1-3 yrs)' },
                { value: 'Mid-Senior (3-7 yrs)', label: 'Mid-Senior (3-7 yrs)' },
              ]}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Input
              label="Category"
              value={jobCategory}
              onChange={(e) => setJobCategory(e.target.value)}
            />
            <Input
              label="Location"
              value={jobLocation}
              onChange={(e) => setJobLocation(e.target.value)}
              required
            />
            <Input
              label="Salary / Stipend"
              value={salaryLabel}
              onChange={(e) => setSalaryLabel(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              label="Skills (comma-separated)"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              required
            />
            <Input
              label="Application Deadline"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>
          <Textarea
            label="Role Summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Describe responsibilities and team focus..."
            required
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setPostModalOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" variant="primary">
              Publish Job
            </Button>
          </div>
        </form>
      </Modal>

      {/* Schedule Interview Modal */}
      <Modal
        open={Boolean(interviewTarget)}
        onClose={() => setInterviewTarget(null)}
        title={t('recruiter.scheduleInterview')}
        subtitle={
          interviewTarget
            ? `${interviewTarget.candidateName} — ${interviewTarget.jobTitle}`
            : ''
        }
      >
        <form onSubmit={handleScheduleInterview} className="space-y-4">
          <Input
            label="Date & Time"
            value={intDateTime}
            onChange={(e) => setIntDateTime(e.target.value)}
            required
          />
          <Select
            label="Interview Type"
            value={intType}
            onChange={(e) => setIntType(e.target.value as InterviewItem['interviewType'])}
            options={[
              { value: 'Technical', label: 'Technical' },
              { value: 'HR', label: 'HR' },
              { value: 'Portfolio Review', label: 'Portfolio Review' },
              { value: 'Final', label: 'Final' },
            ]}
          />
          <Input
            label="Confirmed Meeting Link (Optional)"
            value={meetingLink}
            onChange={(e) => setMeetingLink(e.target.value)}
            placeholder="https://... or leave blank for TBD"
            hint={t('recruiter.interviewLinkNote')}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setInterviewTarget(null)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" variant="primary">
              Confirm Schedule
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
