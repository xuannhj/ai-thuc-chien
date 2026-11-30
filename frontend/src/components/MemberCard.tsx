import { ArrowRight } from "lucide-react";
import type { MemberSummary } from "@/contracts/member.schema";
import { MemberAvatar } from "@/components/MemberAvatar";
import { RoleBadge } from "@/components/RoleBadge";

interface MemberCardProps {
  member: MemberSummary;
  onSelectMember?: (memberId: string) => void;
}

/**
 * Displays concise member profile summary and triggers detail view.
 */
export function MemberCard({ member, onSelectMember }: MemberCardProps) {
  return (
    <article
      onClick={() => onSelectMember?.(member.id)}
      className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
    >
      <div>
        <div className="flex items-start gap-4">
          <MemberAvatar
            fullName={member.fullName}
            role={member.role}
            avatarUrl={member.avatarUrl}
          />
          <div className="min-w-0 flex-1">
            <RoleBadge role={member.role} />
            <h3 className="mt-2 text-base font-bold leading-snug text-slate-900">
              {member.fullName}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-500">{member.roleTitle}</p>
          </div>
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {member.shortBio}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Kỹ năng nổi bật">
          {member.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onSelectMember?.(member.id);
        }}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <span>Xem chi tiết</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </article>
  );
}

