import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePipeline = {
  CodePipeline20150709UpdatePipeline: "CodePipeline_20150709.UpdatePipeline",
} as const;
export type XAmzTargetUpdatePipeline =
  | (typeof XAmzTargetUpdatePipeline)[keyof typeof XAmzTargetUpdatePipeline]
  | (string & {});

export const xAmzTargetUpdatePipelineSchema: EnumSchema<XAmzTargetUpdatePipeline> =
  s.enumOf<XAmzTargetUpdatePipeline>(XAmzTargetUpdatePipeline);
