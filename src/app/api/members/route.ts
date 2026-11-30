import { NextRequest, NextResponse } from "next/server";
import { MEMBER_ROLES, MemberRoleSchema } from "@/contracts/member.schema";
import { defaultMemberRepository } from "@/lib/member-repository";
import { jsonError } from "@/lib/api-response";

/**
 * GET /api/members
 * Optional query: ?role=PM|BA|FE|BE (case-insensitive).
 */
export async function GET(request: NextRequest) {
  try {
    const rawRole = request.nextUrl.searchParams.get("role");

    let normalizedRole: ReturnType<typeof MemberRoleSchema.parse> | undefined;
    if (rawRole !== null && rawRole.trim() !== "") {
      const parsedRole = MemberRoleSchema.safeParse(rawRole);
      if (!parsedRole.success) {
        return jsonError(
          400,
          "INVALID_ROLE",
          `Vai trò '${rawRole}' không hợp lệ. Các giá trị hợp lệ: ${MEMBER_ROLES.join(", ")}.`,
        );
      }
      normalizedRole = parsedRole.data;
    }

    const members = await defaultMemberRepository.listMembers(normalizedRole);
    return NextResponse.json({ data: members }, { status: 200 });
  } catch (err) {
    console.error("GET /api/members error:", err);
    return jsonError(500, "INTERNAL_ERROR", "Không thể tải danh sách thành viên.");
  }
}
