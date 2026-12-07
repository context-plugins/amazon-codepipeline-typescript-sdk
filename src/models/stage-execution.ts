import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusStageExecutionSchema, type StatusStageExecution } from "./status-stage-execution.js";
import { typeStageExecutionSchema, type TypeStageExecution } from "./type-stage-execution.js";

export type StageExecution = {
  /** The ID of the pipeline execution associated with the stage. */
  pipelineExecutionId: string;
  /**
   * The status of the stage, or for a completed stage, the last status of the stage. A status of
   * cancelled means that the pipeline’s definition was updated before the stage execution could be
   * completed.
   */
  status: StatusStageExecution;
  /** The type of pipeline execution for the stage, such as a rollback pipeline execution. */
  type?: TypeStageExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageExecutionSchema: Schema<StageExecution> = s.object<StageExecution>(
  {
    pipelineExecutionId: s.string(),
    status: statusStageExecutionSchema,
    type: s.optional(s.lazy(() => typeStageExecutionSchema)),
  },
  { additionalProperties: s.json() },
);
