import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("Frontend HomePage baseline", () => {
  it("renders team heading", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { name: /Nexus Agile Pod/i })).toBeInTheDocument();
  });
});
