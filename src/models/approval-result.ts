import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusApprovalResultSchema, type StatusApprovalResult } from "./status-approval-result.js";

export type ApprovalResult = {
  /** The summary of the current status of the approval request. */
  summary: string;
  /** The response submitted by a reviewer assigned to an approval action request. */
  status: StatusApprovalResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalResultSchema: Schema<ApprovalResult> = s.object<ApprovalResult>(
  {
    summary: s.string(),
    status: statusApprovalResultSchema,
  },
  { additionalProperties: s.json() },
);
