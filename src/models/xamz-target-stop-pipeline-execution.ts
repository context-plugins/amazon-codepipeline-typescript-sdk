import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopPipelineExecution = {
  CodePipeline20150709StopPipelineExecution: "CodePipeline_20150709.StopPipelineExecution",
} as const;
export type XAmzTargetStopPipelineExecution =
  | (typeof XAmzTargetStopPipelineExecution)[keyof typeof XAmzTargetStopPipelineExecution]
  | (string & {});

export const xAmzTargetStopPipelineExecutionSchema: EnumSchema<XAmzTargetStopPipelineExecution> =
  s.enumOf<XAmzTargetStopPipelineExecution>(XAmzTargetStopPipelineExecution);
