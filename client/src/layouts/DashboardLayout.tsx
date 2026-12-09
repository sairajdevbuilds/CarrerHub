import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Briefcase,
  Building2,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DemoBanner } from '@/components/ui/States';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/contexts/AppDataContext';
import { useToast } from '@/contexts/ToastContext';
import type { UserRole } from '@/types';
import { cn } from '@/utils/cn';

interface DashboardLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function DashboardLayout({ title, subtitle, children }: DashboardLayoutProps) {
  const { t } = useTranslation();
  const { user, loginAsDemoRole, logout } = useAuth();
  const { notifications, markNotificationRead } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const sidebarLinks = [
    {
      to: '/dashboard/candidate',
      label: t('nav.candidateDashboard'),
      icon: UserCheck,
    },
    {
      to: '/dashboard/recruiter',
      label: t('nav.recruiterDashboard'),
      icon: Building2,
    },
    {
      to: '/dashboard/admin',
      label: t('nav.adminDashboard'),
      icon: ShieldCheck,
    },
    {
      to: '/jobs',
      label: t('nav.exploreJobs'),
      icon: Briefcase,
    },
    {
      to: '/',
      label: t('nav.home'),
      icon: Home,
    },
  ];

  const handleQuickRoleSwitch = (role: UserRole, path: string) => {
    const switched = loginAsDemoRole(role);
    showToast(t('toast.signedIn', { name: switched.name }), 'info');
    navigate(path);
    setSidebarOpen(false);
  };

  const handleSignOut = () => {
    logout();
    showToast(t('toast.signedOut'), 'info');
    navigate('/');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#0B1F45] px-4 py-6 text-slate-200">
      <div className="space-y-6">
        <Link to="/" className="block px-2">
          <BrandLogo size="md" theme="dark" />
        </Link>

        {user && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-sm font-bold text-white">
                {user.avatarInitials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{user.name}</p>
                <p className="truncate text-xs text-sky-300">
                  {user.role.replace('_', ' ').toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        )}

        <nav className="space-y-1" aria-label="Dashboard navigation">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
            {t('common.demoMode')}
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Switch preview role:
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => handleQuickRoleSwitch('candidate', '/dashboard/candidate')}
              className="rounded-lg bg-white/10 px-2.5 py-1.5 text-left text-xs font-medium text-white hover:bg-white/20"
            >
              Candidate Preview
            </button>
            <button
              type="button"
              onClick={() => handleQuickRoleSwitch('recruiter', '/dashboard/recruiter')}
              className="rounded-lg bg-white/10 px-2.5 py-1.5 text-left text-xs font-medium text-white hover:bg-white/20"
            >
              Recruiter Preview
            </button>
            <button
              type="button"
              onClick={() => handleQuickRoleSwitch('super_admin', '/dashboard/admin')}
              className="rounded-lg bg-white/10 px-2.5 py-1.5 text-left text-xs font-medium text-white hover:bg-white/20"
            >
              Admin Preview
            </button>
          </div>
        </div>
      </div>

      <Button
        variant="ghost"
        className="w-full justify-start text-slate-200 hover:bg-white/10 hover:text-white"
        leftIcon={<LogOut className="h-4 w-4" />}
        onClick={handleSignOut}
      >
        {t('common.signOut')}
      </Button>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F4F8FF]">
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="relative h-full w-72"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </div>
          <div className="flex-1 bg-slate-900/50 backdrop-blur-sm" />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open dashboard menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-[#0B1F45] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <LayoutDashboard className="h-4 w-4 text-[#2563EB]" />
                  <h1 className="text-lg font-bold text-[#0B1F45] sm:text-xl">{title}</h1>
                  <Badge variant="demo">{t('common.demoMode')}</Badge>
                </div>
                <p className="text-xs text-slate-500 sm:text-sm">{subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <LanguageSwitcher />
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label={t('common.notifications')}
                  className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                >
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 z-40 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-elevated">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#0B1F45]">
                        {t('common.notifications')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-xs text-slate-400 hover:text-slate-600"
                      >
                        {t('common.close')}
                      </button>
                    </div>
                    <div className="max-h-64 space-y-2 overflow-y-auto">
                      {notifications.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => markNotificationRead(item.id)}
                          className={cn(
                            'w-full rounded-xl border p-2.5 text-left transition-colors',
                            item.read
                              ? 'border-slate-100 bg-slate-50/70'
                              : 'border-blue-100 bg-[#F4F8FF]'
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#0B1F45]">
                              {item.title}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {item.createdAt}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600">{item.message}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6">
          <DemoBanner
            label={t('common.demoBannerTitle')}
            message={t('common.demoDataNote')}
          />
          {children}
        </main>
      </div>
    </div>
  );
}
