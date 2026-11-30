# Architecture Design: Website giới thiệu Team (PM, BA, FE, BE)

- **Ngày lập:** 2026-11-30
- **Trạng thái:** `accepted` (Stage 2 `/architect-design` — `open-sdlc-skills`)
- **SRS / PRD tham chiếu:** [team-website-srs.md](../product/team-website-srs.md)
- **Sprint Epic:** [#9](https://github.com/xuannhj/ai-thuc-chien/issues/9)
- **GitHub Project:** https://github.com/users/xuannhj/projects/2

---

## 1. Stack & Component Layout (Backend + Frontend Separation)

Hệ thống được tách thành **2 ứng dụng độc lập** trong cùng repository (`backend/` và `frontend/`), đóng gói riêng từng `Dockerfile` và điều phối qua `docker-compose.yml`:

| Component | Thư mục | Trách nhiệm | Ngôn ngữ & Framework | Lý do chọn (theo `/architect-design`) |
| :--- | :--- | :--- | :--- | :--- |
| **Backend API Service** | `backend/` | Cung cấp REST API `GET /api/members`, `GET /api/members?role=...`, `GET /api/members/:id`, `GET /api/team`, `GET /health`. | **TypeScript (Node.js LTS, ESM) + Express + Zod** | Thành phần IO-bound service tách biệt hoàn toàn khỏi FE, chia sẻ cùng ngôn ngữ TypeScript để tái sử dụng chuẩn Zod contract và giữ chi phí vận hành thấp. |
| **Frontend Web App** | `frontend/` | Giao diện responsive Desktop/Mobile: Hero/About (`#2`), lưới 4 thẻ thành viên (`#3`), bộ lọc vai trò (`#4`), modal hồ sơ chi tiết (`#5`). | **TypeScript + Next.js (App Router) + React + Tailwind CSS** | Stack FE chuẩn mặc định của `open-sdlc-skills`. Kết nối tới Backend qua HTTP (`BACKEND_URL` rewrite `/api/:path*` hoặc `NEXT_PUBLIC_API_URL`). |
| **Typed Contracts** | `backend/src/contracts/` & `frontend/src/contracts/` | Định nghĩa schema & type bằng Zod (`MemberRoleSchema`, `MemberSummarySchema`, `MemberDetailSchema`, `TeamInfoSchema`, `ApiErrorSchema`). | **TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) + Zod** | Mọi input/output ở ranh giới HTTP đều được parse tại runtime bằng Zod, không dùng `as` cast. |
| **Data Layer** | `backend/src/repositories/`, `backend/data/members.json` | Đọc dữ liệu có cấu trúc của 4 thành viên & team info qua interface `MemberRepository`. | **JSON Seed + Repository Interface** | Tách side-effect đọc file khỏi Express router; sẵn sàng chuyển sang PostgreSQL/SQLite ở Phase 2 (`#8`). |
| **Container & CI** | `backend/Dockerfile`, `frontend/Dockerfile`, `docker-compose.yml`, `.github/workflows/ci.yml` | Build độc lập 2 container và chạy 2 CI job (`backend` + `frontend`) trên mọi PR. | **Docker + GitHub Actions** | Mọi PR đều đi qua gate `tsc --noEmit` + `eslint` + `vitest` + `build` cho cả Backend và Frontend. |

### Deviation ghi nhận
- Mặc định của `open-sdlc-skills/architect/design.md` ưu tiên Go + Protobuf/grpc-gateway cho backend microservice.
- **Lý do điều chỉnh có chủ đích:** API MVP là service IO-bound phục vụ 4 hồ sơ thành viên; chọn **Node.js + Express + TypeScript + Zod** tách riêng trong `backend/` giúp tách biệt hoàn toàn trách nhiệm BE/FE mà vẫn giữ đồng bộ một ngôn ngữ TypeScript với `frontend/`, phù hợp môi trường Node/Docker hiện có.

---

## 2. Typed API Contracts (`member.schema.ts`)

### 2.1 Enum & Models
- `MemberRole`: `"PM" | "BA" | "FE" | "BE"`
- `MemberSummary`: `id`, `fullName`, `role`, `roleTitle`, `avatarUrl`, `shortBio`, `skills`
- `MemberDetail` (mở rộng `MemberSummary`): `experience`, `featuredProjects`, `contactLinks` (`email`, `linkedin`, `github`)
- `ApiError`: `{ error: { code: string, message: string, details?: unknown } }`

### 2.2 Endpoints (Backend `:4000`)
| Method & Path | Query / Param | Success | Error |
| :--- | :--- | :--- | :--- |
| `GET /health` | — | `200 OK` — `{ status: "ok" }` | — |
| `GET /api/members` | Optional `?role=PM\|BA\|FE\|BE` (case-insensitive) | `200 OK` — `{ data: MemberSummary[] }` | `400 Bad Request` (`INVALID_ROLE`) |
| `GET /api/members/:id` | Path param `id` | `200 OK` — `{ data: MemberDetail }` | `404 Not Found` (`MEMBER_NOT_FOUND`) |
| `GET /api/team` | — | `200 OK` — `{ data: TeamInfo }` | `500 Internal Server Error` (`INTERNAL_ERROR`) |

---

## 3. Data Flow & Failure Paths

```mermaid
flowchart LR
    U["Browser (Desktop 1280px / Mobile 375px)"] -->|"Next.js UI :3000"| FE["Frontend (Next.js App Router)"]
    FE -->|"GET /api/members?role=..."| BE["Backend API (Express :4000)"]
    BE -->|"Zod validate & query"| REPO["MemberRepository (backend/data/members.json)"]
    BE -->|"400 INVALID_ROLE / 404 MEMBER_NOT_FOUND"| FE
    REPO -->|"200 MemberSummary[] / MemberDetail"| FE
```

- **CORS & Proxy:** Backend bật CORS cho phép Frontend gọi trực tiếp; đồng thời `frontend/next.config.ts` cấu hình rewrite `/api/:path*` → `${BACKEND_URL}/api/:path*` (mặc định `http://localhost:4000/api/:path*`) để chạy mượt trên cả dev lẫn Docker network.
- **Loading / Error states:** FE hiển thị 4 Skeleton cards khi tải, thông báo lỗi tiếng Việt kèm nút **Thử lại** khi API lỗi, avatar fallback chữ cái đầu nếu URL ảnh lỗi, và ẩn các link liên hệ trống.

---

## 4. Test Strategy (TDD — Red → Green → Refactor)

| Service / Issue | Phạm vi kiểm thử tự động | Công cụ |
| :--- | :--- | :--- |
| `backend/` (`#1`) | Zod schemas, `MemberRepository`, `GET /api/members` (4 thành viên, lọc theo role, case-insensitive, `400` khi sai role), `GET /api/members/:id` (`200` đủ trường, `404` khi không tồn tại), `GET /health`. | Vitest + Supertest |
| `frontend/` (`#2`) | `HeroSection`: render tên team, slogan, mô tả, CTA cuộn mượt tới `#team-members` và link liên hệ. | Vitest + Testing Library |
| `frontend/` (`#3`) | `MemberGrid`: gọi `GET /api/members` qua `api-client`, hiển thị skeleton khi loading, hiển thị 4 thẻ đủ thông tin & fallback avatar, hiển thị error + nút Thử lại khi API lỗi. | Vitest + Testing Library |
| `frontend/` (`#4`) | `RoleFilter`: 5 nút `All`, `PM`, `BA`, `FE`, `BE`, `aria-pressed`, lọc đúng danh sách và quay lại `All`. | Vitest + Testing Library |
| `frontend/` (`#5`) | `MemberDetailModal`: gọi `GET /api/members/:id`, hiển thị loading/error, hiển thị đủ experience/featuredProjects/contactLinks, ẩn link rỗng, đóng bằng nút đóng / backdrop / phím `Esc`. | Vitest + Testing Library |
| E2E | Chạy đồng thời Backend (`:4000`) + Frontend (`:3000`), kiểm thử Happy Path trên Desktop (`1280×800`) và Mobile (`375×812`), chụp ảnh minh chứng lưu tại `e2e/E2E-REPORT.md`. | Live servers + Browser verification |
