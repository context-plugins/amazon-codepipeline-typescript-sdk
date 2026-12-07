import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetJobDetails = {
  CodePipeline20150709GetJobDetails: "CodePipeline_20150709.GetJobDetails",
} as const;
export type XAmzTargetGetJobDetails =
  | (typeof XAmzTargetGetJobDetails)[keyof typeof XAmzTargetGetJobDetails]
  | (string & {});

export const xAmzTargetGetJobDetailsSchema: EnumSchema<XAmzTargetGetJobDetails> =
  s.enumOf<XAmzTargetGetJobDetails>(XAmzTargetGetJobDetails);
