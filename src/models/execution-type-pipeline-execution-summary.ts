import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the pipeline execution. */
export const ExecutionTypePipelineExecutionSummary = {
  Standard: "STANDARD",
  Rollback: "ROLLBACK",
} as const;
export type ExecutionTypePipelineExecutionSummary =
  | (typeof ExecutionTypePipelineExecutionSummary)[keyof typeof ExecutionTypePipelineExecutionSummary]
  | (string & {});

export const executionTypePipelineExecutionSummarySchema: EnumSchema<ExecutionTypePipelineExecutionSummary> =
  s.enumOf<ExecutionTypePipelineExecutionSummary>(ExecutionTypePipelineExecutionSummary);
