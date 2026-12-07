import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPipelineState = {
  CodePipeline20150709GetPipelineState: "CodePipeline_20150709.GetPipelineState",
} as const;
export type XAmzTargetGetPipelineState =
  | (typeof XAmzTargetGetPipelineState)[keyof typeof XAmzTargetGetPipelineState]
  | (string & {});

export const xAmzTargetGetPipelineStateSchema: EnumSchema<XAmzTargetGetPipelineState> =
  s.enumOf<XAmzTargetGetPipelineState>(XAmzTargetGetPipelineState);
