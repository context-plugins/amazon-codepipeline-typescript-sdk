import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactRevisionSchema, type ArtifactRevision } from "./artifact-revision.js";
import { executionModeSchema, type ExecutionMode } from "./execution-mode.js";
import { executionTriggerSchema, type ExecutionTrigger } from "./execution-trigger.js";
import { executionTypeSchema, type ExecutionType } from "./execution-type.js";
import {
  pipelineRollbackMetadataSchema,
  type PipelineRollbackMetadata,
} from "./pipeline-rollback-metadata.js";
import {
  resolvedPipelineVariableSchema,
  type ResolvedPipelineVariable,
} from "./resolved-pipeline-variable.js";
import { statusPipelineExecutionSchema, type StatusPipelineExecution } from "./status-pipeline-execution.js";

export type PipelineExecution = {
  /** The name of the pipeline with the specified pipeline execution. */
  pipelineName?: string;
  /** The version number of the pipeline with the specified pipeline execution. */
  pipelineVersion?: number;
  /** The ID of the pipeline execution. */
  pipelineExecutionId?: string;
  /**
   * The status of the pipeline execution. Cancelled: The pipeline’s definition was updated before
   * the pipeline execution could be completed. InProgress: The pipeline execution is currently
   * running. Stopped: The pipeline execution was manually stopped. For more information, see
   * Stopped Executions. Stopping: The pipeline execution received a request to be manually stopped.
   * Depending on the selected stop mode, the execution is either completing or abandoning
   * in-progress actions. For more information, see Stopped Executions. Succeeded: The pipeline
   * execution was completed successfully. Superseded: Whi
   */
  status?: StatusPipelineExecution;
  /** A summary that contains a description of the pipeline execution status. */
  statusSummary?: string;
  /** A list of ArtifactRevision objects included in a pipeline execution. */
  artifactRevisions?: ArtifactRevision[];
  /** A list of pipeline variables used for the pipeline execution. */
  variables?: ResolvedPipelineVariable[];
  trigger?: ExecutionTrigger;
  /**
   * The method that the pipeline will use to handle multiple executions. The default mode is
   * SUPERSEDED.
   */
  executionMode?: ExecutionMode;
  /** The type of the pipeline execution. */
  executionType?: ExecutionType;
  rollbackMetadata?: PipelineRollbackMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineExecutionSchema: Schema<PipelineExecution> = s.object<PipelineExecution>(
  {
    pipelineName: s.optional(s.string()),
    pipelineVersion: s.optional(s.int()),
    pipelineExecutionId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusPipelineExecutionSchema)),
    statusSummary: s.optional(s.string()),
    artifactRevisions: s.optional(s.array(s.lazy(() => artifactRevisionSchema))),
    variables: s.optional(s.array(s.lazy(() => resolvedPipelineVariableSchema))),
    trigger: s.optional(s.lazy(() => executionTriggerSchema)),
    executionMode: s.optional(s.lazy(() => executionModeSchema)),
    executionType: s.optional(s.lazy(() => executionTypeSchema)),
    rollbackMetadata: s.optional(s.lazy(() => pipelineRollbackMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
