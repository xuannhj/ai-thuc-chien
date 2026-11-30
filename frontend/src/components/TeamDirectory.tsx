"use client";

import { useCallback, useEffect, useState } from "react";
import type { MemberSummary } from "@/contracts/member.schema";
import { fetchMembers } from "@/lib/api-client";
import { ErrorBanner } from "@/components/ErrorBanner";
import { MemberCard } from "@/components/MemberCard";
import { MemberSkeletonGrid } from "@/components/MemberSkeleton";

/**
 * Fetches team members from Backend API and handles loading, error/retry, and responsive grid states.
 */
export function TeamDirectory() {
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadMembers = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await fetchMembers(undefined, signal);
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
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadMembers(controller.signal);
    return () => controller.abort();
  }, [loadMembers]);

  return (
    <div className="mt-8">
      {isLoading ? (
        <MemberSkeletonGrid />
      ) : errorMessage ? (
        <ErrorBanner
          message={errorMessage}
          onRetry={() => {
            void loadMembers();
          }}
        />
      ) : members.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          Hiện chưa có thành viên nào phù hợp.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  );
}
