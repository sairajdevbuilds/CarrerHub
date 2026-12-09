# Phase 1 Implementation Plan — Frontend Foundation

## Objectives

Deliver a cohesive, responsive, TypeScript-strict React + Tailwind CSS frontend for **CareerSetu AI** with zero dead controls, full English/Hindi/Marathi switching, clearly labelled demo data, and interactive state across public pages and role dashboards.

## Deliverables

1. **Tooling & Structure**
   - Configure `client/package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, and `index.html`.
   - Maintain clean `client/src/*` and `server/src/*` directory hierarchy.
2. **Design System (`client/src/components/ui/`)**
   - `BrandLogo`, `Button`, `Card`, `Badge`, `Input`, `Select`, `Textarea`, `Modal`, `Dropdown`, `Table`, `Skeleton`, `EmptyState`, `ErrorState`, `DemoBadge`.
   - Global `ToastProvider` for immediate interactive feedback.
3. **Multilingual System (`client/src/i18n/`)**
   - Complete translations in `en.json`, `hi.json`, and `mr.json` covering navigation, homepage, job portal, auth forms + Zod validation errors, and Candidate/Recruiter/Admin dashboards.
4. **Public Website & Smart Job Portal**
   - **Home**: Hero, job search bar, featured opportunities, popular categories, featured companies, How CareerSetu Works, AI Career Assistant & Resume Studio previews, Skill Hub & Project Hub previews, Career Roadmap preview, demo testimonials, real state-backed platform counters, CTAs, and footer.
   - **Explore Jobs**: Search + multi-criteria filtering (job type, work mode, experience level, location, skills, salary/stipend, company), sorting, pagination, save/share toggles.
   - **Job Details**: Full requirements, company verification summary, transparent match breakdown (demo), apply modal with resume upload/selection and duplicate-application guard, suspicious job report modal, similar jobs.
   - **Supporting Public Routes**: About CareerSetu, Explore Companies, Company Details, Career Resources, Skill Development, Project Hub, Mentor Connect, Contact Us, Privacy Policy, Terms & Conditions — ensuring every navigation and footer link resolves to a real, useful view.
5. **Authentication UI**
   - **Login**: React Hook Form + Zod validated form + clearly labelled Phase 1 Demo Role quick-access buttons (Candidate, Recruiter, Company Admin, Super Admin).
   - **Register**: Separate workflows for **Candidate** (Student / Fresher / Experienced) and **Recruiter** (with company fields). Admin roles cannot be self-assigned.
   - **Forgot Password**: Validated reset request flow with confirmation state.
6. **Role Dashboards**
   - **Candidate Dashboard**: Profile completion, transparent Career Readiness Score (0–100 with explanation and non-guarantee notice), recommended jobs, applications tracker, saved jobs, upcoming interviews, skills progress chart (Recharts), career roadmap, notifications, weekly report summary, and editable profile.
   - **Recruiter Dashboard**: Company verification card, create/edit/close job postings (live-synced with Explore Jobs), candidate pipeline (`Applied -> Under Review -> Shortlisted -> Interview Scheduled -> Selected / Rejected`), applicant filtering, private recruiter notes, interview scheduling modal (without fabricated meeting links), and recruitment analytics chart.
   - **Admin Control Center**: Live state-derived KPIs, company verification approval/rejection, job moderation & trust-safety flags (detecting registration fee keywords as review signals), user management table, audit logs, AI usage demo telemetry, and platform settings.
7. **Verification**
   - Run `npx tsc --noEmit` to ensure zero TypeScript errors.
   - Run `npm run build` to verify clean Vite production bundling.
   - Verify UI responsiveness and interactive flows in the browser.
