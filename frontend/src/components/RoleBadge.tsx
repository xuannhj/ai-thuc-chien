import type { MemberRole } from "@/contracts/member.schema";

const ROLE_STYLES: Record<MemberRole, string> = {
  PM: "bg-indigo-50 text-indigo-700 border-indigo-200",
  BA: "bg-amber-50 text-amber-800 border-amber-200",
  FE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  BE: "bg-sky-50 text-sky-700 border-sky-200",
};

/**
 * Visual role badge for PM, BA, FE, and BE.
 */
export function RoleBadge({ role }: { role: MemberRole }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold tracking-wide ${ROLE_STYLES[role]}`}
    >
      {role}
    </span>
  );
}

