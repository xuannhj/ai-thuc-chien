# PRD / SRS: Website giới thiệu Team (PM, BA, FE, BE)

- **Ngày lập:** 2026-11-30
- **Trạng thái:** `accepted` *(đã duyệt ngày 2026-11-30 bởi `@xuannhj` — vượt qua Stage 1 `/product-define`)*
- **Nguồn phân tích:** [user-story-team-website.md](file:///c:/Users/xuann/Downloads/user-story-team-website.md)
- **Phương pháp áp dụng:** `open-sdlc-skills` (`/product-define`, `_shared/labels.md`, `_shared/estimates.md`, `_shared/verification.md`)
- **Repository:** https://github.com/xuannhj/ai-thuc-chien
- **Đích đồng bộ:** https://github.com/users/xuannhj/projects/2

> [!NOTE]
> SRS đã được duyệt và đồng bộ sang **GitHub Project #2** (`ai-thuc-chien`) cùng 9 GitHub Issues (`#1`–`#9`) trên `xuannhj/ai-thuc-chien` (kèm liên kết Sub-issues vào Epic `#9`).

---

## 1. Problem Statement (Vấn đề cần giải quyết)

Theo nguyên tắc **Problem before solution** của `/product-define`:

- **Ai đang gặp vấn đề:** Đối tác, khách hàng tiềm năng và nhà tuyển dụng khi muốn đánh giá năng lực của nhóm 4 thành viên (`PM`, `BA`, `FE`, `BE`).
- **Thực trạng & chi phí (Giả định cần xác thực):** Hiện chưa có một trang thông tin tập trung, chuyên nghiệp và dễ cập nhật để giới thiệu tổng quan định hướng nhóm cùng hồ sơ năng lực, dự án tiêu biểu và kênh liên hệ của từng thành viên. Việc gửi CV/slide rời rạc khiến người xem mất thời gian tổng hợp và khó hình dung sự phối hợp giữa 4 vai trò.
- **Bằng chứng hiện có:** *Chưa có dữ liệu định lượng hoặc trích dẫn khách hàng trong tài liệu nguồn — được ghi nhận là giả định cần kiểm chứng, không tự suy diễn.*
- **Mức độ phù hợp của giải pháp:** Một website công khai, nhẹ, responsive lấy dữ liệu hồ sơ động từ Backend API đáp ứng trực tiếp nhu cầu tra cứu nhanh năng lực đội ngũ và liên hệ hợp tác, đồng thời giúp nhóm tự cập nhật thông tin mà không cần sửa code giao diện.

---

## 2. Target User (Người dùng mục tiêu)

| Nhóm người dùng | Vai trò | Mục tiêu chính (Job-to-be-done) |
| :--- | :--- | :--- |
| **Khách truy cập bên ngoài** | Đối tác / Khách hàng tiềm năng / Nhà tuyển dụng | Đánh giá nhanh năng lực tổng thể của team và từng vai trò (`PM`, `BA`, `FE`, `BE`) trong 2–3 phút, sau đó liên hệ đúng người/đúng kênh khi có nhu cầu hợp tác. |
| **Thành viên nội bộ (gián tiếp)** | PM / BA / FE / BE | Cập nhật thông tin hồ sơ (bio, kỹ năng, dự án, link liên hệ) thông qua dữ liệu Backend mà không cần hardcode lại giao diện Frontend. |

---

## 3. Success Metrics (Chỉ số đo lường thành công)

| Chỉ số | Baseline hiện tại | Mục tiêu đề xuất (30 ngày sau launch) | Cách đo |
| :--- | :--- | :--- | :--- |
| **Tỉ lệ xem hồ sơ chi tiết (Profile Detail View Rate)** | Chưa có *(cần instrument trước khi launch)* | ≥ 40% phiên truy cập mở ít nhất 1 hồ sơ thành viên | Event tracking khi gọi `GET /api/members/:id` hoặc click "Xem chi tiết" |
| **Tỉ lệ nhấp kênh liên hệ (Contact CTR)** | Chưa có *(cần instrument)* | ≥ 10% phiên truy cập click CTA liên hệ / Email / LinkedIn / GitHub | Click event trên CTA và external links |
| **Hiệu năng & Độ ổn định hiển thị (LCP & Error-free Load)** | Chưa có | LCP ≤ 2.5s trên Desktop & Mobile; 0 lỗi vỡ layout ở 375px và 1280px | Lighthouse + E2E responsive check |

---

## 4. MVP Scope — Hành trình cốt lõi (Core User Journey)

**Hành trình cốt lõi (Happy Path cho `/qa-e2e-test`):**
> Khách truy cập mở website (Desktop hoặc Mobile) → Đọc tổng quan team ở Hero/About và bấm CTA → Xem đủ 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) được tải từ Backend API → Lọc thử theo một vai trò cụ thể rồi quay về `All` → Nhấn vào một thành viên để xem hồ sơ chi tiết (kinh nghiệm, dự án tiêu biểu) và nhấp kênh liên hệ (Email / LinkedIn / GitHub).

```mermaid
flowchart LR
    A["Khách mở Website"] --> B["Xem Hero / About & bấm CTA"]
    B --> C["Frontend gọi GET /api/members"]
    C -->|Thành công| D["Hiển thị 4 thẻ: PM, BA, FE, BE"]
    C -->|Đang tải / Lỗi| E["Hiển thị Loading Skeleton / Error + Retry"]
    D --> F["Lọc theo Role: All / PM / BA / FE / BE"]
    D --> G["Chọn thành viên -> GET /api/members/:id"]
    G --> H["Xem chi tiết & click Email / LinkedIn / GitHub"]
```

---

## 5. Đặc tả Yêu cầu Chức năng — P0 User Stories (MVP)

Mỗi P0 Story được chuẩn hóa theo định dạng `open-sdlc-skills` để sẵn sàng tạo thành 1 GitHub Issue độc lập và gắn vào GitHub Project #2.

### US-01: Backend API cung cấp danh sách & chi tiết thành viên *(Contract-first)*
- **Priority:** `P0 (MVP)` · **Type:** `feature-request` · **Labels:** `product`, `phase-1-flow`, `size:M`
- **Role phụ trách chính:** `BE` (phối hợp `BA` chốt schema)
- **Blocked by:** `none`
- **Story:** Là Frontend ứng dụng và thành viên đội ngũ, tôi muốn có Backend API trả về danh sách và hồ sơ chi tiết của 4 thành viên (`PM`, `BA`, `FE`, `BE`) từ nguồn dữ liệu có cấu trúc (DB/seed), để giao diện không hardcode dữ liệu và dễ cập nhật về sau.
- **Acceptance Criteria:**
  - [ ] `GET /api/members` trả về HTTP `200` với mảng JSON gồm đầy đủ 4 thành viên khởi tạo (`PM`, `BA`, `FE`, `BE`).
  - [ ] Hỗ trợ query lọc `GET /api/members?role=PM|BA|FE|BE` (case-insensitive hoặc chuẩn hóa enum rõ ràng); giá trị `role` không hợp lệ trả về HTTP `400` với message lỗi rõ ràng.
  - [ ] Mỗi phần tử danh sách có đủ các trường tối thiểu: `id`, `fullName`, `role` (`PM` | `BA` | `FE` | `BE`), `avatarUrl`, `shortBio`, `skills` (mảng chuỗi).
  - [ ] `GET /api/members/:id` trả về HTTP `200` gồm đầy đủ trường tóm tắt cộng thêm: `experience`, `featuredProjects` (tên dự án, vai trò, mô tả ngắn), `contactLinks` (`email`, `linkedin`, `github`).
  - [ ] `GET /api/members/:id` với `id` không tồn tại trả về HTTP `404` với định dạng JSON lỗi thống nhất.
  - [ ] Contract API được định nghĩa typed (OpenAPI/Schema/Zod/Proto tùy stack ở bước `/architect-design`) và có unit/contract test chạy xanh trong CI.

---

### US-02: Khu vực giới thiệu tổng quan Team (Hero / About Section)
- **Priority:** `P0 (MVP)` · **Type:** `feature-request` · **Labels:** `product`, `phase-1-flow`, `size:S`, `needs-verification`
- **Role phụ trách chính:** `FE` (nội dung từ `PM`/`BA`)
- **Blocked by:** `none`
- **Story:** Là khách truy cập, tôi muốn thấy tên team, slogan, mô tả định hướng làm việc và nút CTA ngay phần đầu trang, để nắm nhanh giá trị đội ngũ và đi ngay tới danh sách thành viên hoặc khu vực liên hệ.
- **Acceptance Criteria:**
  - [ ] Hiển thị đầy đủ: tên team, slogan, mô tả ngắn gọn về định hướng làm việc của nhóm.
  - [ ] Có ít nhất 1 nút CTA chính (ví dụ: *"Khám phá đội ngũ"* / *"Liên hệ hợp tác"*) cuộn mượt tới đúng section mục tiêu (`#team-members` hoặc `#contact`).
  - [ ] Không có lỗi tràn ngang (`horizontal scroll`) hay cắt chữ trên viewport Desktop (`1280×800`) và Mobile (`375×812`).
- **Verify on dev:** Mở trang chủ trên Desktop và Mobile → xác nhận hiển thị đủ tên team, slogan, mô tả, bấm CTA cuộn đúng tới khu vực thành viên/liên hệ.

---

### US-03: Hiển thị danh sách 4 thẻ thành viên từ API & xử lý Loading/Error/Responsive
- **Priority:** `P0 (MVP)` · **Type:** `feature-request` · **Labels:** `product`, `phase-1-flow`, `size:M`, `needs-verification`
- **Role phụ trách chính:** `FE`
- **Blocked by:** `#US-01` *(có thể phát triển song song ngay khi contract của US-01 được chốt)*
- **Story:** Là khách truy cập, tôi muốn xem danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) được tải động từ Backend API với trạng thái loading/lỗi thân thiện và hiển thị đẹp trên mọi thiết bị, để nắm nhanh năng lực đội ngũ.
- **Acceptance Criteria:**
  - [ ] Giao diện gọi `GET /api/members` để render danh sách thành viên (không hardcode dữ liệu 4 thành viên trên FE).
  - [ ] Hiển thị đầy đủ 4 thẻ ứng với 4 vai trò `PM`, `BA`, `FE`, `BE`; mỗi thẻ có đủ: ảnh đại diện (có ảnh/avatar fallback nếu URL ảnh lỗi), họ tên, vai trò (Role), giới thiệu ngắn (Bio), danh sách kỹ năng nổi bật (Tags), và hành động **Xem chi tiết**.
  - [ ] Khi API đang tải: hiển thị trạng thái loading (skeleton cards) giữ ổn định bố cục.
  - [ ] Khi API gặp lỗi (HTTP 5xx hoặc mất kết nối): hiển thị thông báo lỗi thân thiện bằng tiếng Việt kèm nút **Thử lại (Retry)**, không vỡ layout hay màn hình trắng.
  - [ ] Responsive: Desktop hiển thị lưới 2 hoặc 4 cột cân đối; Mobile hiển thị 1 cột rõ ràng, dễ cuộn và thao tác chạm.
- **Verify on dev:** Kiểm tra tải bình thường (4 thẻ), bật network throttling (thấy loading skeleton), giả lập API lỗi 500 (thấy thông báo lỗi + nút Retry hoạt động), kiểm tra ở 1280px và 375px.

---

### US-04: Bộ lọc thành viên theo vai trò (Role Filter)
- **Priority:** `P0 (MVP)` · **Type:** `feature-request` · **Labels:** `product`, `phase-1-flow`, `size:S`, `needs-verification`
- **Role phụ trách chính:** `FE` (phối hợp `BE` nếu lọc server-side)
- **Blocked by:** `#US-03`
- **Story:** Là khách truy cập, tôi muốn lọc danh sách thành viên theo các vai trò `All`, `PM`, `BA`, `FE`, `BE`, để tìm nhanh người có chuyên môn phù hợp nhu cầu của mình.
- **Acceptance Criteria:**
  - [ ] Hiển thị thanh lọc gồm đúng 5 tùy chọn: `All` (mặc định được chọn), `PM`, `BA`, `FE`, `BE`.
  - [ ] Tùy chọn đang chọn có trạng thái active dễ phân biệt (kèm `aria-pressed` hoặc `aria-selected`).
  - [ ] Chọn một vai trò cụ thể chỉ hiển thị thành viên có `role` tương ứng; chọn lại `All` hiển thị đầy đủ 4 thành viên.
  - [ ] Trên Mobile (`375px`), các nút lọc hiển thị gọn (wrap hoặc cuộn ngang mượt), không bị tràn vỡ giao diện.
- **Verify on dev:** Nhấn lần lượt `PM` → `BA` → `FE` → `BE` → `All` trên Desktop và Mobile, xác nhận đúng số lượng và vai trò thẻ hiển thị.

---

### US-05: Xem hồ sơ chi tiết thành viên & Kênh liên hệ
- **Priority:** `P0 (MVP)` · **Type:** `feature-request` · **Labels:** `product`, `phase-1-flow`, `size:M`, `needs-verification`
- **Role phụ trách chính:** `FE`
- **Blocked by:** `#US-01`, `#US-03`
- **Story:** Là khách truy cập, tôi muốn nhấn vào thẻ thành viên (hoặc nút "Xem chi tiết") để xem kinh nghiệm, dự án tiêu biểu và link liên hệ (LinkedIn / GitHub / Email), để hiểu sâu năng lực và chủ động liên hệ hợp tác.
- **Acceptance Criteria:**
  - [ ] Khi nhấn vào thẻ thành viên hoặc nút **Xem chi tiết**, giao diện gọi `GET /api/members/:id` và mở Modal/Drawer (hoặc trang chi tiết `/members/:id`).
  - [ ] Hiển thị đầy đủ: ảnh đại diện, họ tên, vai trò, bio, kỹ năng, kinh nghiệm làm việc, danh sách dự án tiêu biểu và các link liên hệ (`Email` dùng `mailto:`, `LinkedIn` và `GitHub` mở tab mới có `rel="noopener noreferrer"`).
  - [ ] Nếu một link liên hệ tùy chọn bị trống trong dữ liệu, ẩn nút đó một cách sạch sẽ (không render link chết).
  - [ ] Khi API chi tiết đang tải hoặc lỗi: hiển thị trạng thái loading/thông báo lỗi thân thiện bên trong view chi tiết, không crash.
  - [ ] Đóng/quay lại danh sách dễ dàng bằng nút đóng, click backdrop hoặc phím `Esc` (nếu là Modal); cuộn tốt trên Mobile.
- **Verify on dev:** Mở chi tiết từng thành viên trong 4 người trên Desktop & Mobile, kiểm tra hiển thị đầy đủ kinh nghiệm/dự án/links và thao tác đóng/mở.

---

## 6. Yêu cầu Phi chức năng (Non-Functional Requirements — NFR)

| Hạng mục | Yêu cầu cụ thể & đo được |
| :--- | :--- |
| **Responsive & Mobile-first** | Hoạt động chuẩn tại các breakpoint phổ biến: Mobile (`375px`), Tablet (`768px`), Desktop (`1280px+`). Không lỗi `overflow-x`. |
| **Hiệu năng (Performance)** | Ảnh đại diện tối ưu kích thước/lazy-load; thời gian phản hồi API p95 < 300ms (dữ liệu nội bộ 4 bản ghi); LCP ≤ 2.5s. |
| **Độ tin cậy (Reliability)** | Mọi trạng thái API (`loading`, `empty`, `error`) đều có UI dự phòng, không bao giờ gây trắng trang. |
| **Khả năng truy cập (Accessibility)** | Ảnh có `alt` mô tả tên thành viên; nút lọc và modal thao tác được bằng bàn phím (`Tab`, `Enter`, `Esc`). |
| **Bảo trì & Dữ liệu** | Không hardcode hồ sơ thành viên trong mã nguồn FE; dữ liệu quản lý tập trung qua Backend API + seed/DB. |

---

## 7. Later Phases (Giai đoạn sau — P1 / P2)

| Mã | Hạng mục | Priority | Lý do đẩy sang giai đoạn sau |
| :--- | :--- | :--- | :--- |
| **US-06** | Form gửi tin nhắn liên hệ trực tiếp trên website | `P1` | Cần thêm luồng gửi email/lưu message & chống spam; MVP có thể dùng link Email/LinkedIn/GitHub trước để ship nhanh. |
| **US-07** | Mục **Dự án tiêu biểu của Team** (Team Portfolio) | `P1` | Tăng độ thuyết phục nhưng không bắt buộc cho hành trình MVP xem 4 thành viên. |
| **US-08** | Trang quản trị (Admin CMS) quản lý thành viên | `P2` | Với đội ngũ cố định 4 người ở giai đoạn đầu, cập nhật qua DB/seed nhanh và ít rủi ro bảo mật (chưa cần auth/RBAC). |

---

## 8. Out of Scope (Ngoài phạm vi MVP)

- **Hệ thống đăng nhập / tài khoản khách truy cập:** Website là trang giới thiệu công khai, không yêu cầu xác thực người dùng cuối.
- **Đa ngôn ngữ (i18n) / Chuyển đổi Anh–Việt:** MVP tập trung 1 ngôn ngữ chính để giữ gọn phạm vi.
- **Blog / Tin tức / Đặt lịch họp tự động:** Không nằm trong mục tiêu cốt lõi giới thiệu đội ngũ 4 thành viên.

---

## 9. Trạng thái đồng bộ lên GitHub Project #2

- **GitHub Project #2:** https://github.com/users/xuannhj/projects/2/views/1
- **Repository liên kết:** https://github.com/xuannhj/ai-thuc-chien

| Issue | Hạng mục đã đồng bộ | Type & Workflow Labels | Priority | Size / Estimate | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [#9](https://github.com/xuannhj/ai-thuc-chien/issues/9) | `Sprint 2026-W49: [EPIC] SRS / MVP Website giới thiệu Team (PM, BA, FE, BE)` | `epic`, `product`, `sprint` | `P0` | `L` / 10h | Umbrella (Sub-issues `#1`–`#8`) |
| [#1](https://github.com/xuannhj/ai-thuc-chien/issues/1) | `[US-01] Backend API cung cấp danh sách & chi tiết thành viên` | `enhancement`, `product`, `phase-1-flow`, `size:M` | `P0` | `M` / 3h | `none` |
| [#2](https://github.com/xuannhj/ai-thuc-chien/issues/2) | `[US-02] Khu vực giới thiệu tổng quan Team (Hero / About Section)` | `enhancement`, `product`, `phase-1-flow`, `size:S`, `needs-verification` | `P0` | `S` / 1h | `none` |
| [#3](https://github.com/xuannhj/ai-thuc-chien/issues/3) | `[US-03] Lưới 4 thẻ thành viên từ API & trạng thái Loading/Error/Responsive` | `enhancement`, `product`, `phase-1-flow`, `size:M`, `needs-verification` | `P0` | `M` / 3h | `#1` |
| [#4](https://github.com/xuannhj/ai-thuc-chien/issues/4) | `[US-04] Bộ lọc danh sách thành viên theo vai trò (Role Filter)` | `enhancement`, `product`, `phase-1-flow`, `size:S`, `needs-verification` | `P0` | `S` / 1h | `#3` |
| [#5](https://github.com/xuannhj/ai-thuc-chien/issues/5) | `[US-05] Xem hồ sơ chi tiết thành viên & Kênh liên hệ` | `enhancement`, `product`, `phase-1-flow`, `size:M`, `needs-verification` | `P0` | `M` / 3h | `#1`, `#3` |
| [#6](https://github.com/xuannhj/ai-thuc-chien/issues/6) | `[US-06] Form gửi tin nhắn liên hệ trực tiếp trên website (P1)` | `enhancement`, `product`, `phase-2-optimize`, `size:M` | `P1` | `M` / 3h | Deferred |
| [#7](https://github.com/xuannhj/ai-thuc-chien/issues/7) | `[US-07] Mục Dự án tiêu biểu của Team / Team Portfolio (P1)` | `enhancement`, `product`, `phase-2-optimize`, `size:M` | `P1` | `M` / 3h | Deferred |
| [#8](https://github.com/xuannhj/ai-thuc-chien/issues/8) | `[US-08] Trang quản trị Admin cập nhật hồ sơ thành viên (P2)` | `enhancement`, `product`, `phase-2-optimize`, `size:L` | `P2` | `L` / 6h | `#1` (Deferred) |

**Critical Path (Đường găng MVP):** `#1 (API Contract & Endpoints) → #3 (Team Cards UI) → #5 (Member Detail)` *(`#2` chạy song song với `#1`; `#4` chạy song song với `#5` sau khi `#3` xong)*.

---

## 10. Decided (Các quyết định đã chốt — 2026-11-30)

| # | Quyết định | Trạng thái | Người xác nhận |
| :--- | :--- | :--- | :--- |
| **Q1** | MVP chỉ hiển thị link Email/LinkedIn/GitHub; Form liên hệ đẩy sang P1 (`#6`). | Default accepted | `@xuannhj` (duyệt SRS) |
| **Q2** | MVP cập nhật 4 thành viên qua DB/seed data; Admin UI đẩy sang P2 (`#8`). | Default accepted | `@xuannhj` (duyệt SRS) |
| **Q3** | MVP chỉ hiển thị dự án tiêu biểu trong hồ sơ từng thành viên; Team Portfolio đẩy sang P1 (`#7`). | Default accepted | `@xuannhj` (duyệt SRS) |
| **Q4** | Đồng bộ thành GitHub Issues thật trên `xuannhj/ai-thuc-chien` và gắn vào GitHub Project #2. | Decided | `@xuannhj` |

---

## 11. Open Questions & Assumptions (Giả định còn mở cho giai đoạn sau)

- **Baseline metrics:** Chưa có số liệu đo lường hiện tại — cần gắn event tracking (detail view, contact link CTR) trước khi launch MVP.
- **Stack kỹ thuật & repo code cục bộ:** Sẽ được chốt ở bước tiếp theo `/architect-design` (Stage 2) và lưu `docs/product/team-website-srs.md` khi khởi tạo mã nguồn trong `xuannhj/ai-thuc-chien`.
