# Architecture Design: Website giới thiệu Team (PM, BA, FE, BE)

- **Ngày lập:** 2026-11-30
- **Trạng thái:** `accepted` (Stage 2 `/architect-design` — `open-sdlc-skills`)
- **SRS / PRD tham chiếu:** [team-website-srs.md](../product/team-website-srs.md)
- **Sprint Epic:** [#9](https://github.com/xuannhj/ai-thuc-chien/issues/9)
- **GitHub Project:** https://github.com/users/xuannhj/projects/2

---

## 1. Stack & Component Layout (Single Language Rationale)

| Component | Trách nhiệm | Ngôn ngữ & Framework | Lý do chọn (theo `/architect-design`) |
| :--- | :--- | :--- | :--- |
| **Web Frontend (`src/app`, `src/components`)** | Giao diện responsive Desktop/Mobile: Hero/About (`#2`), lưới 4 thẻ thành viên (`#3`), bộ lọc vai trò (`#4`), modal hồ sơ chi tiết (`#5`). | **TypeScript + Next.js (App Router) + React + Tailwind CSS** | Stack FE chuẩn mặc định của `open-sdlc-skills`. |
| **Backend BFF API (`src/app/api/**`)** | REST API `GET /api/members`, `GET /api/members?role=...`, `GET /api/members/:id`, `GET /api/team`. | **TypeScript (Next.js Route Handlers, Node LTS ESM)** | Thành phần IO-bound BFF phục vụ dữ liệu 4 hồ sơ và chia sẻ trực tiếp typed contracts (`Zod`) với FE. Giữ 1 ngôn ngữ duy nhất giúp tối thiểu hóa chi phí build, lockfile và CI lane. |
| **Shared Contracts (`src/contracts/`)** | Định nghĩa schema & type duy nhất cho mọi ranh giới API. | **TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) + Zod** | Mọi input/output ở ranh giới API đều được parse tại runtime bằng Zod, không dùng `as` cast. |
| **Data Layer (`src/lib/member-repository.ts`, `data/members.json`)** | Đọc dữ liệu có cấu trúc của 4 thành viên & team info qua interface `MemberRepository`. | **JSON Seed + Repository Interface** | Tách side-effect đọc file khỏi business logic; dễ thay bằng SQLite/PostgreSQL ở Phase 2 (`#8`) mà không phá API contract. |
| **Container & CI (`Dockerfile`, `docker-compose.yml`, `.github/workflows/ci.yml`)** | Đóng gói multi-stage container và chạy gate CI tự động. | **Docker + GitHub Actions** | Mọi PR đều đi qua gate `tsc --noEmit` + `eslint` + `vitest` + `next build`. |

### Deviation ghi nhận
- Mặc định của `open-sdlc-skills/architect/design.md` ưu tiên Go + Protobuf/grpc-gateway cho backend microservice.
- **Lý do điều chỉnh có chủ đích:** Ứng dụng MVP là trang giới thiệu công khai đọc 4 bản ghi hồ sơ (IO-bound BFF), không có tác vụ concurrent nặng hay nhiều service giao tiếp liên ngôn ngữ. Chọn **Next.js Full-stack TypeScript + Zod** giúp chia sẻ 100% typed contract giữa FE/BE, giảm xuống 1 lockfile và 1 CI lane, đồng thời tương thích hoàn toàn với môi trường Node/Docker.

---

## 2. Typed API Contracts (`src/contracts/member.schema.ts`)

### 2.1 Enum & Models
- `MemberRole`: `"PM" | "BA" | "FE" | "BE"`
- `MemberSummary`:
  - `id: string`
  - `fullName: string`
  - `role: MemberRole`
  - `roleTitle: string`
  - `avatarUrl: string` (URL hợp lệ)
  - `shortBio: string`
  - `skills: string[]`
- `MemberDetail` (mở rộng `MemberSummary`):
  - `experience: string`
  - `featuredProjects: Array<{ name: string; role: string; description: string }>`
  - `contactLinks: { email?: string; linkedin?: string; github?: string }`
- `ApiError`:
  - `error: { code: string; message: string; details?: unknown }`

### 2.2 Endpoints
| Method & Path | Query / Param | Success | Error |
| :--- | :--- | :--- | :--- |
| `GET /api/members` | Optional `?role=PM\|BA\|FE\|BE` (case-insensitive) | `200 OK` — `{ data: MemberSummary[] }` | `400 Bad Request` (`INVALID_ROLE`) nếu `role` không thuộc enum |
| `GET /api/members/:id` | Path param `id` | `200 OK` — `{ data: MemberDetail }` | `404 Not Found` (`MEMBER_NOT_FOUND`) nếu không tồn tại |
| `GET /api/team` | — | `200 OK` — `{ data: TeamInfo }` | `500 Internal Server Error` (`INTERNAL_ERROR`) |

---

## 3. Data Flow & Failure Paths

```mermaid
flowchart LR
    U["Browser (Desktop 1280px / Mobile 375px)"] -->|"GET /api/members?role=..."| API["Next.js Route Handler"]
    API -->|"Zod validate role"| REPO["MemberRepository (data/members.json)"]
    API -->|"400 INVALID_ROLE"| U
    REPO -->|"200 MemberSummary[]"| U
    U -->|"Click Member Card -> GET /api/members/:id"| API2["Next.js Route Handler [id]"]
    API2 -->|"404 MEMBER_NOT_FOUND"| U
    API2 -->|"200 MemberDetail"| U
```

- **Loading state:** FE hiển thị 4 Skeleton cards giữ cố định bố cục, tránh Cumulative Layout Shift (CLS).
- **Error state (5xx / network error):** FE hiển thị thông báo lỗi tiếng Việt thân thiện kèm nút **Thử lại**, không crash hay trắng trang.
- **Avatar fallback:** Nếu URL ảnh bị lỗi tải (`onError`), hiển thị avatar chữ cái đầu (initials) theo màu vai trò.
- **Contact links:** Chỉ render các link có giá trị hợp lệ; `email` dùng `mailto:`, `linkedin` và `github` mở tab mới với `rel="noopener noreferrer"`.

---

## 4. Test Strategy (TDD — Red → Green → Refactor)

| Issue | Phạm vi kiểm thử tự động | Công cụ |
| :--- | :--- | :--- |
| `#1` | Zod schemas, `MemberRepository`, `GET /api/members` (4 thành viên, lọc theo role, case-insensitive, `400` khi sai role), `GET /api/members/:id` (`200` đủ trường, `404` khi không tồn tại). | Vitest |
| `#2` | `HeroSection`: render tên team, slogan, mô tả, CTA cuộn mượt tới `#team-members` và link liên hệ. | Vitest + Testing Library |
| `#3` | `MemberGrid`: gọi `GET /api/members` (không hardcode), hiển thị skeleton khi loading, hiển thị 4 thẻ đủ thông tin & fallback avatar, hiển thị error + nút Thử lại khi API lỗi. | Vitest + Testing Library |
| `#4` | `RoleFilter`: 5 nút `All`, `PM`, `BA`, `FE`, `BE`, `aria-pressed`, lọc đúng danh sách và quay lại `All`. | Vitest + Testing Library |
| `#5` | `MemberDetailModal`: gọi `GET /api/members/:id`, hiển thị loading/error, hiển thị đủ experience/featuredProjects/contactLinks, ẩn link rỗng, đóng bằng nút đóng / backdrop / phím `Esc`. | Vitest + Testing Library |
| E2E | Happy Path trên Desktop (`1280×800`) và Mobile (`375×812`), kiểm tra không `overflow-x`, chụp ảnh minh chứng lưu tại `e2e/E2E-REPORT.md`. | Live server + Browser verification |

---

## 5. Delivery Slices (Critical Path)
1. **Bootstrap & Architecture** (`main`): Cấu trúc Next.js + TS + Tailwind + Zod + CI + Docker + Docs.
2. **`#1` (`feat/us-01-members-api`)**: Contracts + Repository + API Routes + Unit/Contract tests.
3. **`#2` (`feat/us-02-hero-section`)**: Hero / About Section + CTA + Unit tests.
4. **`#3` (`feat/us-03-member-grid`)**: Typed API Client + MemberGrid + MemberCard + Skeleton + ErrorBanner + Unit tests.
5. **`#4` (`feat/us-04-role-filter`)**: RoleFilter (`All/PM/BA/FE/BE`) tích hợp vào danh sách + Unit tests.
6. **`#5` (`feat/us-05-member-detail-modal`)**: MemberDetailModal + Contact links + Keyboard/A11y + Unit tests.
