import { z } from "zod";
import {
  ApiErrorSchema,
  type MemberDetail,
  MemberDetailResponseSchema,
  type MemberRole,
  type MemberSummary,
  MembersListResponseSchema,
} from "@/contracts/member.schema";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

async function fetchJsonWithSchema<T>(
  path: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const parsedError = ApiErrorSchema.safeParse(payload);
    if (parsedError.success) {
      throw new ApiClientError(
        response.status,
        parsedError.data.error.code,
        parsedError.data.error.message,
      );
    }
    throw new ApiClientError(
      response.status,
      "HTTP_ERROR",
      "Đã xảy ra lỗi khi kết nối tới máy chủ.",
    );
  }

  return schema.parse(payload);
}

/**
 * Fetches team members from Backend API, optionally filtered by role.
 */
export async function fetchMembers(
  role?: MemberRole,
  signal?: AbortSignal,
): Promise<MemberSummary[]> {
  const query = role ? `?role=${encodeURIComponent(role)}` : "";
  const parsed = await fetchJsonWithSchema(
    `/api/members${query}`,
    MembersListResponseSchema,
    signal,
  );
  return parsed.data;
}

/**
 * Fetches full member detail from Backend API by member id.
 */
export async function fetchMemberById(
  id: string,
  signal?: AbortSignal,
): Promise<MemberDetail> {
  const parsed = await fetchJsonWithSchema(
    `/api/members/${encodeURIComponent(id)}`,
    MemberDetailResponseSchema,
    signal,
  );
  return parsed.data;
}
