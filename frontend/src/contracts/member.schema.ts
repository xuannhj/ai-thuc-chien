import { z } from "zod";

export const MEMBER_ROLES = ["PM", "BA", "FE", "BE"] as const;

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

export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
    details: z.unknown().optional(),
  }),
});

export const MembersListResponseSchema = z.object({
  data: z.array(MemberSummarySchema),
});

export const MemberDetailResponseSchema = z.object({
  data: MemberDetailSchema,
});

