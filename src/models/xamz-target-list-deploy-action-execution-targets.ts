import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDeployActionExecutionTargets = {
  CodePipeline20150709ListDeployActionExecutionTargets:
    "CodePipeline_20150709.ListDeployActionExecutionTargets",
} as const;
export type XAmzTargetListDeployActionExecutionTargets =
  | (typeof XAmzTargetListDeployActionExecutionTargets)[keyof typeof XAmzTargetListDeployActionExecutionTargets]
  | (string & {});

export const xAmzTargetListDeployActionExecutionTargetsSchema: EnumSchema<XAmzTargetListDeployActionExecutionTargets> =
  s.enumOf<XAmzTargetListDeployActionExecutionTargets>(XAmzTargetListDeployActionExecutionTargets);
