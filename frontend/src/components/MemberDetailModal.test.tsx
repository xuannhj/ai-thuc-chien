import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemberDetailModal } from "@/components/MemberDetailModal";

const MOCK_DETAIL = {
  id: "pm-01",
  fullName: "Nguyễn Phạm Xuân Nhi",
  role: "PM",
  roleTitle: "Product / Project Manager",
  avatarUrl: "https://example.com/pm.jpg",
  shortBio: "Định hướng tầm nhìn sản phẩm.",
  skills: ["Product Strategy", "Agile / Scrum"],
  experience: "Hơn 3 năm kinh nghiệm điều phối dự án phần mềm.",
  featuredProjects: [
    {
      name: "Team Profile Showcase",
      role: "Product Lead",
      description: "Lập kế hoạch MVP theo chuẩn open-sdlc-skills.",
    },
  ],
  contactLinks: {
    email: "xuannhi.nguyenpham@gmail.com",
    linkedin: "https://linkedin.com/in/xuannhj",
    github: "https://github.com/xuannhj",
  },
};

describe("MemberDetailModal (US-05)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("loads GET /api/members/:id, displays loading, then renders full profile and contact links", async () => {
    let resolveFetch: ((value: Response) => void) | undefined;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    render(<MemberDetailModal memberId="pm-01" onClose={() => {}} />);

    expect(screen.getByTestId("modal-loading")).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith("/api/members/pm-01", expect.anything());

    resolveFetch?.(
      new Response(JSON.stringify({ data: MOCK_DETAIL }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    expect(await screen.findByText(/Hơn 3 năm kinh nghiệm điều phối/i)).toBeInTheDocument();
    expect(screen.getByText("Team Profile Showcase")).toBeInTheDocument();

    const emailLink = screen.getByRole("link", { name: /Email/i });
    expect(emailLink).toHaveAttribute("href", "mailto:xuannhi.nguyenpham@gmail.com");

    const linkedinLink = screen.getByRole("link", { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute("href", "https://linkedin.com/in/xuannhj");
    expect(linkedinLink).toHaveAttribute("target", "_blank");
    expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");

    const githubLink = screen.getByRole("link", { name: /GitHub/i });
    expect(githubLink).toHaveAttribute("href", "https://github.com/xuannhj");
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("hides empty optional contact links cleanly", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          data: {
            ...MOCK_DETAIL,
            contactLinks: {
              email: "xuannhi.nguyenpham@gmail.com",
              linkedin: "",
            },
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    render(<MemberDetailModal memberId="pm-01" onClose={() => {}} />);

    expect(await screen.findByRole("link", { name: /Email/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /LinkedIn/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /GitHub/i })).not.toBeInTheDocument();
  });

  it("renders friendly error inside modal when API fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({ error: { code: "MEMBER_NOT_FOUND", message: "Không tìm thấy thành viên." } }),
        { status: 404, headers: { "Content-Type": "application/json" } },
      ),
    );

    render(<MemberDetailModal memberId="missing-01" onClose={() => {}} />);

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(screen.getByText(/Không tìm thấy thành viên/i)).toBeInTheDocument();
  });

  it("closes on close button click, backdrop click, and Escape key", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ data: MOCK_DETAIL }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(<MemberDetailModal memberId="pm-01" onClose={onClose} />);
    await screen.findByText(/Hơn 3 năm kinh nghiệm/i);

    await user.click(screen.getByRole("button", { name: /Đóng/i }));
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(2);

    await user.click(screen.getByTestId("modal-backdrop"));
    expect(onClose).toHaveBeenCalledTimes(3);

    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(3));
  });
});
