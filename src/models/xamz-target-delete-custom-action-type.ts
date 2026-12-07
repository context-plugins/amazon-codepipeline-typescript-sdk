import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCustomActionType = {
  CodePipeline20150709DeleteCustomActionType: "CodePipeline_20150709.DeleteCustomActionType",
} as const;
export type XAmzTargetDeleteCustomActionType =
  | (typeof XAmzTargetDeleteCustomActionType)[keyof typeof XAmzTargetDeleteCustomActionType]
  | (string & {});

export const xAmzTargetDeleteCustomActionTypeSchema: EnumSchema<XAmzTargetDeleteCustomActionType> =
  s.enumOf<XAmzTargetDeleteCustomActionType>(XAmzTargetDeleteCustomActionType);
