# CareerSetu AI — System Architecture & Technical Design

> **Tagline:** Your Skills. Your Future. Your Opportunity.  
> **Positioning:** One Intelligent Platform. Every Career Opportunity.  
> **Core Philosophy:** From Learning to Earning – One Complete Platform.

---

## 1. Architectural Overview

CareerSetu AI is structured as a modular, full-stack TypeScript monorepo separating the React single-page application (`client/`), the Node.js/Express REST API (`server/`), and technical documentation (`docs/`).

```text
CareerHub Website/ (CareerSetu AI)
├── client/                     # React 18 + TypeScript + Vite + Tailwind CSS SPA
│   ├── public/                 # Favicon and static assets
│   └── src/
│       ├── assets/             # Brand SVGs and media
│       ├── components/
│       │   ├── ui/             # Reusable design system primitives
│       │   ├── shared/         # Navbar, Footer, LanguageSwitcher, JobCard, DemoBanner
│       │   └── dashboard/      # Role-specific dashboard widgets & charts
│       ├── contexts/           # AuthContext, AppDataContext, ToastContext
│       ├── data/               # Clearly labelled Phase 1 demo datasets
│       ├── hooks/              # Custom hooks (useDebounce, usePagination, etc.)
│       ├── i18n/               # i18next setup + en.json, hi.json, mr.json
│       ├── layouts/            # PublicLayout, DashboardLayout, AuthLayout
│       ├── pages/
│       │   ├── public/         # Home, ExploreJobs, JobDetails, Companies, etc.
│       │   ├── auth/           # Login, Register, ForgotPassword
│       │   └── dashboards/     # Candidate, Recruiter, Admin dashboards
│       ├── services/           # API service layer (Phase 1 client-state + Phase 2+ HTTP)
│       ├── types/              # Shared TypeScript interfaces & role definitions
│       └── utils/              # Formatters, Readiness Score calculator, cn()
├── server/                     # Node.js + Express + TypeScript + Mongoose API (Phase 2+)
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       └── validators/
├── docs/                       # Architecture & phase documentation
├── .gitignore
└── README.md
```

---

## 2. Design System & Brand Identity

- **Palette:**
  - Deep Navy (`#0B1F45`) — primary headers, sidebar anchors, footer, high-trust brand surface
  - Primary Blue (`#2563EB`) — primary CTAs, active states, interactive highlights
  - Sky Blue (`#38BDF8`) — AI accents, progress indicators, subtle highlights
  - Light Background (`#F4F8FF`) — soft application canvas
  - White (`#FFFFFF`) — elevated cards, panels, forms
  - Main Text (`#0F172A`) — accessible high-contrast typography
- **Typography:** `Plus Jakarta Sans` / `Inter` paired with `Noto Sans Devanagari` so English, Hindi, and Marathi render cleanly across all viewports.

---

## 3. Multilingual Architecture

- Powered by `i18next` and `react-i18next`.
- Language dictionaries live separately in `client/src/i18n/locales/{en,hi,mr}.json`.
- English (`en`) is the default language; selected language is persisted in `localStorage` (`careersetu_lang`) and synced with `<html lang="...">`.
- Language selectors are available in both the public top navigation bar and the authenticated dashboard top bar.

---

## 4. Role-Based Access Model & Security Principles

- Supported roles:
  1. `candidate` (with career stage: `student`, `fresher`, `experienced`)
  2. `recruiter` (associated with a company)
  3. `company_admin` (company-level governance)
  4. `super_admin` (platform governance & moderation)
- **Public Registration Guard:** Public self-registration only permits creating `candidate` or `recruiter` accounts. Administrator roles (`company_admin`, `super_admin`) can never be self-assigned via public registration.
- **Phase 1 Demo Preview vs. Production Auth:** In Phase 1 (frontend foundation), authentication and role switching run against clearly labelled demo accounts in browser state so every role dashboard can be inspected. In Phase 2, authentication moves to Express with bcrypt/Argon2 password hashing, HTTP-only cookies, CSRF protection, rate limiting, and server-side RBAC middleware.
- **AI Key Isolation:** All real AI provider integrations (Resume Studio, Interview Coach, Skill Gap Analyzer, Career Assistant) will execute strictly on the server in Phase 4 so API keys are never exposed to the browser.

---

## 5. Phased Roadmap

1. **Phase 1 — Frontend Foundation (Current):** Design system, i18n (EN/HI/MR), public pages, Smart Job Portal UI, Auth UI, Candidate/Recruiter/Admin dashboards, clearly labelled demo datasets, responsive & build verification.
2. **Phase 2 — Backend Foundation:** Express + TypeScript + MongoDB/Mongoose, 21 core models, auth, RBAC, validation, security middleware.
3. **Phase 3 — Core Recruitment:** Real job CRUD, search/pagination API, duplicate-safe applications, recruiter pipeline, interview scheduling.
4. **Phase 4 — AI Career Studio:** Server-side Gemini/OpenAI integration (with transparent demo fallback), Resume Builder/Analyzer, Job Match, Cover Letter, Interview Coach, Career Assistant.
5. **Phase 5 — Career Development:** Skill assessments, coding challenges, Project Hub, Proof-of-Skills Portfolio, Mentor Connect, Referral Connect.
6. **Phase 6 — Advanced Ecosystem:** Local opportunities, salary insights, company reviews, job trust & safety moderation, notifications, analytics.
7. **Phase 7 — Quality & Deployment:** Unit/API/E2E testing, security audit, performance tuning, production deployment docs.
