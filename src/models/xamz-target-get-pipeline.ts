import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPipeline = {
  CodePipeline20150709GetPipeline: "CodePipeline_20150709.GetPipeline",
} as const;
export type XAmzTargetGetPipeline =
  | (typeof XAmzTargetGetPipeline)[keyof typeof XAmzTargetGetPipeline]
  | (string & {});

export const xAmzTargetGetPipelineSchema: EnumSchema<XAmzTargetGetPipeline> =
  s.enumOf<XAmzTargetGetPipeline>(XAmzTargetGetPipeline);
