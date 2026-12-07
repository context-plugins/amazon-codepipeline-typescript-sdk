import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPipelineExecution = {
  CodePipeline20150709GetPipelineExecution: "CodePipeline_20150709.GetPipelineExecution",
} as const;
export type XAmzTargetGetPipelineExecution =
  | (typeof XAmzTargetGetPipelineExecution)[keyof typeof XAmzTargetGetPipelineExecution]
  | (string & {});

export const xAmzTargetGetPipelineExecutionSchema: EnumSchema<XAmzTargetGetPipelineExecution> =
  s.enumOf<XAmzTargetGetPipelineExecution>(XAmzTargetGetPipelineExecution);
