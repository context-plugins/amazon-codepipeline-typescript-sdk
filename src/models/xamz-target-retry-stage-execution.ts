import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRetryStageExecution = {
  CodePipeline20150709RetryStageExecution: "CodePipeline_20150709.RetryStageExecution",
} as const;
export type XAmzTargetRetryStageExecution =
  | (typeof XAmzTargetRetryStageExecution)[keyof typeof XAmzTargetRetryStageExecution]
  | (string & {});

export const xAmzTargetRetryStageExecutionSchema: EnumSchema<XAmzTargetRetryStageExecution> =
  s.enumOf<XAmzTargetRetryStageExecution>(XAmzTargetRetryStageExecution);
