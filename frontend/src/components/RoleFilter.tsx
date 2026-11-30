import { MEMBER_ROLES, type MemberRole } from "@/contracts/member.schema";

export type RoleFilterValue = "ALL" | MemberRole;

const FILTER_OPTIONS: ReadonlyArray<{ value: RoleFilterValue; label: string }> = [
  { value: "ALL", label: "All" },
  ...MEMBER_ROLES.map((role) => ({ value: role, label: role })),
];

interface RoleFilterProps {
  selectedRole: RoleFilterValue;
  onChange: (role: RoleFilterValue) => void;
}

/**
 * Responsive role filter bar with All, PM, BA, FE, and BE options.
 */
export function RoleFilter({ selectedRole, onChange }: RoleFilterProps) {
  return (
    <div
      role="group"
      aria-label="Lọc thành viên theo vai trò"
      className="flex flex-wrap items-center gap-2"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = selectedRole === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              isActive
                ? "bg-indigo-600 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
