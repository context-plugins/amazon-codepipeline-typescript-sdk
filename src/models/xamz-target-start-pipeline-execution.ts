import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartPipelineExecution = {
  CodePipeline20150709StartPipelineExecution: "CodePipeline_20150709.StartPipelineExecution",
} as const;
export type XAmzTargetStartPipelineExecution =
  | (typeof XAmzTargetStartPipelineExecution)[keyof typeof XAmzTargetStartPipelineExecution]
  | (string & {});

export const xAmzTargetStartPipelineExecutionSchema: EnumSchema<XAmzTargetStartPipelineExecution> =
  s.enumOf<XAmzTargetStartPipelineExecution>(XAmzTargetStartPipelineExecution);
