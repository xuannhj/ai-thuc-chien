"use client";

import { useState } from "react";
import type { MemberRole } from "@/contracts/member.schema";

const AVATAR_BG: Record<MemberRole, string> = {
  PM: "bg-indigo-600",
  BA: "bg-amber-600",
  FE: "bg-emerald-600",
  BE: "bg-sky-600",
};

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase() || "TM";
}

interface MemberAvatarProps {
  fullName: string;
  role: MemberRole;
  avatarUrl: string;
  sizeClassName?: string;
}

/**
 * Renders member portrait with automatic initials fallback if the image URL fails to load.
 */
export function MemberAvatar({
  fullName,
  role,
  avatarUrl,
  sizeClassName = "h-16 w-16",
}: MemberAvatarProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !avatarUrl) {
    return (
      <div
        role="img"
        aria-label={fullName}
        className={`flex shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-xs ${AVATAR_BG[role]} ${sizeClassName}`}
      >
        {getInitials(fullName)}
      </div>
    );
  }

  return (
    <img
      src={avatarUrl}
      alt={`Ảnh đại diện của ${fullName}`}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`shrink-0 rounded-2xl border border-slate-200 object-cover shadow-xs ${sizeClassName}`}
    />
  );
}

