# ProjectHub

A full-stack collaboration platform for developers, designers, project managers, and tech specialists building pet projects, open-source tools, commercial MVPs, and social-impact initiatives.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat-square&logo=vercel)](https://project-hub-woad-two.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7.4-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](./LICENSE)

Finding teammates for a pet project or early-stage MVP usually means digging through chat threads where open roles, tech stacks, and project status quickly get lost. I built ProjectHub to give side projects a structured hiring-style workflow: authors define exact role requirements and milestones, while contributors filter for openings that still have available seats and apply directly. Building it end-to-end also served as a practical project for working through Next.js App Router patterns, Prisma transaction safety, and strict TypeScript architecture.

## Features

- **Project feed (`/feed`):** 300ms debounced search and URL-synced filters by open role, project type (`Pet Project`, `Commercial`, `Open Source`, `Charity`), and status.
- **Project creation (`/projects/create`):** Multi-section form with dynamic role requirements, deduplicated tech-stack tags, and reorderable milestones.
- **Role applications (`/projects/[projectId]`):** View project details, milestones, and open positions, then submit, update, or withdraw an application with a cover letter.
- **Dashboard (`/dashboard`):** Project owners review pending applicants and approve or decline them; contributors track active teams and submitted applications.
- **Auth & themes:** GitHub and Google OAuth via Auth.js v5, plus light/dark/system theme switching.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19 (React Compiler)
- **Language & Forms:** TypeScript (strict mode), React Hook Form, Zod 4
- **UI & Styling:** Tailwind CSS v4 (OKLCH tokens), Radix UI / shadcn, `next-themes`
- **Database & Auth:** PostgreSQL, Prisma 7 (`@prisma/adapter-pg` + `pg`), Auth.js v5 (`next-auth`)

## Technical Highlights

- **Transactional approvals:** Application submissions, withdrawals, and approvals run inside `RepeatableRead` Prisma transactions to prevent race conditions and keep open seat counts accurate.
- **Modal + fallback routing:** Applying from a project opens an intercepted modal route, while direct URLs and page refreshes render the standalone application page.
- **Optimized server queries:** Dashboard blocks stream with React Suspense skeletons, owner views fetch projects and applicants in parallel (`Promise.all` + `Map`) to avoid N+1 queries, and shared reads use `React.cache()`.
- **Feature-sliced layout:** Domains (`home`, `feed`, `projects`, `applications`, `dashboard`) live under `src/features/` with public `index.ts` exports and shared UI in `src/shared/`.

## Database

PostgreSQL + Prisma 7 (client generated to `src/generated/prisma`) with composite unique constraints for applications, memberships, and milestone order.

```mermaid
erDiagram
    User ||--o{ Project : "authors"
    User ||--o{ ProjectMember : "joins"
    User ||--o{ Application : "submits"
    User ||--o{ ProjectReview : "writes"
    User ||--o{ UserReview : "writes / receives"

    Project ||--|{ ProjectRequirement : "defines"
    Project ||--o{ ProjectMember : "has"
    Project ||--o{ Milestone : "tracks"
    Project ||--o{ ProjectReview : "receives"
    Project ||--o{ UserReview : "scopes"

    ProjectRequirement ||--o{ Application : "receives"
    ProjectRequirement ||--o{ ProjectMember : "fills"
```

## Local Setup

Requires **Node.js 20+**, **pnpm**, and a **PostgreSQL** database.

1. Clone and install:

   ```bash
   git clone https://github.com/BKabachenko/project-hub.git
   cd project-hub
   pnpm install
   ```

2. Copy [`.env.example`](./.env.example) to `.env` and fill in your values:

   ```bash
   cp .env.example .env
   ```

3. Generate Prisma Client, migrate, and optionally seed sample data:

   ```bash
   pnpm db:generate
   pnpm db:migrate
   pnpm prisma db seed
   ```

4. Run the dev server:

   ```bash
   pnpm dev
   ```

Other useful scripts: `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm ts` (`tsc --noEmit`).

## Roadmap

- [ ] Project and peer reviews UI (`ProjectReview` and `UserReview` models already exist in Prisma)
- [ ] Feed pagination / infinite scroll beyond the initial 10 projects
- [ ] Project editing, milestone status updates, and member management
- [ ] Impact showcase page (`/impact`)
- [ ] Unit/integration tests for Server Actions and Zod schemas + Playwright E2E tests

## License

MIT — see [LICENSE](./LICENSE).
