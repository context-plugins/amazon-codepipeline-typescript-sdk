import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateActionType = {
  CodePipeline20150709UpdateActionType: "CodePipeline_20150709.UpdateActionType",
} as const;
export type XAmzTargetUpdateActionType =
  | (typeof XAmzTargetUpdateActionType)[keyof typeof XAmzTargetUpdateActionType]
  | (string & {});

export const xAmzTargetUpdateActionTypeSchema: EnumSchema<XAmzTargetUpdateActionType> =
  s.enumOf<XAmzTargetUpdateActionType>(XAmzTargetUpdateActionType);
