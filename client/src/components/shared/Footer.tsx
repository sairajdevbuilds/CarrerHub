import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#0B1F45] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo size="md" theme="dark" showTagline />
            <p className="text-sm leading-relaxed text-slate-300/90">
              {t('footer.description')}
            </p>
            <p className="text-xs font-semibold text-[#38BDF8]">
              {t('brand.philosophy')}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.platform')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/jobs" className="hover:text-[#38BDF8]">
                  {t('nav.exploreJobs')}
                </Link>
              </li>
              <li>
                <Link to="/companies" className="hover:text-[#38BDF8]">
                  {t('nav.companies')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#38BDF8]">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#38BDF8]">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.ecosystem')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/skills" className="hover:text-[#38BDF8]">
                  {t('nav.skillHub')}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#38BDF8]">
                  {t('nav.projectHub')}
                </Link>
              </li>
              <li>
                <Link to="/mentors" className="hover:text-[#38BDF8]">
                  {t('nav.mentors')}
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#38BDF8]">
                  {t('nav.resources')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.legal')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy" className="hover:text-[#38BDF8]">
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#38BDF8]">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#38BDF8]">
                  {t('nav.login')}
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#38BDF8]">
                  {t('nav.register')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{t('footer.copyright', { year })}</p>
          <p>{t('common.demoMode')}</p>
        </div>
      </div>
    </footer>
  );
}
