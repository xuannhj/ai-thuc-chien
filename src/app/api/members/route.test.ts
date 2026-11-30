import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET as getMembers } from "@/app/api/members/route";
import { GET as getMemberById } from "@/app/api/members/[id]/route";
import { GET as getTeam } from "@/app/api/team/route";
import {
  ApiErrorSchema,
  MemberDetailResponseSchema,
  MembersListResponseSchema,
  TeamResponseSchema,
} from "@/contracts/member.schema";

describe("Backend API /api/members & /api/team (US-01)", () => {
  it("GET /api/members returns 200 with all 4 members (PM, BA, FE, BE)", async () => {
    const req = new NextRequest("http://localhost:3000/api/members");
    const res = await getMembers(req);

    expect(res.status).toBe(200);
    const json: unknown = await res.json();
    const parsed = MembersListResponseSchema.safeParse(json);
    expect(parsed.success).toBe(true);

    if (parsed.success) {
      expect(parsed.data.data).toHaveLength(4);
      const roles = parsed.data.data.map((m) => m.role);
      expect(roles).toEqual(expect.arrayContaining(["PM", "BA", "FE", "BE"]));
    }
  });

  it("GET /api/members?role=fe filters case-insensitively and returns only FE member", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=fe");
    const res = await getMembers(req);

    expect(res.status).toBe(200);
    const json: unknown = await res.json();
    const parsed = MembersListResponseSchema.parse(json);
    expect(parsed.data).toHaveLength(1);
    expect(parsed.data[0]?.role).toBe("FE");
  });

  it("GET /api/members?role=INVALID returns 400 with consistent error JSON", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=INVALID");
    const res = await getMembers(req);

    expect(res.status).toBe(400);
    const json: unknown = await res.json();
    const parsed = ApiErrorSchema.safeParse(json);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.error.code).toBe("INVALID_ROLE");
    }
  });

  it("GET /api/members/:id returns 200 with full detail fields", async () => {
    const req = new NextRequest("http://localhost:3000/api/members/pm-01");
    const res = await getMemberById(req, { params: Promise.resolve({ id: "pm-01" }) });

    expect(res.status).toBe(200);
    const json: unknown = await res.json();
    const parsed = MemberDetailResponseSchema.safeParse(json);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.data.id).toBe("pm-01");
      expect(parsed.data.data.experience.length).toBeGreaterThan(0);
      expect(parsed.data.data.featuredProjects.length).toBeGreaterThan(0);
      expect(parsed.data.data.contactLinks.email).toBeTruthy();
    }
  });

  it("GET /api/members/:id returns 404 for unknown id", async () => {
    const req = new NextRequest("http://localhost:3000/api/members/unknown-99");
    const res = await getMemberById(req, { params: Promise.resolve({ id: "unknown-99" }) });

    expect(res.status).toBe(404);
    const json: unknown = await res.json();
    const parsed = ApiErrorSchema.safeParse(json);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.error.code).toBe("MEMBER_NOT_FOUND");
    }
  });

  it("GET /api/team returns 200 with team metadata", async () => {
    const res = await getTeam();
    expect(res.status).toBe(200);
    const json: unknown = await res.json();
    const parsed = TeamResponseSchema.safeParse(json);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.data.teamName).toBe("Nexus Agile Pod");
    }
  });
});
