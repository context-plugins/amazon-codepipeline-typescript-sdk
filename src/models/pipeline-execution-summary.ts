import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionModeSchema, type ExecutionMode } from "./execution-mode.js";
import { executionTriggerSchema, type ExecutionTrigger } from "./execution-trigger.js";
import {
  executionTypePipelineExecutionSummarySchema,
  type ExecutionTypePipelineExecutionSummary,
} from "./execution-type-pipeline-execution-summary.js";
import {
  pipelineRollbackMetadataSchema,
  type PipelineRollbackMetadata,
} from "./pipeline-rollback-metadata.js";
import { sourceRevisionSchema, type SourceRevision } from "./source-revision.js";
import {
  statusPipelineExecutionSummarySchema,
  type StatusPipelineExecutionSummary,
} from "./status-pipeline-execution-summary.js";
import { stopExecutionTriggerSchema, type StopExecutionTrigger } from "./stop-execution-trigger.js";

export type PipelineExecutionSummary = {
  /** The ID of the pipeline execution. */
  pipelineExecutionId?: string;
  /**
   * The status of the pipeline execution. InProgress: The pipeline execution is currently running.
   * Stopped: The pipeline execution was manually stopped. For more information, see Stopped
   * Executions. Stopping: The pipeline execution received a request to be manually stopped.
   * Depending on the selected stop mode, the execution is either completing or abandoning
   * in-progress actions. For more information, see Stopped Executions. Succeeded: The pipeline
   * execution was completed successfully. Superseded: While this pipeline execution was waiting for
   * the next stage to be completed, a newer pipeline executi
   */
  status?: StatusPipelineExecutionSummary;
  /** Status summary for the pipeline. */
  statusSummary?: string;
  /** The date and time when the pipeline execution began, in timestamp format. */
  startTime?: Date;
  /** The date and time of the last change to the pipeline execution, in timestamp format. */
  lastUpdateTime?: Date;
  /** A list of the source artifact revisions that initiated a pipeline execution. */
  sourceRevisions?: SourceRevision[];
  trigger?: ExecutionTrigger;
  stopTrigger?: StopExecutionTrigger;
  /**
   * The method that the pipeline will use to handle multiple executions. The default mode is
   * SUPERSEDED.
   */
  executionMode?: ExecutionMode;
  /** Type of the pipeline execution. */
  executionType?: ExecutionTypePipelineExecutionSummary;
  rollbackMetadata?: PipelineRollbackMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineExecutionSummarySchema: Schema<PipelineExecutionSummary> =
  s.object<PipelineExecutionSummary>(
    {
      pipelineExecutionId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusPipelineExecutionSummarySchema)),
      statusSummary: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      lastUpdateTime: s.optional(s.dateTime()),
      sourceRevisions: s.optional(s.array(s.lazy(() => sourceRevisionSchema))),
      trigger: s.optional(s.lazy(() => executionTriggerSchema)),
      stopTrigger: s.optional(s.lazy(() => stopExecutionTriggerSchema)),
      executionMode: s.optional(s.lazy(() => executionModeSchema)),
      executionType: s.optional(s.lazy(() => executionTypePipelineExecutionSummarySchema)),
      rollbackMetadata: s.optional(s.lazy(() => pipelineRollbackMetadataSchema)),
    },
    { additionalProperties: s.json() },
  );
