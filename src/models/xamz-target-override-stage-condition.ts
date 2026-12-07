import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetOverrideStageCondition = {
  CodePipeline20150709OverrideStageCondition: "CodePipeline_20150709.OverrideStageCondition",
} as const;
export type XAmzTargetOverrideStageCondition =
  | (typeof XAmzTargetOverrideStageCondition)[keyof typeof XAmzTargetOverrideStageCondition]
  | (string & {});

export const xAmzTargetOverrideStageConditionSchema: EnumSchema<XAmzTargetOverrideStageCondition> =
  s.enumOf<XAmzTargetOverrideStageCondition>(XAmzTargetOverrideStageCondition);
