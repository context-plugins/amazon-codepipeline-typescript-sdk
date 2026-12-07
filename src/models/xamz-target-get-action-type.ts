import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetActionType = {
  CodePipeline20150709GetActionType: "CodePipeline_20150709.GetActionType",
} as const;
export type XAmzTargetGetActionType =
  | (typeof XAmzTargetGetActionType)[keyof typeof XAmzTargetGetActionType]
  | (string & {});

export const xAmzTargetGetActionTypeSchema: EnumSchema<XAmzTargetGetActionType> =
  s.enumOf<XAmzTargetGetActionType>(XAmzTargetGetActionType);
