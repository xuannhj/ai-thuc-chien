import { NextRequest, NextResponse } from "next/server";
import { defaultMemberRepository } from "@/lib/member-repository";
import { jsonError } from "@/lib/api-response";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/members/:id
 * Returns full profile details for a single team member, or 404 when not found.
 */
export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const member = await defaultMemberRepository.getMemberById(id);

    if (!member) {
      return jsonError(404, "MEMBER_NOT_FOUND", `Không tìm thấy thành viên với id '${id}'.`);
    }

    return NextResponse.json({ data: member }, { status: 200 });
  } catch (err) {
    console.error("GET /api/members/[id] error:", err);
    return jsonError(500, "INTERNAL_ERROR", "Không thể tải hồ sơ chi tiết thành viên.");
  }
}
