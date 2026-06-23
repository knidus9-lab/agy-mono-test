# Antigravity Workspace Context (`AGENTS.md`)

This file serves as the definitive workspace context, configuration registry, and implementation log. **Whenever you finish a task, implement a feature, or change code, you must autonomously update this file before the session ends** so that any future model session can instantly resume with absolute context.

---

## 🏗️ Workspace Architecture & File Map

The project is structured as a **pnpm monorepo** managed by **Turborepo**:

```
[Root]
├── package.json                    # Workspace dependencies, build rules, & DB scripts
├── pnpm-workspace.yaml                # Defines workspace apps/* and packages/*
├── turbo.json                      # Turborepo task pipeline & caching
├── .npmrc                          # Configures pnpm permissions for Prisma post-install
├── .env                            # Root environment configuration (single source of truth)
├── .gitignore                      # Git exclusion rules for secrets, builds, and dependencies
├── README.md                       # Repository entry point and setup guide
├── AGENTS.md                       # This context file (autonomously maintained)
├── session_memory.md               # Last session resumption checkpoint
├── walkthrough.md                  # Comprehensive workspace tour & maps
├── apps/
│   ├── api/                        # Express API Backend (Spring Boot JPA MVC Style)
│   │   ├── src/index.ts            # Entrypoint & Express Bootstrap
│   │   ├── src/middleware/         # JWT Auth Guard, RBAC Checkers, & Zod Request Validator
│   │   ├── src/schemas/            # Zod validation schemas for request bodies
│   │   ├── src/repositories/       # Database access layer (with mock-data memory fallbacks)
│   │   ├── src/services/           # Core business logic classes
│   │   ├── src/controllers/        # Route requests coordinating controller layer
│   │   ├── src/routes/             # Express API router bindings
│   │   └── src/data/mock-data.ts   # Rich in-memory mock fallback state database
│   ├── portfolio/                  # Next.js App - Personal Portfolio (Port 3000)
│   └── blog/                       # Next.js App - Personal Blog & Admin Dashboard (Port 3001)
└── packages/
    ├── config-typescript/          # Base TypeScript rules (Base, Next.js, Express)
    ├── config-tailwind/            # Shared visual tokens and layout utilities
    ├── db/                         # Relational Database client with Prisma schema
    └── ui/                         # Design system buttons, card frameworks, and UI components
```

---

## 🔐 Authentication, RBAC, & Access Rules

We have implemented a comprehensive **Role-Based Access Control (RBAC)** architecture:

* **User Roles**: Supports `READER`, `SUBSCRIBER`, and `ADMIN` user types.
* **Token Signatures**: User identity and role are encoded directly in the JWT signature (`userId`, `role`) so that routes can authenticate without redundant database queries.
* **Auth Guards & RBAC Middleware**:
  * `authenticateToken`: Standard JWT validation. Sets `req.userId` and `req.userRole`.
  * `requireRole(roles: string[])`: Verifies if the authenticated role exists inside the allowed access list.
* **CRUD Restrictions**:
  * Write Operations (Create, Update, Delete, Toggle Publish/Hide) on posts are restricted to `["ADMIN"]`.
  * Create Comments is restricted to `["SUBSCRIBER", "ADMIN"]`. `READER` users and unregistered guests are blocked from comment creation.
* **Filter Rules**:
  * Public endpoints (`GET /posts` and `GET /posts/:slug`) filter out hidden posts, returning only articles where `published: true`.
  * Admin endpoint (`GET /posts/admin/all`) returns all articles (both published and draft/hidden) to populate the control panel.

---

## 🎨 Theme & Visual Tokens

The user interface supports dynamic switching of Light and Dark themes via a header toggle button:

* **Dark Theme**: Uses slate, violet, indigo, and pink visual assets (`slate-950` background, glassmorphism card styling, glowing text, and neon auroras).
* **Light Theme**: A white, forest green, and olive color scheme (`hsl(130 20% 98%)` background, deep forest green primary accents, soft olive text elements, and warm light-lime auroras).

---

## 🛠️ Database Setup & Environment Variables

To conform to the constraint of keeping **a single `.env` file at the root** while avoiding environment errors inside package subdirectories, we route commands through wrapper runners using Node's native `--env-file` option.

### Core Database Commands (Run from the Monorepo Root)

| Command | Action |
|:---|:---|
| `pnpm db:push` | Pushes the Prisma schema to the PostgreSQL database, loading root `.env` |
| `pnpm db:generate` | Generates the client library compilation map |
| `pnpm db:studio` | Launches the local Prisma Studio UI board |
| `pnpm db:migrate` | Generates database migrations files (PostgreSQL) |

*(Equivalent package-level commands are available inside `packages/db`, e.g., `pnpm --filter @repo/db db:push`).*

---

## 🚀 Running the Development Environment

1. Ensure your PostgreSQL connection details are set in the root `.env` file under `DATABASE_URL`.
2. Sync the database:
   ```bash
   pnpm db:push
   ```
3. Boot up the local workspace concurrently:
   ```bash
   pnpm dev
   ```
   * Next.js Portfolio runs on: `http://localhost:3000`
   * Next.js Blog runs on: `http://localhost:3001`
   * Express API runs on: `http://localhost:5000`
4. Register the initial Admin account by calling the API setup route:
   * **HTTP POST**: `http://localhost:5000/api/auth/setup`
   * **Body**: `{ "email": "admin@example.com", "password": "password123", "name": "Admin Name", "username": "admin" }`
5. Alternatively, log in using the fallback admin account when database connection is offline:
   * **Email**: `admin@example.com`
   * **Password**: `password123`

---

## 🐙 GitHub Repository Push Instructions

To push the project to a GitHub repository, execute the following commands in your system terminal (Command Prompt, PowerShell, or Git Bash):

1. **Initialize Git repository**:
   ```bash
   git init
   ```

2. **Add all project files** (this will respect the newly created `.gitignore` to exclude sensitive `.env` files and heavy build/node directories):
   ```bash
   git add .
   ```

3. **Check the status** to confirm that `.env` and `node_modules` are excluded:
   ```bash
   git status
   ```

4. **Commit the changes**:
   ```bash
   git commit -m "chore: initial commit with monorepo setup"
   ```

5. **Set the main branch**:
   ```bash
   git branch -M main
   ```

6. **Add the remote origin** (replace with your repository URL):
   ```bash
   git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
   ```

7. **Push to GitHub**:
   ```bash
   git push -u origin main
   ```

