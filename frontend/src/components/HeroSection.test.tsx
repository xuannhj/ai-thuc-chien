import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "@/components/HeroSection";

describe("HeroSection (US-02)", () => {
  it("renders team name, slogan, work philosophy description, and CTAs targeting #team-members and #contact", () => {
    render(<HeroSection />);

    expect(screen.getByRole("heading", { name: /Nexus Agile Pod/i })).toBeInTheDocument();
    expect(
      screen.getByText(/Đội ngũ kỹ thuật tinh gọn, chuyển giao sản phẩm số tốc độ và chuẩn mực/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/4 chuyên môn hạt nhân \(PM, BA, FE, BE\)/i),
    ).toBeInTheDocument();

    const exploreCta = screen.getByRole("link", { name: /Khám phá đội ngũ/i });
    expect(exploreCta).toHaveAttribute("href", "#team-members");

    const contactCta = screen.getByRole("link", { name: /Liên hệ hợp tác/i });
    expect(contactCta).toHaveAttribute("href", "#contact");
  });
});
