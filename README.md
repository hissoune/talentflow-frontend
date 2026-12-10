 <div align="center">

# TalentFlow AI — Frontend

**A smarter workspace for modern recruitment.**

A web application that helps recruiters organize their hiring process, manage job openings, and review AI-assisted candidate evaluations.

<br />

![React](https://img.shields.io/badge/React-171717?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-171717?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-171717?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-171717?style=flat-square&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/Status-In_Development-171717?style=flat-square)

</div>

---

## Overview

TalentFlow AI is a recruitment platform designed to give recruiters a centralized place to manage their hiring activities.

The frontend provides an intuitive interface for managing job openings, following recruitment progress, exploring candidate profiles, and reviewing AI-assisted evaluations.

The application focuses on clarity, usability, and a consistent experience across the recruitment lifecycle.

## Features

### Current

- **Marketing landing page** — Introduction to the platform and its capabilities.
- **Responsive interface** — Layouts designed for different screen sizes.
- **Theme customization** — Light, dark, and system appearance modes.
- **Reusable UI structure** — Shared components and consistent styling.

### Planned

- **Authentication** — Recruiter registration and login.
- **Dashboard** — Overview of recruitment activity and progress.
- **Job management** — Create, edit, archive, and manage job openings.
- **Candidate management** — Browse candidate profiles and review their information.
- **Recruitment tracking** — Follow recruitment runs and their progress.
- **Evaluation workspace** — Review candidate assessments and supporting evidence.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive layouts |
| React Router | Client-side navigation |
| Redux Toolkit | Application state management |
| RTK Query | API communication and server state |
| Lucide React | Icons |

## Project Structure

The application follows a feature-oriented structure, separating shared application infrastructure from individual product features.

```text
src/
├── app/
│   └── router.tsx
│
├── components/
│   ├── providers/
│   │   ├── ThemeProvider.tsx
│   │   ├── theme-context.ts
│   │   └── useTheme.ts
│   │
│   └── shared/
│       └── ThemeSwitcher.tsx
│
├── features/
│   └── landing/
│       ├── components/
│       │   ├── Navbar.tsx
│       │   ├── HeroSection.tsx
│       │   ├── ProductPreview.tsx
│       │   ├── FeaturesSection.tsx
│       │   ├── WorkflowSection.tsx
│       │   ├── AboutSection.tsx
│       │   ├── CTASection.tsx
│       │   └── Footer.tsx
│       │
│       └── data/
│           └── landing.data.ts
│
├── pages/
│   ├── auth/
│   │   ├── components/
│   │   │   ├── authLayout.tsx
│   │   │   ├── loginForm.tsx
│   │   │   └── registerForm.tsx
│   │   │
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   │
│   └── LandingPage.tsx
│
├── redux/
│   ├── services/
│   │   └── baseApi.ts
│   │
│   ├── features/
│   │   └── auth/
│   │       ├── auth.types.ts
│   │       ├── loginApi.ts
│   │       └── registerApi.ts
│   │
│   ├── store.ts
│   ├── hooks.ts
│   └── listenerMiddleware.ts
│
├── utils/
│   ├── getErrorMessage.ts
│   └── tokenStorage.ts
│
├── App.tsx
├── index.css
└── main.tsx
```

As the application grows, each major feature will have its own components, state, API logic, and supporting files where needed.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/hissoune/talentflow-frontend.git
cd talentflow-frontend
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Development Roadmap

- [x] Initial frontend setup
- [x] Landing page
- [x] Global theme system
- [x] Shared component foundation
- [x] Application routing
- [x] Authentication pages
- [ ] Recruiter dashboard
- [ ] Job management
- [ ] Candidate management
- [ ] Recruitment tracking
- [ ] Candidate evaluation views
- [ ] Backend API integration
- [ ] Frontend testing and refinement

## Design Direction

The interface follows a minimal, monochromatic design direction inspired by products such as Linear and Vercel.

Key design principles:

- Clean layouts and strong typography.
- Consistent spacing and visual hierarchy.
- Subtle borders instead of excessive shadows.
- Restrained use of colors.
- Consistent light and dark themes.
- Reusable components and predictable interactions.

---

<div align="center">

**TalentFlow AI**

*Better recruitment starts with a better experience.*

</div>