import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import {
  DEMO_COMPANIES,
  DEMO_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CANDIDATE_PROFILE,
  INITIAL_INTERVIEWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PLATFORM_USERS,
  INITIAL_REPORTS,
} from '@/data/demoData';
import type {
  Application,
  ApplicationStatus,
  AuditLogEntry,
  CandidateProfile,
  Company,
  InterviewItem,
  Job,
  NotificationItem,
  PlatformReport,
  PlatformUserSummary,
  VerificationStatus,
} from '@/types';
import { calculateJobMatch } from '@/utils/readiness';
import { detectJobTrustSignals } from '@/utils/safetyCheck';

interface NewJobInput {
  companyId: string;
  companyName: string;
  companyVerified: boolean;
  title: string;
  category: string;
  employmentType: Job['employmentType'];
  workMode: Job['workMode'];
  experienceLevel: Job['experienceLevel'];
  location: string;
  salaryLabel: string;
  skills: string[];
  deadline: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

interface AppDataContextValue {
  jobs: Job[];
  companies: Company[];
  candidateProfile: CandidateProfile;
  applications: Application[];
  savedJobIds: string[];
  interviews: InterviewItem[];
  notifications: NotificationItem[];
  reports: PlatformReport[];
  auditLogs: AuditLogEntry[];
  platformUsers: PlatformUserSummary[];
  toggleSaveJob: (jobId: string) => boolean;
  hasAppliedToJob: (jobId: string) => boolean;
  applyToJob: (job: Job, resumeFileName: string, coverNote: string) => boolean;
  withdrawApplication: (applicationId: string) => void;
  updateCandidateProfile: (next: CandidateProfile) => void;
  markNotificationRead: (notificationId: string) => void;
  reportSuspiciousTarget: (
    targetType: PlatformReport['targetType'],
    targetId: string,
    targetTitle: string,
    reason: string,
    details: string,
    reportedBy: string
  ) => void;
  createJobPosting: (input: NewJobInput) => Job;
  toggleJobStatus: (jobId: string) => void;
  deleteJobPosting: (jobId: string) => void;
  updateApplicationStage: (applicationId: string, status: ApplicationStatus) => void;
  saveRecruiterNote: (applicationId: string, note: string) => void;
  scheduleInterview: (
    application: Application,
    dateTime: string,
    interviewType: InterviewItem['interviewType'],
    meetingLink: string
  ) => void;
  updateCompanyVerification: (
    companyId: string,
    status: VerificationStatus,
    actorName: string
  ) => void;
  moderateJobStatus: (
    jobId: string,
    status: Job['status'],
    actorName: string
  ) => void;
  updateReportStatus: (
    reportId: string,
    status: PlatformReport['status'],
    actorName: string
  ) => void;
  togglePlatformUserStatus: (userId: string, actorName: string) => void;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(DEMO_JOBS);
  const [companies, setCompanies] = useState<Company[]>(DEMO_COMPANIES);
  const [candidateProfile, setCandidateProfile] = useState<CandidateProfile>(
    INITIAL_CANDIDATE_PROFILE
  );
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(['job-1', 'job-3']);
  const [interviews, setInterviews] = useState<InterviewItem[]>(INITIAL_INTERVIEWS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [reports, setReports] = useState<PlatformReport[]>(INITIAL_REPORTS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [platformUsers, setPlatformUsers] = useState<PlatformUserSummary[]>(
    INITIAL_PLATFORM_USERS
  );

  const appendAudit = useCallback(
    (actor: string, role: AuditLogEntry['role'], action: string, target: string) => {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          actor,
          role,
          action,
          target,
          timestamp: new Date().toLocaleString(),
          isDemo: true,
        },
        ...prev,
      ]);
    },
    []
  );

  const toggleSaveJob = useCallback((jobId: string): boolean => {
    let added = false;
    setSavedJobIds((prev) => {
      if (prev.includes(jobId)) {
        added = false;
        return prev.filter((id) => id !== jobId);
      }
      added = true;
      return [...prev, jobId];
    });
    return added;
  }, []);

  const hasAppliedToJob = useCallback(
    (jobId: string): boolean =>
      applications.some(
        (app) =>
          app.jobId === jobId &&
          app.candidateId === candidateProfile.id &&
          app.status !== 'Withdrawn'
      ),
    [applications, candidateProfile.id]
  );

  const applyToJob = useCallback(
    (job: Job, resumeFileName: string, coverNote: string): boolean => {
      if (hasAppliedToJob(job.id)) {
        return false;
      }
      const match = calculateJobMatch(candidateProfile, job);
      const newApp: Application = {
        id: `app-${Date.now()}`,
        jobId: job.id,
        candidateId: candidateProfile.id,
        candidateName: candidateProfile.fullName,
        jobTitle: job.title,
        companyName: job.companyName,
        appliedAt: new Date().toISOString().slice(0, 10),
        status: 'Applied',
        resumeFileName: resumeFileName || candidateProfile.resumeFileName,
        coverNote,
        matchScore: match.score,
        isDemo: true,
      };
      setApplications((prev) => [newApp, ...prev]);
      setJobs((prev) =>
        prev.map((j) =>
          j.id === job.id ? { ...j, applicantsCount: j.applicantsCount + 1 } : j
        )
      );
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: 'Application Submitted',
          message: `You applied for ${job.title} at ${job.companyName}.`,
          createdAt: 'Just now',
          read: false,
          category: 'application',
        },
        ...prev,
      ]);
      return true;
    },
    [candidateProfile, hasAppliedToJob]
  );

  const withdrawApplication = useCallback((applicationId: string) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, status: 'Withdrawn' } : app
      )
    );
  }, []);

  const updateCandidateProfile = useCallback((next: CandidateProfile) => {
    setCandidateProfile(next);
  }, []);

  const markNotificationRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  }, []);

  const reportSuspiciousTarget = useCallback(
    (
      targetType: PlatformReport['targetType'],
      targetId: string,
      targetTitle: string,
      reason: string,
      details: string,
      reportedBy: string
    ) => {
      setReports((prev) => [
        {
          id: `rep-${Date.now()}`,
          targetType,
          targetId,
          targetTitle,
          reason,
          details,
          reportedBy,
          createdAt: new Date().toISOString().slice(0, 10),
          severity: reason.toLowerCase().includes('fee') ? 'High' : 'Medium',
          status: 'Open',
          isDemo: true,
        },
        ...prev,
      ]);
    },
    []
  );

  const createJobPosting = useCallback((input: NewJobInput): Job => {
    const signals = detectJobTrustSignals(`${input.title} ${input.summary}`);
    const city = input.location.split(',')[0]?.trim() || input.location;
    const state = input.location.split(',')[1]?.trim() || 'India';
    const created: Job = {
      id: `job-${Date.now()}`,
      companyId: input.companyId,
      companyName: input.companyName,
      companyVerified: input.companyVerified,
      title: input.title,
      category: input.category,
      employmentType: input.employmentType,
      workMode: input.workMode,
      experienceLevel: input.experienceLevel,
      targetStage: input.experienceLevel.includes('Fresher') || input.experienceLevel.includes('Student')
        ? 'Fresher'
        : 'Experienced',
      location: input.location,
      city,
      state,
      salaryMin: 500000,
      salaryMax: 900000,
      salaryPeriod: input.employmentType === 'Internship' ? 'month' : 'year',
      salaryLabel: input.salaryLabel,
      salaryDataType: 'Verified',
      skills: input.skills,
      postedAt: new Date().toISOString().slice(0, 10),
      postedDaysAgo: 0,
      deadline: input.deadline,
      summary: input.summary,
      responsibilities: input.responsibilities,
      requirements: input.requirements,
      benefits: ['Structured onboarding', 'Transparent evaluation'],
      status: signals.length > 0 ? 'Pending Moderation' : 'Active',
      trustSignals: signals,
      applicantsCount: 0,
      isFeatured: true,
      isLocalOpportunity: true,
      isDemo: true,
    };
    setJobs((prev) => [created, ...prev]);
    return created;
  }, []);

  const toggleJobStatus = useCallback((jobId: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, status: j.status === 'Active' ? 'Closed' : 'Active' }
          : j
      )
    );
  }, []);

  const deleteJobPosting = useCallback((jobId: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== jobId));
  }, []);

  const updateApplicationStage = useCallback(
    (applicationId: string, status: ApplicationStatus) => {
      setApplications((prev) =>
        prev.map((app) => (app.id === applicationId ? { ...app, status } : app))
      );
    },
    []
  );

  const saveRecruiterNote = useCallback((applicationId: string, note: string) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, recruiterNotes: note } : app
      )
    );
  }, []);

  const scheduleInterview = useCallback(
    (
      application: Application,
      dateTime: string,
      interviewType: InterviewItem['interviewType'],
      meetingLink: string
    ) => {
      const nextInterview: InterviewItem = {
        id: `int-${Date.now()}`,
        applicationId: application.id,
        jobTitle: application.jobTitle,
        companyName: application.companyName,
        candidateName: application.candidateName,
        dateTime,
        interviewType,
        meetingLink: meetingLink.trim() || 'TBD (To be confirmed by recruiter)',
        status: 'Scheduled',
        isDemo: true,
      };
      setInterviews((prev) => [nextInterview, ...prev]);
      setApplications((prev) =>
        prev.map((app) =>
          app.id === application.id ? { ...app, status: 'Interview Scheduled' } : app
        )
      );
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: 'Interview Scheduled',
          message: `${interviewType} interview scheduled for ${application.jobTitle} on ${dateTime}.`,
          createdAt: 'Just now',
          read: false,
          category: 'interview',
        },
        ...prev,
      ]);
    },
    []
  );

  const updateCompanyVerification = useCallback(
    (companyId: string, status: VerificationStatus, actorName: string) => {
      setCompanies((prev) =>
        prev.map((c) => (c.id === companyId ? { ...c, verificationStatus: status } : c))
      );
      setJobs((prev) =>
        prev.map((j) =>
          j.companyId === companyId ? { ...j, companyVerified: status === 'Verified' } : j
        )
      );
      appendAudit(actorName, 'super_admin', `Set company verification to ${status}`, companyId);
    },
    [appendAudit]
  );

  const moderateJobStatus = useCallback(
    (jobId: string, status: Job['status'], actorName: string) => {
      setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, status } : j)));
      appendAudit(actorName, 'super_admin', `Moderated job status -> ${status}`, jobId);
    },
    [appendAudit]
  );

  const updateReportStatus = useCallback(
    (reportId: string, status: PlatformReport['status'], actorName: string) => {
      setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
      appendAudit(actorName, 'super_admin', `Updated report status -> ${status}`, reportId);
    },
    [appendAudit]
  );

  const togglePlatformUserStatus = useCallback(
    (userId: string, actorName: string) => {
      setPlatformUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' }
            : u
        )
      );
      appendAudit(actorName, 'super_admin', 'Toggled user account status', userId);
    },
    [appendAudit]
  );

  return (
    <AppDataContext.Provider
      value={{
        jobs,
        companies,
        candidateProfile,
        applications,
        savedJobIds,
        interviews,
        notifications,
        reports,
        auditLogs,
        platformUsers,
        toggleSaveJob,
        hasAppliedToJob,
        applyToJob,
        withdrawApplication,
        updateCandidateProfile,
        markNotificationRead,
        reportSuspiciousTarget,
        createJobPosting,
        toggleJobStatus,
        deleteJobPosting,
        updateApplicationStage,
        saveRecruiterNote,
        scheduleInterview,
        updateCompanyVerification,
        moderateJobStatus,
        updateReportStatus,
        togglePlatformUserStatus,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
