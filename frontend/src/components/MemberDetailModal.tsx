"use client";

import { useCallback, useEffect, useState } from "react";
import { Briefcase, FolderGit2, Github, Linkedin, Mail, X } from "lucide-react";
import type { MemberDetail } from "@/contracts/member.schema";
import { fetchMemberById } from "@/lib/api-client";
import { ErrorBanner } from "@/components/ErrorBanner";
import { MemberAvatar } from "@/components/MemberAvatar";
import { RoleBadge } from "@/components/RoleBadge";

interface MemberDetailModalProps {
  memberId: string;
  onClose: () => void;
}

/**
 * Accessible modal dialog displaying full member experience, featured projects, and contact channels.
 */
export function MemberDetailModal({ memberId, onClose }: MemberDetailModalProps) {
  const [member, setMember] = useState<MemberDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadMemberDetail = useCallback(
    async (id: string, signal?: AbortSignal) => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const detail = await fetchMemberById(id, signal);
        setMember(detail);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Không thể tải hồ sơ chi tiết thành viên. Vui lòng thử lại.",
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
    void loadMemberDetail(memberId, controller.signal);
    return () => controller.abort();
  }, [loadMemberDetail, memberId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      data-testid="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-detail-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hồ sơ chi tiết"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:top-6 sm:right-6"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {isLoading ? (
          <div data-testid="modal-loading" className="space-y-4 py-6">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 animate-pulse rounded-2xl bg-slate-200" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-14 animate-pulse rounded bg-slate-200" />
                <div className="h-6 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
            <div className="h-20 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-28 w-full animate-pulse rounded-xl bg-slate-100" />
          </div>
        ) : errorMessage ? (
          <div className="pt-6">
            <h2 id="member-detail-title" className="sr-only">
              Lỗi tải hồ sơ thành viên
            </h2>
            <ErrorBanner
              message={errorMessage}
              onRetry={() => {
                void loadMemberDetail(memberId);
              }}
            />
          </div>
        ) : member ? (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 pr-10 sm:flex-row sm:items-center">
              <MemberAvatar
                fullName={member.fullName}
                role={member.role}
                avatarUrl={member.avatarUrl}
                sizeClassName="h-20 w-20"
              />
              <div>
                <RoleBadge role={member.role} />
                <h2
                  id="member-detail-title"
                  className="mt-2 text-2xl font-bold text-slate-900"
                >
                  {member.fullName}
                </h2>
                <p className="text-sm font-medium text-slate-600">{member.roleTitle}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {member.shortBio}
            </p>

            <section aria-label="Kinh nghiệm làm việc" className="rounded-2xl bg-slate-50 p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-800">
                <Briefcase className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>Kinh nghiệm</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {member.experience}
              </p>
            </section>

            <section aria-label="Kỹ năng chuyên môn">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                Kỹ năng chuyên môn
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {member.featuredProjects.length > 0 && (
              <section aria-label="Dự án tiêu biểu">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-800">
                  <FolderGit2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  <span>Dự án tiêu biểu</span>
                </h3>
                <div className="mt-3 space-y-3">
                  {member.featuredProjects.map((project) => (
                    <div
                      key={project.name}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-semibold text-slate-900">{project.name}</h4>
                        <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                          {project.role}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(member.contactLinks.email ||
              member.contactLinks.linkedin ||
              member.contactLinks.github) && (
              <section aria-label="Kênh liên hệ" className="border-t border-slate-200 pt-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                  Kênh liên hệ
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {member.contactLinks.email ? (
                    <a
                      href={`mailto:${member.contactLinks.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  ) : null}

                  {member.contactLinks.linkedin ? (
                    <a
                      href={member.contactLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                    >
                      <Linkedin className="h-4 w-4 text-sky-700" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  ) : null}

                  {member.contactLinks.github ? (
                    <a
                      href={member.contactLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                    >
                      <Github className="h-4 w-4 text-slate-900" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>
              </section>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
