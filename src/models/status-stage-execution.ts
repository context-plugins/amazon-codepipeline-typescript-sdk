import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the stage, or for a completed stage, the last status of the stage. A status of
 * cancelled means that the pipeline’s definition was updated before the stage execution could be
 * completed.
 */
export const StatusStageExecution = {
  Cancelled: "Cancelled",
  InProgress: "InProgress",
  Failed: "Failed",
  Stopped: "Stopped",
  Stopping: "Stopping",
  Succeeded: "Succeeded",
  Skipped: "Skipped",
} as const;
export type StatusStageExecution =
  | (typeof StatusStageExecution)[keyof typeof StatusStageExecution]
  | (string & {});

export const statusStageExecutionSchema: EnumSchema<StatusStageExecution> =
  s.enumOf<StatusStageExecution>(StatusStageExecution);
