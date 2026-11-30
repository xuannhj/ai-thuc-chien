import { type Response, Router } from "express";
import { MEMBER_ROLES, MemberRoleSchema, type ApiError } from "../contracts/member.schema.js";
import { type MemberRepository, defaultMemberRepository } from "../repositories/member-repository.js";

function sendError(
  res: Response<ApiError>,
  status: number,
  code: string,
  message: string,
  details?: unknown,
) {
  return res.status(status).json({
    error: {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
    },
  });
}

/**
 * Creates Express router exposing /api/members, /api/members/:id, and /api/team.
 */
export function createMembersRouter(repository: MemberRepository = defaultMemberRepository) {
  const router = Router();

  router.get("/members", async (req, res) => {
    try {
      const rawRole = typeof req.query.role === "string" ? req.query.role : undefined;

      let normalizedRole: ReturnType<typeof MemberRoleSchema.parse> | undefined;
      if (rawRole !== undefined && rawRole.trim() !== "") {
        const parsedRole = MemberRoleSchema.safeParse(rawRole);
        if (!parsedRole.success) {
          return sendError(
            res,
            400,
            "INVALID_ROLE",
            `Vai trò '${rawRole}' không hợp lệ. Các giá trị hợp lệ: ${MEMBER_ROLES.join(", ")}.`,
          );
        }
        normalizedRole = parsedRole.data;
      }

      const members = await repository.listMembers(normalizedRole);
      return res.status(200).json({ data: members });
    } catch (err) {
      console.error("GET /api/members error:", err);
      return sendError(res, 500, "INTERNAL_ERROR", "Không thể tải danh sách thành viên.");
    }
  });

  router.get("/members/:id", async (req, res) => {
    try {
      const id = req.params.id ?? "";
      const member = await repository.getMemberById(id);

      if (!member) {
        return sendError(res, 404, "MEMBER_NOT_FOUND", `Không tìm thấy thành viên với id '${id}'.`);
      }

      return res.status(200).json({ data: member });
    } catch (err) {
      console.error("GET /api/members/:id error:", err);
      return sendError(res, 500, "INTERNAL_ERROR", "Không thể tải hồ sơ chi tiết thành viên.");
    }
  });

  router.get("/team", async (_req, res) => {
    try {
      const team = await repository.getTeamInfo();
      return res.status(200).json({ data: team });
    } catch (err) {
      console.error("GET /api/team error:", err);
      return sendError(res, 500, "INTERNAL_ERROR", "Không thể tải thông tin tổng quan đội ngũ.");
    }
  });

  return router;
}
