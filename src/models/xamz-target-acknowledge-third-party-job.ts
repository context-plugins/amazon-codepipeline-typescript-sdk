import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAcknowledgeThirdPartyJob = {
  CodePipeline20150709AcknowledgeThirdPartyJob: "CodePipeline_20150709.AcknowledgeThirdPartyJob",
} as const;
export type XAmzTargetAcknowledgeThirdPartyJob =
  | (typeof XAmzTargetAcknowledgeThirdPartyJob)[keyof typeof XAmzTargetAcknowledgeThirdPartyJob]
  | (string & {});

export const xAmzTargetAcknowledgeThirdPartyJobSchema: EnumSchema<XAmzTargetAcknowledgeThirdPartyJob> =
  s.enumOf<XAmzTargetAcknowledgeThirdPartyJob>(XAmzTargetAcknowledgeThirdPartyJob);
