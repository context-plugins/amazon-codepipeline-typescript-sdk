import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableStageTransition = {
  CodePipeline20150709DisableStageTransition: "CodePipeline_20150709.DisableStageTransition",
} as const;
export type XAmzTargetDisableStageTransition =
  | (typeof XAmzTargetDisableStageTransition)[keyof typeof XAmzTargetDisableStageTransition]
  | (string & {});

export const xAmzTargetDisableStageTransitionSchema: EnumSchema<XAmzTargetDisableStageTransition> =
  s.enumOf<XAmzTargetDisableStageTransition>(XAmzTargetDisableStageTransition);
