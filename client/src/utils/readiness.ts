import type { CandidateProfile, Job } from '@/types';

export interface ReadinessBreakdown {
  totalScore: number;
  profileCompletion: number;
  categories: {
    key: string;
    labelKey: string;
    score: number;
    max: number;
  }[];
  strengths: string[];
  improvements: string[];
}

export function calculateCareerReadiness(profile: CandidateProfile): ReadinessBreakdown {
  const resumeScore = profile.resumeFileName ? 15 : 0;
  const skillsScore = Math.min(20, profile.skills.length * 3);
  const educationScore = profile.education.length > 0 ? 15 : 0;
  const projectsScore = Math.min(15, profile.projects.length * 5);
  const experienceScore =
    profile.experience.length > 0 ? 15 : profile.careerStage === 'student' ? 8 : 5;
  const certsScore = Math.min(10, profile.certifications.length * 5);
  const assessmentScore = Math.min(10, Math.round((profile.assessmentAverage / 100) * 10));

  const totalScore = Math.min(
    100,
    resumeScore +
      skillsScore +
      educationScore +
      projectsScore +
      experienceScore +
      certsScore +
      assessmentScore
  );

  const filledFields = [
    Boolean(profile.fullName),
    Boolean(profile.email),
    Boolean(profile.phone),
    Boolean(profile.location),
    Boolean(profile.headline),
    profile.skills.length >= 3,
    profile.education.length > 0,
    profile.projects.length > 0,
    Boolean(profile.resumeFileName),
    Boolean(profile.githubUrl || profile.linkedInUrl || profile.portfolioUrl),
  ];
  const profileCompletion = Math.round(
    (filledFields.filter(Boolean).length / filledFields.length) * 100
  );

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (resumeScore > 0) strengths.push('Resume uploaded and linked to profile');
  else improvements.push('Upload an up-to-date PDF or DOCX resume');

  if (skillsScore >= 15) strengths.push(`${profile.skills.length} technical & core skills listed`);
  else improvements.push('Add at least 5 relevant technical and domain skills');

  if (projectsScore >= 10) strengths.push('Practical portfolio projects documented');
  else improvements.push('Add verified GitHub or Project Hub deliverables');

  if (certsScore >= 5) strengths.push('Relevant certifications included');
  else improvements.push('Complete a certification or skill badge');

  if (assessmentScore >= 7) strengths.push('Strong skill assessment performance');
  else improvements.push('Complete skill assessments to validate proficiency');

  return {
    totalScore,
    profileCompletion,
    categories: [
      { key: 'resume', labelKey: 'readiness.resume', score: resumeScore, max: 15 },
      { key: 'skills', labelKey: 'readiness.skills', score: skillsScore, max: 20 },
      { key: 'education', labelKey: 'readiness.education', score: educationScore, max: 15 },
      { key: 'projects', labelKey: 'readiness.projects', score: projectsScore, max: 15 },
      { key: 'experience', labelKey: 'readiness.experience', score: experienceScore, max: 15 },
      { key: 'certs', labelKey: 'readiness.certifications', score: certsScore, max: 10 },
      { key: 'assessments', labelKey: 'readiness.assessments', score: assessmentScore, max: 10 },
    ],
    strengths,
    improvements,
  };
}

export function calculateJobMatch(
  profile: CandidateProfile,
  job: Job
): {
  score: number;
  matchingSkills: string[];
  missingSkills: string[];
} {
  const candidateSkillSet = new Set(profile.skills.map((s) => s.toLowerCase()));
  const matchingSkills = job.skills.filter((skill) =>
    candidateSkillSet.has(skill.toLowerCase())
  );
  const missingSkills = job.skills.filter(
    (skill) => !candidateSkillSet.has(skill.toLowerCase())
  );

  const ratio = job.skills.length > 0 ? matchingSkills.length / job.skills.length : 0.5;
  const bonus = profile.resumeFileName ? 10 : 0;
  const score = Math.min(98, Math.max(28, Math.round(ratio * 85 + bonus)));

  return { score, matchingSkills, missingSkills };
}
