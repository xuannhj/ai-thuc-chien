import { NextResponse } from "next/server";
import type { ApiError } from "@/contracts/member.schema";

/**
 * Produces a consistent typed JSON error response across all API endpoints.
 */
export function jsonError(
  status: number,
  code: string,
  message: string,
  details?: unknown,
): NextResponse<ApiError> {
  return NextResponse.json(
    {
      error: {
        code,
        message,
        ...(details !== undefined ? { details } : {}),
      },
    },
    { status },
  );
}
