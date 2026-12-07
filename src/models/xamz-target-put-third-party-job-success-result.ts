import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutThirdPartyJobSuccessResult = {
  CodePipeline20150709PutThirdPartyJobSuccessResult: "CodePipeline_20150709.PutThirdPartyJobSuccessResult",
} as const;
export type XAmzTargetPutThirdPartyJobSuccessResult =
  | (typeof XAmzTargetPutThirdPartyJobSuccessResult)[keyof typeof XAmzTargetPutThirdPartyJobSuccessResult]
  | (string & {});

export const xAmzTargetPutThirdPartyJobSuccessResultSchema: EnumSchema<XAmzTargetPutThirdPartyJobSuccessResult> =
  s.enumOf<XAmzTargetPutThirdPartyJobSuccessResult>(XAmzTargetPutThirdPartyJobSuccessResult);
