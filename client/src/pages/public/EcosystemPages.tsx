import { useState } from 'react';
import type { FormEvent } from 'react';
import { Award, BookOpen, CheckCircle2, Clock, FolderGit2, ShieldCheck, Star, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input, Textarea } from '@/components/ui/FormControls';
import { DemoBanner } from '@/components/ui/States';
import { useToast } from '@/contexts/ToastContext';
import {
  DEMO_MENTORS,
  DEMO_PROJECTS,
  DEMO_RESOURCES,
  DEMO_SKILL_TRACKS,
} from '@/data/demoData';

export function SkillHubPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
          {t('nav.skillHub')}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t('home.skillProjectSubtitle')}</p>
      </div>
      <DemoBanner label={t('common.demoBannerTitle')} message={t('common.demoDataNote')} />
      <div className="grid gap-5 md:grid-cols-2">
        {DEMO_SKILL_TRACKS.map((track) => (
          <Card key={track.id} hoverable>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="primary">{track.category}</Badge>
                    <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-[#0B1F45]">{track.title}</h2>
                </div>
                {track.completed ? (
                  <Badge variant="success">Best: {track.bestScore}%</Badge>
                ) : (
                  <Badge variant="default">{track.difficulty}</Badge>
                )}
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {track.durationMinutes} mins
                </span>
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" />
                  {track.questionsCount} questions
                </span>
              </div>
              <Button
                variant={track.completed ? 'outline' : 'primary'}
                size="sm"
                onClick={() =>
                  showToast(
                    `Assessment preview "${track.title}" queued for Phase 5 interactive runner.`,
                    'info'
                  )
                }
              >
                {track.completed ? 'Review Assessment' : 'Preview Challenge'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function ProjectHubPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [appliedTasks, setAppliedTasks] = useState<string[]>([]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
          {t('nav.projectHub')}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Practical real-world mini-internship tasks to build verified portfolio evidence—never fake work experience.
        </p>
      </div>
      <DemoBanner label={t('common.demoBannerTitle')} message={t('common.demoDataNote')} />
      <div className="grid gap-5 md:grid-cols-3">
        {DEMO_PROJECTS.map((task) => {
          const joined = appliedTasks.includes(task.id);
          return (
            <Card key={task.id} hoverable className="flex flex-col justify-between">
              <CardContent className="flex h-full flex-col justify-between gap-4 p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="sky">{task.category}</Badge>
                    <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
                  </div>
                  <h2 className="text-lg font-bold text-[#0B1F45]">{task.title}</h2>
                  <p className="text-xs font-semibold text-[#2563EB]">{task.provider}</p>
                  <p className="text-sm text-slate-600">{task.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {task.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg bg-[#F4F8FF] px-2 py-1 text-xs font-medium text-[#0B1F45]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-500">
                    ~{task.estimatedHours} hrs · {task.difficulty}
                  </span>
                  <Button
                    variant={joined ? 'outline' : 'primary'}
                    size="sm"
                    leftIcon={<FolderGit2 className="h-4 w-4" />}
                    onClick={() => {
                      if (!joined) setAppliedTasks((p) => [...p, task.id]);
                      showToast(
                        joined
                          ? 'Already joined this demo project task.'
                          : `Joined demo task: ${task.title}`,
                        'success'
                      );
                    }}
                  >
                    {joined ? 'Joined' : 'Start Task'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function MentorsPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
          {t('nav.mentors')}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Connect with verified industry mentors for career guidance while protecting personal contact details.
        </p>
      </div>
      <DemoBanner label={t('common.demoBannerTitle')} message={t('common.demoDataNote')} />
      <div className="grid gap-5 md:grid-cols-2">
        {DEMO_MENTORS.map((mentor) => (
          <Card key={mentor.id} hoverable>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#0B1F45]">{mentor.name}</h2>
                  <p className="text-xs text-slate-500">
                    {mentor.title} · {mentor.organization}
                  </p>
                </div>
                <Badge variant="success">
                  <Star className="h-3 w-3 fill-current" />
                  {mentor.rating}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {mentor.expertise.map((item) => (
                  <Badge key={item} variant="primary">
                    {item}
                  </Badge>
                ))}
              </div>
              <div className="space-y-1 text-xs text-slate-600">
                <p>Languages: {mentor.languages.join(', ')}</p>
                <p>Availability: {mentor.availability}</p>
                <p>Completed demo sessions: {mentor.sessionsCompleted}</p>
              </div>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Users className="h-4 w-4" />}
                onClick={() =>
                  showToast(
                    `Mentorship request preview created for ${mentor.name}.`,
                    'success'
                  )
                }
              >
                Request Session
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function ResourcesPage() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B1F45] sm:text-3xl">
          {t('nav.resources')}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Curated guides for resume clarity, job safety, and interview readiness.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {DEMO_RESOURCES.map((article) => (
          <Card key={article.id}>
            <CardContent className="space-y-3 p-6">
              <div className="flex items-center justify-between">
                <Badge variant="primary">{article.category}</Badge>
                <span className="text-xs text-slate-400">{article.readTime}</span>
              </div>
              <h2 className="text-base font-bold text-[#0B1F45]">{article.title}</h2>
              <p className="text-sm text-slate-600">{article.summary}</p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>CareerSetu Guide (Demo)</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <Card>
        <CardContent className="space-y-4 p-8">
          <Badge variant="primary">About CareerSetu AI</Badge>
          <h1 className="text-3xl font-extrabold text-[#0B1F45]">
            From Learning to Earning – One Complete Platform.
          </h1>
          <p className="text-sm leading-relaxed text-slate-700">
            CareerSetu AI bridges students, fresh graduates, experienced professionals, recruiters, verified companies, mentors, and administrators in one multilingual ecosystem supporting English, हिन्दी, and मराठी.
          </p>
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <div className="rounded-xl bg-[#F4F8FF] p-4">
              <ShieldCheck className="h-5 w-5 text-[#2563EB]" />
              <h2 className="mt-2 text-sm font-bold text-[#0B1F45]">Trust & Transparency</h2>
              <p className="mt-1 text-xs text-slate-600">
                Clear distinction between verified data, estimated ranges, and demo previews—never fabricated job metrics.
              </p>
            </div>
            <div className="rounded-xl bg-[#F4F8FF] p-4">
              <CheckCircle2 className="h-5 w-5 text-[#2563EB]" />
              <h2 className="mt-2 text-sm font-bold text-[#0B1F45]">Proof of Skills</h2>
              <p className="mt-1 text-xs text-slate-600">
                Skill assessments and practical project submissions help candidates prove ability beyond static resumes.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function ContactPage() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    showToast('Inquiry recorded in Phase 1 demo mode.', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Card>
        <CardContent className="space-y-5 p-8">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0B1F45]">Contact CareerSetu AI</h1>
            <p className="mt-1 text-sm text-slate-600">
              Questions about employer verification, partnerships, or accessibility? Send us a note.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Textarea label="Message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required />
            <Button type="submit" variant="primary">Send Message</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export function LegalPage({ mode }: { mode: 'privacy' | 'terms' }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Card>
        <CardContent className="space-y-4 p-8">
          <Badge variant="demo">Phase 1 Policy Draft</Badge>
          <h1 className="text-2xl font-extrabold text-[#0B1F45]">
            {mode === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            {mode === 'privacy'
              ? 'CareerSetu AI protects candidate resumes, contact details, and private recruiter notes using role-based access controls. Public users cannot self-assign administrator roles, and AI provider credentials remain strictly server-side.'
              : 'Employers using CareerSetu AI agree to accurate job descriptions, zero upfront registration fees from candidates, and transparent verification checks. Suspicious listings are subject to Trust & Safety review.'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
