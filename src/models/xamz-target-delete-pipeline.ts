import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePipeline = {
  CodePipeline20150709DeletePipeline: "CodePipeline_20150709.DeletePipeline",
} as const;
export type XAmzTargetDeletePipeline =
  | (typeof XAmzTargetDeletePipeline)[keyof typeof XAmzTargetDeletePipeline]
  | (string & {});

export const xAmzTargetDeletePipelineSchema: EnumSchema<XAmzTargetDeletePipeline> =
  s.enumOf<XAmzTargetDeletePipeline>(XAmzTargetDeletePipeline);
