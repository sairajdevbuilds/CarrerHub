export type LanguageCode = 'en' | 'hi' | 'mr';

export type UserRole = 'candidate' | 'recruiter' | 'company_admin' | 'super_admin';

export type CareerStage = 'student' | 'fresher' | 'experienced';

export type EmploymentType =
  | 'Full-time'
  | 'Part-time'
  | 'Internship'
  | 'Freelance';

export type WorkMode = 'Remote' | 'Hybrid' | 'Onsite';

export type ExperienceLevel =
  | 'Student / Intern'
  | 'Fresher (0-1 yr)'
  | 'Early Career (1-3 yrs)'
  | 'Mid-Senior (3-7 yrs)';

export type ApplicationStatus =
  | 'Applied'
  | 'Under Review'
  | 'Shortlisted'
  | 'Interview Scheduled'
  | 'Selected'
  | 'Rejected'
  | 'Withdrawn';

export type VerificationStatus = 'Verified' | 'Pending' | 'Flagged';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  careerStage?: CareerStage;
  companyId?: string;
  companyName?: string;
  avatarInitials: string;
  isDemo: boolean;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  size: string;
  founded: string;
  website: string;
  careersUrl: string;
  verificationStatus: VerificationStatus;
  description: string;
  cultureHighlights: string[];
  rating: number;
  reviewCount: number;
  logoColor: string;
  isDemo: boolean;
}

export interface Job {
  id: string;
  companyId: string;
  companyName: string;
  companyVerified: boolean;
  title: string;
  category: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  experienceLevel: ExperienceLevel;
  targetStage: 'Fresher' | 'Experienced' | 'All';
  location: string;
  city: string;
  state: string;
  salaryMin: number;
  salaryMax: number;
  salaryPeriod: 'year' | 'month';
  salaryLabel: string;
  salaryDataType: 'Verified' | 'Estimated';
  skills: string[];
  postedAt: string;
  postedDaysAgo: number;
  deadline: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  status: 'Active' | 'Closed' | 'Pending Moderation';
  trustSignals: string[];
  applicantsCount: number;
  isFeatured: boolean;
  isLocalOpportunity: boolean;
  isDemo: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  grade: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  summary: string;
}

export interface PortfolioProjectItem {
  id: string;
  title: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  verifiedViaHub: boolean;
}

export interface CandidateProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  careerStage: CareerStage;
  headline: string;
  avatarInitials: string;
  skills: string[];
  languages: string[];
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: PortfolioProjectItem[];
  certifications: string[];
  assessmentAverage: number;
  assessmentsCompleted: number;
  linkedInUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  resumeFileName: string;
  resumeUpdatedAt: string;
  portfolioPublic: boolean;
  isDemo: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  candidateName: string;
  jobTitle: string;
  companyName: string;
  appliedAt: string;
  status: ApplicationStatus;
  resumeFileName: string;
  coverNote: string;
  matchScore: number;
  recruiterNotes?: string;
  isDemo: boolean;
}

export interface InterviewItem {
  id: string;
  applicationId: string;
  jobTitle: string;
  companyName: string;
  candidateName: string;
  dateTime: string;
  interviewType: 'Technical' | 'HR' | 'Portfolio Review' | 'Final';
  meetingLink: string;
  status: 'Scheduled' | 'Completed' | 'Rescheduled';
  feedback?: string;
  isDemo: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  category: 'application' | 'interview' | 'recommendation' | 'safety' | 'system';
}

export interface SkillProgressPoint {
  skill: string;
  score: number;
  target: number;
}

export interface RoadmapMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  status: 'completed' | 'in_progress' | 'upcoming';
}

export interface PlatformReport {
  id: string;
  targetType: 'Job' | 'User' | 'Company';
  targetId: string;
  targetTitle: string;
  reason: string;
  details: string;
  reportedBy: string;
  createdAt: string;
  severity: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Reviewed' | 'Dismissed' | 'Action Taken';
  isDemo: boolean;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: UserRole;
  action: string;
  target: string;
  timestamp: string;
  isDemo: boolean;
}

export interface PlatformUserSummary {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Suspended' | 'Pending';
  joinedAt: string;
  isDemo: boolean;
}

export interface ResourceArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  isDemo: boolean;
}

export interface SkillTrack {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  questionsCount: number;
  completed: boolean;
  bestScore?: number;
  isDemo: boolean;
}

export interface ProjectTask {
  id: string;
  title: string;
  provider: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  skills: string[];
  description: string;
  isDemo: boolean;
}

export interface MentorProfile {
  id: string;
  name: string;
  title: string;
  organization: string;
  expertise: string[];
  languages: string[];
  availability: string;
  rating: number;
  sessionsCompleted: number;
  isDemo: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  stage: string;
  quote: string;
  isDemo: boolean;
}
