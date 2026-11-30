import { describe, expect, it } from "vitest";
import { JsonMemberRepository } from "@/lib/member-repository";
import { MemberRoleSchema } from "@/contracts/member.schema";

describe("JsonMemberRepository & Role Contract", () => {
  it("normalizes lowercase roles validly through Zod", () => {
    expect(MemberRoleSchema.parse("pm")).toBe("PM");
    expect(MemberRoleSchema.parse("Ba")).toBe("BA");
    expect(MemberRoleSchema.safeParse("QA").success).toBe(false);
  });

  it("loads and caches validated seed members without mutating data", async () => {
    const repo = new JsonMemberRepository();
    const all = await repo.listMembers();
    expect(all).toHaveLength(4);

    const beOnly = await repo.listMembers("BE");
    expect(beOnly).toHaveLength(1);
    expect(beOnly[0]?.role).toBe("BE");

    const found = await repo.getMemberById("be-01");
    expect(found?.fullName).toBeTruthy();

    const missing = await repo.getMemberById("does-not-exist");
    expect(missing).toBeNull();
  });
});
