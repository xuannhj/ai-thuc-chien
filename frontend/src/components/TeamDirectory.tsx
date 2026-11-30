"use client";

import { useCallback, useEffect, useState } from "react";
import type { MemberSummary } from "@/contracts/member.schema";
import { fetchMembers } from "@/lib/api-client";
import { ErrorBanner } from "@/components/ErrorBanner";
import { MemberCard } from "@/components/MemberCard";
import { MemberDetailModal } from "@/components/MemberDetailModal";
import { MemberSkeletonGrid } from "@/components/MemberSkeleton";
import { RoleFilter, type RoleFilterValue } from "@/components/RoleFilter";

/**
 * Fetches team members from Backend API and handles role filtering, loading, error/retry, and detail modal states.
 */
export function TeamDirectory() {
  const [selectedRole, setSelectedRole] = useState<RoleFilterValue>("ALL");
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadMembers = useCallback(
    async (roleFilter: RoleFilterValue, signal?: AbortSignal) => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const queryRole = roleFilter === "ALL" ? undefined : roleFilter;
        const data = await fetchMembers(queryRole, signal);
        setMembers(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Không thể kết nối tới Backend API. Vui lòng thử lại sau.",
        );
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadMembers(selectedRole, controller.signal);
    return () => controller.abort();
  }, [loadMembers, selectedRole]);

  return (
    <div className="mt-8 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <RoleFilter selectedRole={selectedRole} onChange={setSelectedRole} />
        {!isLoading && !errorMessage && (
          <p className="text-sm text-slate-500">
            Hiển thị <span className="font-semibold text-slate-800">{members.length}</span> thành viên
          </p>
        )}
      </div>

      {isLoading ? (
        <MemberSkeletonGrid />
      ) : errorMessage ? (
        <ErrorBanner
          message={errorMessage}
          onRetry={() => {
            void loadMembers(selectedRole);
          }}
        />
      ) : members.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Hiện chưa có thành viên nào phù hợp.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {members.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onSelectMember={setSelectedMemberId}
            />
          ))}
        </div>
      )}

      {selectedMemberId ? (
        <MemberDetailModal
          memberId={selectedMemberId}
          onClose={() => setSelectedMemberId(null)}
        />
      ) : null}
    </div>
  );
}
