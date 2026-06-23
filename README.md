# 🚀 Full-Stack Monorepo: Portfolio & Blog with MVC API

A modern, production-ready, and highly performant full-stack monorepo featuring a **Personal Portfolio**, a **Personal Blog**, and a shared **Express API** backend. The workspace is built as a monorepo managed by **Turborepo** and **pnpm**, utilizing a **Prisma ORM** layer with PostgreSQL.

For a detailed file-by-file sitemap and codebase walkthrough, check out the **[Codebase Walkthrough Guide](./walkthrough.md)**.

---

## 🏗️ Workspace Architecture

The workspace is organized into separate apps and shared packages for clean concern separation:

```
[Root]
├── apps/
│   ├── api/          # Express API Backend (Structured in a Spring Boot JPA MVC Style)
│   ├── portfolio/    # Next.js App - Personal Portfolio (Port 3000)
│   └── blog/         # Next.js App - Personal Blog & Admin Dashboard (Port 3001)
└── packages/
    ├── config-typescript/  # Base TypeScript configurations
    ├── config-tailwind/    # Shared visual styles, animations, & design tokens
    ├── db/                 # Relational Database client with Prisma schema
    └── ui/                 # Design system buttons, card frameworks, and UI components
```

### 📡 API Design
The backend is structured in a clean MVC (Model-View-Controller) design style:
```
Client Requests ──> Zod Validator Middleware ──> Controllers ──> Services ──> Repositories ──> Prisma/Mock Database
```

---

## 🛠️ Tech Stack & Visual Themes

- **Core**: Next.js (App Router), Express, TypeScript, Node.js.
- **Styling**: Tailwind CSS (with custom animations, gradients, and aurora glow assets).
- **Themes**:
  - **Dark Mode**: High-tech slate, violet, and indigo glow with glassmorphic assets.
  - **Light Mode**: Warm HSL-tailored forest green, soft olive, and warm light-lime auroras.
- **Database**: Prisma ORM, PostgreSQL (with a rich in-memory mock-data fallback state database if the DB is offline).
- **Validation & Security**: Zod schemas for HTTP payloads, JWT Auth, RBAC guards, Helmet headers.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: `>=18.0.0`
- **pnpm**: `^10.0.0` or later
- **PostgreSQL** instance (optional; backend uses local mock fallbacks if database details are omitted/offline).

### 2. Environment Setup
Copy the template `.env.example` file to `.env` at the root directory:
```bash
cp .env.example .env
```
Update `.env` with your PostgreSQL database URL and preferred JWT secret key.

### 3. Install Dependencies
Run the install command from the root of the workspace:
```bash
pnpm install
```

### 4. Database Setup (Prisma)
To push the schema and sync your database:
```bash
pnpm db:push
pnpm db:generate
```

### 5. Running the Apps Locally
To run all applications concurrently in development mode:
```bash
pnpm dev
```
- **Portfolio**: `http://localhost:3000`
- **Blog**: `http://localhost:3001`
- **Express API**: `http://localhost:5000`

---

## 🔐 Initial Admin Credentials
Once the server starts:
- Register the default Admin account by triggering a setup request or using the signup screen:
  - **HTTP POST**: `http://localhost:5000/api/auth/setup`
  - **JSON Body**:
    ```json
    {
      "email": "admin@example.com",
      "password": "password123",
      "name": "Admin Name",
      "username": "admin"
    }
    ```
- Or use the built-in fallback admin login directly when offline:
  - **Email**: `admin@example.com`
  - **Password**: `password123`

---

## 📂 Documentation & Resumption
- [Codebase Walkthrough](./walkthrough.md) - Detailed directory map & design explanation.
- [AGENTS.md](./AGENTS.md) - Workspace context, access rules, security middleware, and implementation log.
