import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutApprovalResult = {
  CodePipeline20150709PutApprovalResult: "CodePipeline_20150709.PutApprovalResult",
} as const;
export type XAmzTargetPutApprovalResult =
  | (typeof XAmzTargetPutApprovalResult)[keyof typeof XAmzTargetPutApprovalResult]
  | (string & {});

export const xAmzTargetPutApprovalResultSchema: EnumSchema<XAmzTargetPutApprovalResult> =
  s.enumOf<XAmzTargetPutApprovalResult>(XAmzTargetPutApprovalResult);
