import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method that the pipeline will use to handle multiple executions. The default mode is
 * SUPERSEDED.
 */
export const ExecutionMode = {
  Queued: "QUEUED",
  Superseded: "SUPERSEDED",
  Parallel: "PARALLEL",
} as const;
export type ExecutionMode = (typeof ExecutionMode)[keyof typeof ExecutionMode] | (string & {});

export const executionModeSchema: EnumSchema<ExecutionMode> = s.enumOf<ExecutionMode>(ExecutionMode);
