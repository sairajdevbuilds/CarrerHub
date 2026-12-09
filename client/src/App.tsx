import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '@/contexts/ToastContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { AppDataProvider } from '@/contexts/AppDataContext';
import { PublicLayout } from '@/layouts/PublicLayout';
import { HomePage } from '@/pages/public/HomePage';
import { ExploreJobsPage } from '@/pages/public/ExploreJobsPage';
import { JobDetailsPage } from '@/pages/public/JobDetailsPage';
import { CompaniesPage, CompanyDetailsPage } from '@/pages/public/CompaniesPage';
import {
  AboutPage,
  ContactPage,
  LegalPage,
  MentorsPage,
  ProjectHubPage,
  ResourcesPage,
  SkillHubPage,
} from '@/pages/public/EcosystemPages';
import {
  ForgotPasswordPage,
  LoginPage,
  RegisterPage,
} from '@/pages/auth/AuthPages';
import { CandidateDashboardPage } from '@/pages/dashboards/CandidateDashboardPage';
import { RecruiterDashboardPage } from '@/pages/dashboards/RecruiterDashboardPage';
import { AdminDashboardPage } from '@/pages/dashboards/AdminDashboardPage';

export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppDataProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/jobs" element={<ExploreJobsPage />} />
                <Route path="/jobs/:id" element={<JobDetailsPage />} />
                <Route path="/companies" element={<CompaniesPage />} />
                <Route path="/companies/:id" element={<CompanyDetailsPage />} />
                <Route path="/skills" element={<SkillHubPage />} />
                <Route path="/projects" element={<ProjectHubPage />} />
                <Route path="/mentors" element={<MentorsPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<LegalPage mode="privacy" />} />
                <Route path="/terms" element={<LegalPage mode="terms" />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              </Route>

              <Route path="/dashboard/candidate" element={<CandidateDashboardPage />} />
              <Route path="/dashboard/recruiter" element={<RecruiterDashboardPage />} />
              <Route path="/dashboard/admin" element={<AdminDashboardPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AppDataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
