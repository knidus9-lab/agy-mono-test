# Session Memory: Portfolio & Blog Monorepo

This memory file preserves the state and configuration of the full-stack monorepo. If this AI session ends, restarts, or if you begin a new conversation, provide this file to the AI assistant to resume progress.

---

## 🏗️ Project Architecture & Modules

The project is structured as a **pnpm monorepo** managed by **Turborepo**:

```
[Root]
├── D:\playground\AntGTestProj\package.json         # Workspace scripts & packages
├── pnpm-workspace.yaml                             # Defines apps/* and packages/*
├── turbo.json                                      # Task runner configurations
├── .npmrc                                          # Allows Prisma postinstall compilations
├── walkthrough.md                                  # Codebase file map and guides
├── session_memory.md                               # This state resumption file (UPDATED)
├── .env                                            # Actual root environment variables configuration
├── .env.example                                    # Root example environment template
├── .env.development                                # Root development environment configs
├── apps
│   ├── api                                         # Express Backend in MVC Pattern (Port 5000)
│   │   ├── src/index.ts                            # Express listener & DB startup check
│   │   ├── src/middleware/                         # JWT authentication & Zod request validation
│   │   ├── src/schemas/                            # Zod schemas (DTO validations)
│   │   ├── src/repositories/                       # Database repositories isolating queries
│   │   ├── src/services/                           # Business logic service classes
│   │   ├── src/controllers/                        # HTTP mapping controllers
│   │   ├── src/routes/                             # Consolidated path routers
│   │   └── src/data/mock-data.ts                   # Encapsulated state database models
│   ├── portfolio                                   # NextJS Portfolio (Port 3000)
│   │   ├── app/layout.tsx                          # Base layout (Aurora glows, no hardcoded colors)
│   │   ├── app/page.tsx                            # Root landing page invoking modular components
│   │   └── components/                             # Header, Hero, Stats, Projects, Skills, Contact, Footer
│   └── blog                                        # NextJS Blog (Port 3001)
│       ├── app/layout.tsx                          # Base layout & metadata
│       ├── app/page.tsx                            # Article index page
│       ├── app/posts/[slug]/page.tsx               # Detailed reader view
│       └── components/                             # Header, Sidebar, PostCard, CommentSection, Footer
└── packages
    ├── config-typescript                           # Base, Next.js, and Node compiler rules
    ├── config-tailwind                             # Base Tailwind configs (auroras, glassmorphism)
    ├── db                                          # Prisma ORM Schema & Client mapping (PostgreSQL)
    └── ui                                          # Reusable button, card, and layout components
```

---

## 🎨 Theme Details
- **Dynamic Light/Dark Themes**: Toggle buttons are integrated directly into the `Header` component of both frontends. Toggling switches the `dark` class on the `html` element.
- **Dark Mode**: Original deep slate/violet/indigo dark mode.
- **Light Mode**: Clean white-green-olive theme (`hsl(130 20% 98%)` background, deep olive text, forest green primary accents, and soft lime/olive aurora glows).

---

## 🚀 Zod Validation Schema
- Validates request payloads before entering route controllers.
- Generic middleware handler catches validation errors and returns formatted field-level reports.

---

## ✅ Accomplished Milestones

1. **Monorepo Setup**: Turborepo, pnpm workspaces, TS shared configurations.
2. **Spring Boot JPA MVC Structure**: Separated the Express API backend into controller, service, repository, and validator (Zod schema) layers, enhancing project scalability.
3. **Modular Frontends**: Modularized sections in portfolio and blog into custom React components.
4. **Theme Switcher**: Supported theme toggles changing between dark slate and light green/olive HSL themes.
5. **Successful Build**: The monorepo builds cleanly using `pnpm run build`.
6. **Unified Environment Configuration**: Migrated env profiles to a single `.env` file at the root workspace directory, dynamically loading variables inside Next.js configs and Express server bootstrap.
7. **Unified Database Push/Generate Tooling**: Resolved Prisma environment variable loading in workspace context by preloading the root `.env` utilizing Node's native `--env-file` option. Provided helper scripts `pnpm db:push`, `pnpm db:generate`, etc., at the root and package levels.
8. **RBAC, Authentication, & Admin Panel**: Added Login (`/login`) and Register (`/register`) pages, token-based session tracking, and a Role-Based Access Control system (supporting `READER`, `SUBSCRIBER`, and `ADMIN` user types). Created a high-fidelity Admin Control Panel (`/admin`) allowing admins to create, edit, hide/publish, and delete articles, and restricted commenting capabilities on articles to Subscribers and Admins.
