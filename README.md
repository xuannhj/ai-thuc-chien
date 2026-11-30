# ai-thuc-chien — Website giới thiệu Team (Nexus Agile Pod)

Dự án Website giới thiệu Team gồm 4 vai trò hạt nhân (**PM**, **BA**, **FE**, **BE**), được xây dựng theo quy trình **open-sdlc-skills** (`/product-define` → `/architect-design` → `/pm-sprint-delivery` → `/engineer-implement` → `/qa-e2e-test`).

- **GitHub Project Board:** https://github.com/users/xuannhj/projects/2
- **SRS / Epic Umbrella:** [#9](https://github.com/xuannhj/ai-thuc-chien/issues/9)
- **Tài liệu SRS:** [docs/product/team-website-srs.md](docs/product/team-website-srs.md)
- **Tài liệu Kiến trúc:** [docs/architecture/team-website-architecture.md](docs/architecture/team-website-architecture.md)

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS v4 + Lucide Icons
- **Contracts & Validation:** Zod (Single Source of Truth cho Frontend & Backend API)
- **Testing:** Vitest + React Testing Library
- **Container & CI:** Docker (multi-stage), Docker Compose, GitHub Actions

## Chạy cục bộ

```bash
npm ci
npm run dev
```

Mở http://localhost:3000 trên trình duyệt.

## Kiểm thử & Quality Gates

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Chạy bằng Docker

```bash
docker compose up --build
```
