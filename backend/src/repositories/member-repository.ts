import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  type MemberDetail,
  type MemberRole,
  type MemberSummary,
  SeedDatasetSchema,
  type TeamInfo,
} from "../contracts/member.schema.js";

export interface MemberRepository {
  getTeamInfo(): Promise<TeamInfo>;
  listMembers(role?: MemberRole): Promise<MemberSummary[]>;
  getMemberById(id: string): Promise<MemberDetail | null>;
}

/**
 * Strips detail-only fields so list endpoints return a concise summary contract.
 */
function toMemberSummary(member: MemberDetail): MemberSummary {
  return {
    id: member.id,
    fullName: member.fullName,
    role: member.role,
    roleTitle: member.roleTitle,
    avatarUrl: member.avatarUrl,
    shortBio: member.shortBio,
    skills: [...member.skills],
  };
}

/**
 * File-backed repository loading structured team and member records from backend/data/members.json.
 */
export class JsonMemberRepository implements MemberRepository {
  private readonly filePath: string;
  private cachedPromise: Promise<ReturnType<typeof SeedDatasetSchema.parse>> | null = null;

  constructor(filePath = path.join(process.cwd(), "data", "members.json")) {
    this.filePath = filePath;
  }

  private loadDataset() {
    if (!this.cachedPromise) {
      this.cachedPromise = readFile(this.filePath, "utf-8").then((raw) => {
        const sanitized = raw.replace(/^\uFEFF/, "");
        const parsedJson: unknown = JSON.parse(sanitized);
        return SeedDatasetSchema.parse(parsedJson);
      });
    }
    return this.cachedPromise;
  }

  async getTeamInfo(): Promise<TeamInfo> {
    const dataset = await this.loadDataset();
    return dataset.team;
  }

  async listMembers(role?: MemberRole): Promise<MemberSummary[]> {
    const dataset = await this.loadDataset();
    const filtered = role
      ? dataset.members.filter((member) => member.role === role)
      : dataset.members;
    return filtered.map(toMemberSummary);
  }

  async getMemberById(id: string): Promise<MemberDetail | null> {
    const dataset = await this.loadDataset();
    const member = dataset.members.find((item) => item.id === id);
    return member ?? null;
  }
}

export const defaultMemberRepository: MemberRepository = new JsonMemberRepository();
