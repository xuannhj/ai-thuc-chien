import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("Frontend HomePage", () => {
  it("renders hero heading and team-members target section", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1, name: /Nexus Agile Pod/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Thành viên nòng cốt/i })).toBeInTheDocument();
  });
});
