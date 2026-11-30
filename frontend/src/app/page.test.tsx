import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";

describe("Frontend HomePage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders hero heading, team-members target section, and member cards from API", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          data: [
            {
              id: "pm-01",
              fullName: "Nguyễn Phạm Xuân Nhi",
              role: "PM",
              roleTitle: "Product / Project Manager",
              avatarUrl: "https://example.com/pm.jpg",
              shortBio: "Quản trị sản phẩm.",
              skills: ["Agile"],
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1, name: /Nexus Agile Pod/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Thành viên nòng cốt/i })).toBeInTheDocument();
    expect(await screen.findByText("Nguyễn Phạm Xuân Nhi")).toBeInTheDocument();
  });
});
