import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import {
  ApiErrorSchema,
  MemberDetailResponseSchema,
  MembersListResponseSchema,
  TeamResponseSchema,
} from "../contracts/member.schema.js";

describe("Express Backend API /api/members & /api/team (US-01)", () => {
  const app = createApp();

  it("GET /api/members returns 200 with all 4 members (PM, BA, FE, BE)", async () => {
    const res = await request(app).get("/api/members");
    expect(res.status).toBe(200);

    const parsed = MembersListResponseSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.data).toHaveLength(4);
      const roles = parsed.data.data.map((member) => member.role);
      expect(roles).toEqual(expect.arrayContaining(["PM", "BA", "FE", "BE"]));
    }
  });

  it("GET /api/members?role=fe filters case-insensitively", async () => {
    const res = await request(app).get("/api/members?role=fe");
    expect(res.status).toBe(200);

    const parsed = MembersListResponseSchema.parse(res.body);
    expect(parsed.data).toHaveLength(1);
    expect(parsed.data[0]?.role).toBe("FE");
  });

  it("GET /api/members?role=INVALID returns 400 with consistent JSON error", async () => {
    const res = await request(app).get("/api/members?role=INVALID");
    expect(res.status).toBe(400);

    const parsed = ApiErrorSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.error.code).toBe("INVALID_ROLE");
    }
  });

  it("GET /api/members/:id returns 200 with full detail fields", async () => {
    const res = await request(app).get("/api/members/pm-01");
    expect(res.status).toBe(200);

    const parsed = MemberDetailResponseSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.data.id).toBe("pm-01");
      expect(parsed.data.data.experience.length).toBeGreaterThan(0);
      expect(parsed.data.data.featuredProjects.length).toBeGreaterThan(0);
      expect(parsed.data.data.contactLinks.email).toBeTruthy();
    }
  });

  it("GET /api/members/:id returns 404 for unknown id", async () => {
    const res = await request(app).get("/api/members/unknown-99");
    expect(res.status).toBe(404);

    const parsed = ApiErrorSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.error.code).toBe("MEMBER_NOT_FOUND");
    }
  });

  it("GET /api/team returns 200 with team overview metadata", async () => {
    const res = await request(app).get("/api/team");
    expect(res.status).toBe(200);

    const parsed = TeamResponseSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.data.teamName).toBe("Nexus Agile Pod");
    }
  });
});
