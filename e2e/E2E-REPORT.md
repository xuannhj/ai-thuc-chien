# E2E Verification Report — Website giới thiệu Team (`Nexus Agile Pod`)

- **Ngày kiểm thử:** 2026-11-30
- **Môi trường kiểm thử:** Local Production Servers (`backend/` Express tại `http://localhost:4000` + `frontend/` Next.js tại `http://localhost:3000`)
- **Phạm vi kiểm chứng:** Hành trình MVP P0 (`#1`–`#5`) trên Desktop (`1280×800`) và Mobile (`375×812`)

---

## Tổng hợp kết quả theo Acceptance Criteria

| Issue | Hạng mục kiểm thử | Kết quả | Ghi chú & Minh chứng |
| :--- | :--- | :---: | :--- |
| **#1** | `GET /api/members`, `?role=PM\|BA\|FE\|BE`, `GET /api/members/:id` | ✅ PASS | Tất cả request từ FE đều trả HTTP `200`/`304`, dữ liệu động khớp `backend/data/members.json`. |
| **#2** | Hero / About & CTA (`#team-members`, `#contact`) | ✅ PASS | Hiển thị đủ tên team (`Nexus Agile Pod`), slogan, mô tả định hướng và 2 nút CTA; không lỗi tràn ngang trên `1280px` và `375px`. |
| **#3** | Lưới 4 thẻ thành viên từ API & Responsive | ✅ PASS | Hiển thị đủ 4 thành viên (`PM`, `BA`, `FE`, `BE`) với ảnh, vai trò, bio, kỹ năng, nút **Xem chi tiết**. |
| **#4** | Bộ lọc vai trò (`All`, `PM`, `BA`, `FE`, `BE`) | ✅ PASS | Lần lượt chọn `PM` → `BA` → `FE` → `BE` hiển thị đúng 1 thành viên tương ứng; chọn `All` hiển thị đủ 4 thành viên. |
| **#5** | Hồ sơ chi tiết thành viên & Kênh liên hệ | ✅ PASS | Mở Modal gọi `GET /api/members/pm-01` (`200`), hiển thị đủ kinh nghiệm, dự án tiêu biểu, link `Email`/`LinkedIn`/`GitHub`; đóng mượt bằng phím `Esc` và nút Đóng trên Mobile. |

---

## Polish Fixes đã áp dụng sau vòng E2E
1. **Hiển thị đầy đủ họ tên trên Desktop 4 cột (`MemberCard.tsx`):** Bỏ `truncate` để tên tiếng Việt 4 chữ không bị cắt dấu `...`.
2. **Navbar Mobile (`Navbar.tsx`):** Thêm `whitespace-nowrap` để chữ `"Đội ngũ"` và `"Liên hệ"` không xuống dòng trên màn hình `375px`.
3. **Avatar tải ngay lập tức (`MemberAvatar.tsx`):** Bỏ `loading="lazy"` cho 4 avatar để ảnh hiển thị tức thì trên mọi viewport.
4. **App Icon (`frontend/src/app/icon.svg`):** Bổ sung SVG icon loại bỏ lỗi `404 /favicon.ico`.

---

## Ảnh minh chứng E2E
- [Desktop Full Page](screenshots/desktop-full.png)
- [Desktop Member Detail Modal](screenshots/desktop-modal.png)
- [Mobile 375px Full Page](screenshots/mobile-full.png)
- [Mobile 375px Detail Modal](screenshots/mobile-modal.png)
