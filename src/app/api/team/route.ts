import { NextResponse } from "next/server";
import { defaultMemberRepository } from "@/lib/member-repository";
import { jsonError } from "@/lib/api-response";

/**
 * GET /api/team
 * Returns team overview metadata for Hero / About rendering.
 */
export async function GET() {
  try {
    const team = await defaultMemberRepository.getTeamInfo();
    return NextResponse.json({ data: team }, { status: 200 });
  } catch (err) {
    console.error("GET /api/team error:", err);
    return jsonError(500, "INTERNAL_ERROR", "Không thể tải thông tin tổng quan đội ngũ.");
  }
}
