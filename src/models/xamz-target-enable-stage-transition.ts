import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableStageTransition = {
  CodePipeline20150709EnableStageTransition: "CodePipeline_20150709.EnableStageTransition",
} as const;
export type XAmzTargetEnableStageTransition =
  | (typeof XAmzTargetEnableStageTransition)[keyof typeof XAmzTargetEnableStageTransition]
  | (string & {});

export const xAmzTargetEnableStageTransitionSchema: EnumSchema<XAmzTargetEnableStageTransition> =
  s.enumOf<XAmzTargetEnableStageTransition>(XAmzTargetEnableStageTransition);
