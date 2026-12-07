import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutThirdPartyJobFailureResult = {
  CodePipeline20150709PutThirdPartyJobFailureResult: "CodePipeline_20150709.PutThirdPartyJobFailureResult",
} as const;
export type XAmzTargetPutThirdPartyJobFailureResult =
  | (typeof XAmzTargetPutThirdPartyJobFailureResult)[keyof typeof XAmzTargetPutThirdPartyJobFailureResult]
  | (string & {});

export const xAmzTargetPutThirdPartyJobFailureResultSchema: EnumSchema<XAmzTargetPutThirdPartyJobFailureResult> =
  s.enumOf<XAmzTargetPutThirdPartyJobFailureResult>(XAmzTargetPutThirdPartyJobFailureResult);
