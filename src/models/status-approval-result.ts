import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The response submitted by a reviewer assigned to an approval action request. */
export const StatusApprovalResult = {
  Approved: "Approved",
  Rejected: "Rejected",
} as const;
export type StatusApprovalResult =
  | (typeof StatusApprovalResult)[keyof typeof StatusApprovalResult]
  | (string & {});

export const statusApprovalResultSchema: EnumSchema<StatusApprovalResult> =
  s.enumOf<StatusApprovalResult>(StatusApprovalResult);
