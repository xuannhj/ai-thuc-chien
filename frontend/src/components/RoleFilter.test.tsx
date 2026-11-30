import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RoleFilter } from "@/components/RoleFilter";

describe("RoleFilter (US-04)", () => {
  it("renders exactly 5 options (All, PM, BA, FE, BE) with All active by default", () => {
    render(<RoleFilter selectedRole="ALL" onChange={() => {}} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(5);

    const allButton = screen.getByRole("button", { name: "All" });
    expect(allButton).toHaveAttribute("aria-pressed", "true");

    for (const role of ["PM", "BA", "FE", "BE"]) {
      const btn = screen.getByRole("button", { name: role });
      expect(btn).toHaveAttribute("aria-pressed", "false");
    }
  });

  it("calls onChange when user selects a role", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(<RoleFilter selectedRole="PM" onChange={handleChange} />);

    expect(screen.getByRole("button", { name: "PM" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");

    await user.click(screen.getByRole("button", { name: "FE" }));
    expect(handleChange).toHaveBeenCalledWith("FE");

    await user.click(screen.getByRole("button", { name: "All" }));
    expect(handleChange).toHaveBeenCalledWith("ALL");
  });
});
