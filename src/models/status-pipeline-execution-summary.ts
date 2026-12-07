import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the pipeline execution. InProgress: The pipeline execution is currently running.
 * Stopped: The pipeline execution was manually stopped. For more information, see Stopped
 * Executions. Stopping: The pipeline execution received a request to be manually stopped. Depending
 * on the selected stop mode, the execution is either completing or abandoning in-progress actions.
 * For more information, see Stopped Executions. Succeeded: The pipeline execution was completed
 * successfully. Superseded: While this pipeline execution was waiting for the next stage to be
 * completed, a newer pipeline executi
 */
export const StatusPipelineExecutionSummary = {
  Cancelled: "Cancelled",
  InProgress: "InProgress",
  Stopped: "Stopped",
  Stopping: "Stopping",
  Succeeded: "Succeeded",
  Superseded: "Superseded",
  Failed: "Failed",
} as const;
export type StatusPipelineExecutionSummary =
  | (typeof StatusPipelineExecutionSummary)[keyof typeof StatusPipelineExecutionSummary]
  | (string & {});

export const statusPipelineExecutionSummarySchema: EnumSchema<StatusPipelineExecutionSummary> =
  s.enumOf<StatusPipelineExecutionSummary>(StatusPipelineExecutionSummary);
