# ai-thuc-chien — Website giới thiệu Team (Nexus Agile Pod)

> **Dự án Buổi 1** — Chương trình **AI thực chiến – FA26** (*AI-Augmented Software Engineering: From Requirements to Working Software*), học kỳ Fall 2026.

Dự án Website giới thiệu Team gồm 4 vai trò hạt nhân (**PM**, **BA**, **FE**, **BE**), được tách thành 2 ứng dụng độc lập **`backend/`** và **`frontend/`**, xây dựng theo quy trình **open-sdlc-skills** (`/product-define` → `/architect-design` → `/pm-sprint-delivery` → `/engineer-implement` → `/qa-e2e-test`).

- **GitHub Project Board:** https://github.com/users/xuannhj/projects/2
- **SRS / Epic Umbrella:** [#9](https://github.com/xuannhj/ai-thuc-chien/issues/9)
- **Tài liệu SRS:** [docs/product/team-website-srs.md](docs/product/team-website-srs.md)
- **Tài liệu Kiến trúc:** [docs/architecture/team-website-architecture.md](docs/architecture/team-website-architecture.md)

## Cấu trúc dự án

```text
ai-thuc-chien/
├── backend/                 # Express + TypeScript + Zod REST API (Port 4000)
├── frontend/                # Next.js 15 + React 19 + Tailwind CSS (Port 3000)
├── docs/                    # Tài liệu SRS & Architecture
├── docker-compose.yml       # Chạy đồng thời Backend & Frontend
└── .github/workflows/ci.yml # CI kiểm tra độc lập cho backend & frontend
```

## Chạy cục bộ (2 Terminal)

**1. Backend API (`http://localhost:4000`):**
```bash
cd backend
npm ci
npm run dev
```

**2. Frontend Web (`http://localhost:3000`):**
```bash
cd frontend
npm ci
npm run dev
```

## Chạy bằng Docker Compose

```bash
docker compose up --build
```

## Kiểm thử & Quality Gates

```bash
# Backend
cd backend && npm run typecheck && npm run lint && npm test && npm run build

# Frontend
cd frontend && npm run typecheck && npm run lint && npm test && npm run build
```
