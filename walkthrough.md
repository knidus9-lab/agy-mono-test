# Walkthrough: Scalable MVC & Zod-Validated Monorepo

We have built a fully featured, production-ready, and highly performant full-stack monorepo containing a **Personal Portfolio**, a **Personal Blog**, and a shared **Express API** backend. The codebase is organized in a highly scalable **Spring Boot-like MVC architecture** and fully guarded by **Zod validation schemas**.

---

## 📂 Codebase File Map & Links

Here is the directory structure mapping and quick links to files in your workspace:

### ⚙️ Monorepo Root Configs
- **[package.json](file:///D:/playground/AntGTestProj/package.json)**: Main package manifest defining scripts (`build`, `dev`, `lint`), Turborepo runner, and pnpm settings.
- **[pnpm-workspace.yaml](file:///D:/playground/AntGTestProj/pnpm-workspace.yaml)**: Defines the workspaces `apps/*` and `packages/*`.
- **[turbo.json](file:///D:/playground/AntGTestProj/turbo.json)**: Orchestrates caching and task execution dependencies.
- **[.npmrc](file:///D:/playground/AntGTestProj/.npmrc)**: Configures pnpm permissions for Prisma binary installations.
- **[walkthrough.md](file:///D:/playground/AntGTestProj/walkthrough.md)**: This workspace walkthrough file.

### 📦 Shared Packages
- **`packages/config-typescript`**: Shared compiler settings.
  - [base.json](file:///D:/playground/AntGTestProj/packages/config-typescript/base.json): Root configuration rules.
  - [nextjs.json](file:///D:/playground/AntGTestProj/packages/config-typescript/nextjs.json): Next.js specific settings.
  - [node.json](file:///D:/playground/AntGTestProj/packages/config-typescript/node.json): Backend Node/CommonJS compilation.
- **`packages/config-tailwind`**: Shared visual framework options.
  - [index.js](file:///D:/playground/AntGTestProj/packages/config-tailwind/index.js): Base Tailwind configurations (aurora, glassmorphism, responsive colors).
- **`packages/ui`**: Base design system.
  - [utils.ts](file:///D:/playground/AntGTestProj/packages/ui/src/lib/utils.ts): Helper logic for combining Tailwind styles (`cn`).
  - [button.tsx](file:///D:/playground/AntGTestProj/packages/ui/src/components/button.tsx): Responsive button with distinct styling variants (including a glowing `premium` state).
  - [card.tsx](file:///D:/playground/AntGTestProj/packages/ui/src/components/card.tsx): Premium glassmorphic container framework.
- **`packages/db`**: Relational database ORM client.
  - [schema.prisma](file:///D:/playground/AntGTestProj/packages/db/prisma/schema.prisma): Prisma schema defining models for `User` (Admin), `Project`, `Post` (with comments and likes), and `Message` (Contact).
  - [index.ts](file:///D:/playground/AntGTestProj/packages/db/index.ts): Instantiates and exports a singleton Prisma client.

### 📡 Modular Express API (`apps/api`)
Restructured in a Spring Boot JPA MVC pattern:

```mermaid
graph TD
    Client[Client Requests] --> Validator[Zod validateRequest Middleware]
    Validator --> Controller[Controllers]
    Controller --> Service[Services - Business Rules]
    Service --> Repo[Repositories - Database Layer]
    Repo --> DB[Prisma Client / Mock Memory Fallback]
```

- **[index.ts](file:///D:/playground/AntGTestProj/apps/api/src/index.ts)**: Server initialization with Helmet security and db connections.
- **`src/middleware/`**: Request interceptors:
  - [auth.ts](file:///D:/playground/AntGTestProj/apps/api/src/middleware/auth.ts): Authentication checker validating JWT access tokens.
  - [validate.ts](file:///D:/playground/AntGTestProj/apps/api/src/middleware/validate.ts): Generic request interceptor validating payloads using Zod schemas.
- **`src/schemas/`**: DTO payload validation rules:
  - [auth.schema.ts](file:///D:/playground/AntGTestProj/apps/api/src/schemas/auth.schema.ts)
  - [projects.schema.ts](file:///D:/playground/AntGTestProj/apps/api/src/schemas/projects.schema.ts)
  - [posts.schema.ts](file:///D:/playground/AntGTestProj/apps/api/src/schemas/posts.schema.ts)
  - [comments.schema.ts](file:///D:/playground/AntGTestProj/apps/api/src/schemas/comments.schema.ts)
  - [messages.schema.ts](file:///D:/playground/AntGTestProj/apps/api/src/schemas/messages.schema.ts)
- **`src/repositories/`**: Isolates database mappings (falls back safely if database is offline):
  - [users.repository.ts](file:///D:/playground/AntGTestProj/apps/api/src/repositories/users.repository.ts)
  - [projects.repository.ts](file:///D:/playground/AntGTestProj/apps/api/src/repositories/projects.repository.ts)
  - [posts.repository.ts](file:///D:/playground/AntGTestProj/apps/api/src/repositories/posts.repository.ts)
  - [comments.repository.ts](file:///D:/playground/AntGTestProj/apps/api/src/repositories/comments.repository.ts)
  - [messages.repository.ts](file:///D:/playground/AntGTestProj/apps/api/src/repositories/messages.repository.ts)
- **`src/services/`**: Houses calculations, authentication hashes, and transaction rules:
  - [auth.service.ts](file:///D:/playground/AntGTestProj/apps/api/src/services/auth.service.ts)
  - [projects.service.ts](file:///D:/playground/AntGTestProj/apps/api/src/services/projects.service.ts)
  - [posts.service.ts](file:///D:/playground/AntGTestProj/apps/api/src/services/posts.service.ts)
  - [comments.service.ts](file:///D:/playground/AntGTestProj/apps/api/src/services/comments.service.ts)
  - [messages.service.ts](file:///D:/playground/AntGTestProj/apps/api/src/services/messages.service.ts)
- **`src/controllers/`**: Coordinates requests and passes payload to service:
  - [auth.controller.ts](file:///D:/playground/AntGTestProj/apps/api/src/controllers/auth.controller.ts)
  - [projects.controller.ts](file:///D:/playground/AntGTestProj/apps/api/src/controllers/projects.controller.ts)
  - [posts.controller.ts](file:///D:/playground/AntGTestProj/apps/api/src/controllers/posts.controller.ts)
  - [comments.controller.ts](file:///D:/playground/AntGTestProj/apps/api/src/controllers/comments.controller.ts)
  - [messages.controller.ts](file:///D:/playground/AntGTestProj/apps/api/src/controllers/messages.controller.ts)
- **`src/routes/`**: Handles HTTP path bindings:
  - [index.ts](file:///D:/playground/AntGTestProj/apps/api/src/routes/index.ts): Consolidation router.
  - [auth.routes.ts](file:///D:/playground/AntGTestProj/apps/api/src/routes/auth.routes.ts)
  - [projects.routes.ts](file:///D:/playground/AntGTestProj/apps/api/src/routes/projects.routes.ts)
  - [posts.routes.ts](file:///D:/playground/AntGTestProj/apps/api/src/routes/posts.routes.ts)
  - [messages.routes.ts](file:///D:/playground/AntGTestProj/apps/api/src/routes/messages.routes.ts)

- **[src/data/mock-data.ts](file:///D:/playground/AntGTestProj/apps/api/src/data/mock-data.ts)**: Offline memory state database.

### 💻 Frontends (Next.js Apps)
- **`apps/portfolio`**: Next.js portfolio website.
  - [globals.css](file:///D:/playground/AntGTestProj/apps/portfolio/app/globals.css): CSS variables supporting both green-light and original dark themes.
  - [layout.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/app/layout.tsx): Base document structure.
  - [page.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/app/page.tsx): landing view layout.
  - **Components**:
    - [Header.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/components/Header.tsx): Dynamic header featuring a moon/sun theme toggle selector.
    - [Hero.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/components/Hero.tsx): Banner component.
    - [Stats.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/components/Stats.tsx): Metric counters.
    - [Projects.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/components/Projects.tsx): Grid panel querying database API items.
    - [Skills.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/components/Skills.tsx): Technical badges card layout.
    - [Contact.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/components/Contact.tsx): Email form validation and ingestion.
    - [Footer.tsx](file:///D:/playground/AntGTestProj/apps/portfolio/components/Footer.tsx): Copyright layout.

- **`apps/blog`**: Next.js blog platform.
  - [globals.css](file:///D:/playground/AntGTestProj/apps/blog/app/globals.css): Global CSS theme configurations.
  - [layout.tsx](file:///D:/playground/AntGTestProj/apps/blog/app/layout.tsx): Layout wrapper.
  - [page.tsx](file:///D:/playground/AntGTestProj/apps/blog/app/page.tsx): Main index list page.
  - [posts/[slug]/page.tsx](file:///D:/playground/AntGTestProj/apps/blog/app/posts/[slug]/page.tsx): Detailed reader frame layout.
  - **Components**:
    - [Header.tsx](file:///D:/playground/AntGTestProj/apps/blog/components/Header.tsx): Header with Moon/Sun theme controls.
    - [Sidebar.tsx](file:///D:/playground/AntGTestProj/apps/blog/components/Sidebar.tsx): Search filters and category clouds.
    - [PostCard.tsx](file:///D:/playground/AntGTestProj/apps/blog/components/PostCard.tsx): Post cards.
    - [CommentSection.tsx](file:///D:/playground/AntGTestProj/apps/blog/components/CommentSection.tsx): Real-time comments submissions.
    - [Footer.tsx](file:///D:/playground/AntGTestProj/apps/blog/components/Footer.tsx): Standard footer.

---

## 🛠️ Instructions to Start & Manage

The applications can be run concurrently using `turbo`:

### 1. Local Development Servers
To spin up all apps (`portfolio` on port `3000`, `blog` on port `3001`, and `api` on port `5000`):
```bash
pnpm dev
```

### 2. Compilation and Validation
To verify builds and check TypeScript/NextJS compilation:
```bash
pnpm build
```

### 3. Database Sync & Initialization
1. Ensure your connection details are set in the root `.env` file (`DATABASE_URL`).
2. Run the custom db:push script, which automatically preloads the root `.env` file:
   ```bash
   pnpm db:push
   ```
   *(Or run `pnpm --filter @repo/db db:push` from anywhere in the workspace).*

3. Initialize the admin credentials in the database by calling the setup route:
   - Method: `POST`
   - URL: `http://localhost:5000/api/auth/setup`
   - Body:
     ```json
     {
       "email": "admin@example.com",
       "password": "yourPasswordHere",
       "name": "Alex",
       "username": "alexdev"
     }
     ```
*(Note: If no database is connected, the API server handles queries using rich memory-based fallback state, ensuring the applications compile and present fully populated content instantly).*
