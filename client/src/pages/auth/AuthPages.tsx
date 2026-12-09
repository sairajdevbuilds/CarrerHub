import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Building2, CheckCircle2, Lock, Mail, ShieldAlert, User, UserCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input, Select } from '@/components/ui/FormControls';
import { DemoBanner } from '@/components/ui/States';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import type { CareerStage, UserRole } from '@/types';

function routeForRole(role: UserRole): string {
  if (role === 'recruiter' || role === 'company_admin') return '/dashboard/recruiter';
  if (role === 'super_admin') return '/dashboard/admin';
  return '/dashboard/candidate';
}

export function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { loginWithEmail, loginAsDemoRole } = useAuth();
  const { showToast } = useToast();

  const schema = z.object({
    email: z.string().email(t('auth.validation.emailInvalid')),
    password: z.string().min(8, t('auth.validation.passwordMin')),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (data: FormValues) => {
    const signedIn = loginWithEmail(data.email);
    showToast(t('toast.signedIn', { name: signedIn.name }), 'success');
    navigate(routeForRole(signedIn.role));
  };

  const handleDemoAccess = (role: UserRole) => {
    const demoUser = loginAsDemoRole(role);
    showToast(t('toast.signedIn', { name: demoUser.name }), 'info');
    navigate(routeForRole(demoUser.role));
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6 lg:grid lg:grid-cols-5 lg:items-start">
      <Card className="lg:col-span-3">
        <CardContent className="space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            <BrandLogo size="sm" />
            <h1 className="pt-2 text-2xl font-extrabold text-[#0B1F45]">
              {t('auth.loginTitle')}
            </h1>
            <p className="text-sm text-slate-600">{t('auth.loginSubtitle')}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label={t('auth.email')}
              type="email"
              placeholder="you@example.com"
              leftIcon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              {...register('email')}
              required
            />
            <Input
              label={t('auth.password')}
              type="password"
              placeholder="••••••••"
              leftIcon={<Lock className="h-4 w-4" />}
              error={errors.password?.message}
              {...register('password')}
              required
            />

            <div className="flex items-center justify-end">
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                {t('auth.forgotLink')}
              </Link>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              {t('auth.signInBtn')}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-600">
            {t('auth.noAccount')}{' '}
            <Link to="/register" className="font-semibold text-[#2563EB] hover:underline">
              {t('nav.register')}
            </Link>
          </p>
        </CardContent>
      </Card>

      <Card className="border-indigo-200 bg-gradient-to-b from-white to-[#F4F8FF] lg:col-span-2">
        <CardContent className="space-y-4 p-6">
          <Badge variant="demo">{t('common.demoBannerTitle')}</Badge>
          <div>
            <h2 className="text-lg font-bold text-[#0B1F45]">
              {t('auth.demoQuickAccess')}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {t('auth.demoQuickNote')}
            </p>
          </div>
          <div className="space-y-2.5">
            {[
              { role: 'candidate' as UserRole, label: 'Candidate (Aarav Kulkarni)', sub: 'Fresher · Pune' },
              { role: 'recruiter' as UserRole, label: 'Recruiter (Neha Deshmukh)', sub: 'CloudPulse Systems' },
              { role: 'company_admin' as UserRole, label: 'Company Admin (Rohan Mehta)', sub: 'CloudPulse Systems' },
              { role: 'super_admin' as UserRole, label: 'Platform Super Admin (Vikram Iyer)', sub: 'Trust & Moderation' },
            ].map((item) => (
              <button
                key={item.role}
                type="button"
                onClick={() => handleDemoAccess(item.role)}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-3 text-left transition-all hover:border-[#2563EB] hover:shadow-sm"
              >
                <div>
                  <p className="text-xs font-bold text-[#0B1F45]">{item.label}</p>
                  <p className="text-[11px] text-slate-500">{item.sub}</p>
                </div>
                <span className="text-xs font-semibold text-[#2563EB]">Open →</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { registerAccount } = useAuth();
  const { showToast } = useToast();

  const [selectedRole, setSelectedRole] = useState<'candidate' | 'recruiter'>('candidate');

  const schema = z
    .object({
      fullName: z.string().min(2, t('auth.validation.nameMin')),
      email: z.string().email(t('auth.validation.emailInvalid')),
      password: z.string().min(8, t('auth.validation.passwordMin')),
      confirmPassword: z.string().min(8, t('auth.validation.passwordMin')),
      careerStage: z.enum(['student', 'fresher', 'experienced']).optional(),
      companyName: z.string().optional(),
      companyCity: z.string().optional(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ['confirmPassword'],
      message: t('auth.validation.passwordsMismatch'),
    })
    .refine(
      (data) =>
        selectedRole !== 'recruiter' || Boolean(data.companyName && data.companyName.trim().length >= 2),
      {
        path: ['companyName'],
        message: t('auth.validation.companyRequired'),
      }
    );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      careerStage: 'fresher',
      companyName: '',
      companyCity: '',
    },
  });

  const onSubmit = (data: FormValues) => {
    const created = registerAccount({
      name: data.fullName,
      email: data.email,
      role: selectedRole,
      careerStage: (data.careerStage as CareerStage) ?? 'fresher',
      companyName: data.companyName,
    });
    showToast(t('toast.registered'), 'success');
    navigate(routeForRole(created.role));
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Card>
        <CardContent className="space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            <BrandLogo size="sm" />
            <h1 className="pt-2 text-2xl font-extrabold text-[#0B1F45]">
              {t('auth.registerTitle')}
            </h1>
            <p className="text-sm text-slate-600">{t('auth.registerSubtitle')}</p>
          </div>

          {/* Role Toggle (Candidate / Recruiter only — no Admin self-assignment) */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedRole('candidate')}
              className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition-all ${
                selectedRole === 'candidate'
                  ? 'border-[#2563EB] bg-[#F4F8FF] text-[#0B1F45] ring-2 ring-[#2563EB]/20'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <UserCheck className="h-5 w-5 shrink-0 text-[#2563EB]" />
              <span className="text-xs font-bold sm:text-sm">{t('auth.candidateRole')}</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole('recruiter')}
              className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition-all ${
                selectedRole === 'recruiter'
                  ? 'border-[#2563EB] bg-[#F4F8FF] text-[#0B1F45] ring-2 ring-[#2563EB]/20'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Building2 className="h-5 w-5 shrink-0 text-[#2563EB]" />
              <span className="text-xs font-bold sm:text-sm">{t('auth.recruiterRole')}</span>
            </button>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1F45]" />
            <span>{t('auth.adminGuardNote')}</span>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label={t('auth.fullName')}
              leftIcon={<User className="h-4 w-4" />}
              error={errors.fullName?.message}
              {...register('fullName')}
              required
            />
            <Input
              label={t('auth.email')}
              type="email"
              leftIcon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              {...register('email')}
              required
            />

            {selectedRole === 'candidate' ? (
              <Select
                label={t('auth.careerStage')}
                error={errors.careerStage?.message}
                {...register('careerStage')}
                options={[
                  { value: 'student', label: t('auth.stageStudent') },
                  { value: 'fresher', label: t('auth.stageFresher') },
                  { value: 'experienced', label: t('auth.stageExperienced') },
                ]}
              />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  label={t('auth.companyName')}
                  error={errors.companyName?.message}
                  {...register('companyName')}
                  required
                />
                <Input
                  label={t('auth.companyLocation')}
                  error={errors.companyCity?.message}
                  {...register('companyCity')}
                />
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                label={t('auth.password')}
                type="password"
                error={errors.password?.message}
                {...register('password')}
                required
              />
              <Input
                label={t('auth.confirmPassword')}
                type="password"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
                required
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              {t('auth.createAccountBtn')}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-600">
            {t('auth.hasAccount')}{' '}
            <Link to="/login" className="font-semibold text-[#2563EB] hover:underline">
              {t('nav.login')}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [sentTo, setSentTo] = useState<string | null>(null);

  const schema = z.object({
    email: z.string().email(t('auth.validation.emailInvalid')),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ email: string }>({
    resolver: zodResolver(schema),
  });

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <Card>
        <CardContent className="space-y-5 p-6 sm:p-8">
          <BrandLogo size="sm" />
          <div>
            <h1 className="text-2xl font-extrabold text-[#0B1F45]">
              {t('auth.forgotTitle')}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t('auth.forgotSubtitle')}</p>
          </div>

          <DemoBanner label={t('common.demoBannerTitle')} message={t('common.demoDataNote')} />

          {sentTo ? (
            <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Instructions Queued (Demo)</span>
              </div>
              <p>
                If an account exists for <strong>{sentTo}</strong>, recovery steps would be dispatched in Phase 2 email integration.
              </p>
              <Link to="/login" className="inline-block font-semibold text-[#2563EB] hover:underline">
                {t('nav.login')}
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit((data) => setSentTo(data.email))}
              className="space-y-4"
              noValidate
            >
              <Input
                label={t('auth.email')}
                type="email"
                leftIcon={<Mail className="h-4 w-4" />}
                error={errors.email?.message}
                {...register('email')}
                required
              />
              <Button type="submit" variant="primary" className="w-full">
                {t('auth.sendResetBtn')}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
