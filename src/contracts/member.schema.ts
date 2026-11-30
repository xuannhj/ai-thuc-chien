import { z } from "zod";

export const MEMBER_ROLES = ["PM", "BA", "FE", "BE"] as const;

/**
 * Normalizes incoming role string (case-insensitive) to one of PM | BA | FE | BE.
 */
export const MemberRoleSchema = z.preprocess(
  (value) => (typeof value === "string" ? value.trim().toUpperCase() : value),
  z.enum(MEMBER_ROLES),
);

export type MemberRole = z.infer<typeof MemberRoleSchema>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
});

export type FeaturedProject = z.infer<typeof FeaturedProjectSchema>;

export const ContactLinksSchema = z.object({
  email: z.string().email().optional().or(z.literal("")),
  linkedin: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
});

export type ContactLinks = z.infer<typeof ContactLinksSchema>;

export const MemberSummarySchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  role: MemberRoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().url(),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
});

export type MemberSummary = z.infer<typeof MemberSummarySchema>;

export const MemberDetailSchema = MemberSummarySchema.extend({
  experience: z.string().min(1),
  featuredProjects: z.array(FeaturedProjectSchema),
  contactLinks: ContactLinksSchema,
});

export type MemberDetail = z.infer<typeof MemberDetailSchema>;

export const TeamInfoSchema = z.object({
  teamName: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  contactEmail: z.string().email(),
  cta: z.object({
    primaryText: z.string().min(1),
    primaryTarget: z.string().min(1),
    secondaryText: z.string().min(1),
    secondaryTarget: z.string().min(1),
  }),
});

export type TeamInfo = z.infer<typeof TeamInfoSchema>;

export const SeedDatasetSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberDetailSchema).min(1),
});

export type SeedDataset = z.infer<typeof SeedDatasetSchema>;

export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
    details: z.unknown().optional(),
  }),
});

export type ApiError = z.infer<typeof ApiErrorSchema>;

export const MembersListResponseSchema = z.object({
  data: z.array(MemberSummarySchema),
});

export const MemberDetailResponseSchema = z.object({
  data: MemberDetailSchema,
});

export const TeamResponseSchema = z.object({
  data: TeamInfoSchema,
});
