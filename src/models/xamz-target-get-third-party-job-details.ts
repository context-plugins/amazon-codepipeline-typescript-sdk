import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetThirdPartyJobDetails = {
  CodePipeline20150709GetThirdPartyJobDetails: "CodePipeline_20150709.GetThirdPartyJobDetails",
} as const;
export type XAmzTargetGetThirdPartyJobDetails =
  | (typeof XAmzTargetGetThirdPartyJobDetails)[keyof typeof XAmzTargetGetThirdPartyJobDetails]
  | (string & {});

export const xAmzTargetGetThirdPartyJobDetailsSchema: EnumSchema<XAmzTargetGetThirdPartyJobDetails> =
  s.enumOf<XAmzTargetGetThirdPartyJobDetails>(XAmzTargetGetThirdPartyJobDetails);
