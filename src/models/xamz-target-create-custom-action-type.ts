import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCustomActionType = {
  CodePipeline20150709CreateCustomActionType: "CodePipeline_20150709.CreateCustomActionType",
} as const;
export type XAmzTargetCreateCustomActionType =
  | (typeof XAmzTargetCreateCustomActionType)[keyof typeof XAmzTargetCreateCustomActionType]
  | (string & {});

export const xAmzTargetCreateCustomActionTypeSchema: EnumSchema<XAmzTargetCreateCustomActionType> =
  s.enumOf<XAmzTargetCreateCustomActionType>(XAmzTargetCreateCustomActionType);
