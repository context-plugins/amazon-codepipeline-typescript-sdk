import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePipeline = {
  CodePipeline20150709CreatePipeline: "CodePipeline_20150709.CreatePipeline",
} as const;
export type XAmzTargetCreatePipeline =
  | (typeof XAmzTargetCreatePipeline)[keyof typeof XAmzTargetCreatePipeline]
  | (string & {});

export const xAmzTargetCreatePipelineSchema: EnumSchema<XAmzTargetCreatePipeline> =
  s.enumOf<XAmzTargetCreatePipeline>(XAmzTargetCreatePipeline);
