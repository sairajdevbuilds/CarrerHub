import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { cn } from '@/utils/cn';

function getDashboardRoute(role: string): string {
  if (role === 'recruiter' || role === 'company_admin') return '/dashboard/recruiter';
  if (role === 'super_admin') return '/dashboard/admin';
  return '/dashboard/candidate';
}

export function Navbar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/jobs', label: t('nav.exploreJobs') },
    { to: '/companies', label: t('nav.companies') },
    { to: '/skills', label: t('nav.skillHub') },
    { to: '/projects', label: t('nav.projectHub') },
    { to: '/mentors', label: t('nav.mentors') },
    { to: '/resources', label: t('nav.resources') },
  ];

  const handleLogout = () => {
    logout();
    showToast(t('toast.signedOut'), 'info');
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link to="/" className="focus:outline-none">
            <BrandLogo size="md" />
          </Link>
          <Badge variant="demo" className="hidden xl:inline-flex">
            {t('common.demoMode')}
          </Badge>
        </div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#F4F8FF] font-semibold text-[#2563EB]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1F45]'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <LanguageSwitcher />
          {user ? (
            <>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<LayoutDashboard className="h-4 w-4 text-[#2563EB]" />}
                onClick={() => navigate(getDashboardRoute(user.role))}
              >
                {t('common.dashboard')}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<LogOut className="h-4 w-4" />}
                onClick={handleLogout}
              >
                {t('common.signOut')}
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                {t('nav.login')}
              </Button>
              <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
                {t('nav.register')}
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B1F45]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-3 py-2.5 text-sm font-medium',
                    isActive
                      ? 'bg-[#F4F8FF] font-semibold text-[#2563EB]'
                      : 'text-slate-700 hover:bg-slate-50'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            {user ? (
              <>
                <Button
                  variant="primary"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate(getDashboardRoute(user.role));
                  }}
                >
                  {t('common.dashboard')}
                </Button>
                <Button variant="outline" onClick={handleLogout}>
                  {t('common.signOut')}
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/login');
                  }}
                >
                  {t('nav.login')}
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/register');
                  }}
                >
                  {t('nav.register')}
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
