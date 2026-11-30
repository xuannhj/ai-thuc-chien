import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TeamDirectory } from "@/components/TeamDirectory";

const MOCK_MEMBERS = [
  {
    id: "pm-01",
    fullName: "Nguyễn Phạm Xuân Nhi",
    role: "PM",
    roleTitle: "Product / Project Manager",
    avatarUrl: "https://example.com/pm.jpg",
    shortBio: "Định hướng tầm nhìn sản phẩm.",
    skills: ["Product Strategy", "Agile / Scrum"],
  },
  {
    id: "ba-01",
    fullName: "Trần Minh Anh",
    role: "BA",
    roleTitle: "Lead Business Analyst",
    avatarUrl: "https://example.com/ba.jpg",
    shortBio: "Phân tích nghiệp vụ chi tiết.",
    skills: ["User Stories", "BPMN"],
  },
  {
    id: "fe-01",
    fullName: "Lê Hoàng Phúc",
    role: "FE",
    roleTitle: "Frontend Engineer",
    avatarUrl: "https://example.com/fe.jpg",
    shortBio: "Xây dựng giao diện responsive.",
    skills: ["Next.js", "TypeScript"],
  },
  {
    id: "be-01",
    fullName: "Phạm Đăng Khoa",
    role: "BE",
    roleTitle: "Backend Engineer",
    avatarUrl: "https://example.com/be.jpg",
    shortBio: "Thiết kế kiến trúc API chuẩn RESTful.",
    skills: ["Node.js", "Express"],
  },
];

describe("TeamDirectory (US-03)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows loading skeletons while fetching GET /api/members, then renders 4 member cards", async () => {
    let resolveFetch: ((value: Response) => void) | undefined;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    render(<TeamDirectory />);

    expect(screen.getAllByTestId("member-skeleton")).toHaveLength(4);
    expect(fetchSpy).toHaveBeenCalledWith("/api/members", expect.anything());

    resolveFetch?.(
      new Response(JSON.stringify({ data: MOCK_MEMBERS }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    await waitFor(() => {
      expect(screen.queryByTestId("member-skeleton")).not.toBeInTheDocument();
    });

    expect(screen.getByText("Nguyễn Phạm Xuân Nhi")).toBeInTheDocument();
    expect(screen.getByText("Trần Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Lê Hoàng Phúc")).toBeInTheDocument();
    expect(screen.getByText("Phạm Đăng Khoa")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Xem chi tiết/i })).toHaveLength(4);
  });

  it("renders friendly error banner and retries successfully on click", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ error: { code: "INTERNAL_ERROR", message: "Server failed" } }),
          { status: 500, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: MOCK_MEMBERS }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    render(<TeamDirectory />);

    const retryButton = await screen.findByRole("button", { name: /Thử lại/i });
    expect(screen.getByText(/Không thể tải danh sách thành viên/i)).toBeInTheDocument();

    await user.click(retryButton);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Phạm Xuân Nhi")).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it("shows fallback initials avatar when member image fails to load", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ data: [MOCK_MEMBERS[0]] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(<TeamDirectory />);

    const img = await screen.findByRole("img", { name: /Nguyễn Phạm Xuân Nhi/i });
    fireEvent.error(img);

    expect(screen.getByText("NN")).toBeInTheDocument();
  });

  it("filters members by role via GET /api/members?role=... and restores all on All", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: MOCK_MEMBERS }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: [MOCK_MEMBERS[2]] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: MOCK_MEMBERS }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );

    render(<TeamDirectory />);

    expect(await screen.findByText("Nguyễn Phạm Xuân Nhi")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "FE" }));

    await waitFor(() => {
      expect(screen.getByText("Lê Hoàng Phúc")).toBeInTheDocument();
      expect(screen.queryByText("Nguyễn Phạm Xuân Nhi")).not.toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenNthCalledWith(2, "/api/members?role=FE", expect.anything());

    await user.click(screen.getByRole("button", { name: "All" }));

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Phạm Xuân Nhi")).toBeInTheDocument();
      expect(screen.getByText("Phạm Đăng Khoa")).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenNthCalledWith(3, "/api/members", expect.anything());
  });

  it("opens MemberDetailModal when clicking Xem chi tiết on a card", async () => {
    const user = userEvent.setup();
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: MOCK_MEMBERS }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            data: {
              ...MOCK_MEMBERS[0],
              experience: "Kinh nghiệm quản trị dự án thực chiến.",
              featuredProjects: [
                { name: "Study Quiz Hub", role: "PM", description: "Ứng dụng học tập." },
              ],
              contactLinks: { email: "xuannhi.nguyenpham@gmail.com" },
            },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );

    render(<TeamDirectory />);

    const detailButtons = await screen.findAllByRole("button", { name: /Xem chi tiết/i });
    await user.click(detailButtons[0]!);

    expect(await screen.findByText("Kinh nghiệm quản trị dự án thực chiến.")).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenLastCalledWith("/api/members/pm-01", expect.anything());
  });
});
