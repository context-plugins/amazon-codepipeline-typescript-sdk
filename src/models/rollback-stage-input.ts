import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackStageInput = {
  /** The name of the pipeline for which the stage will be rolled back. */
  pipelineName: string;
  /** The name of the stage in the pipeline to be rolled back. */
  stageName: string;
  /** The pipeline execution ID for the stage to be rolled back to. */
  targetPipelineExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackStageInputSchema: Schema<RollbackStageInput> = s.object<RollbackStageInput>(
  {
    pipelineName: s.string(),
    stageName: s.string(),
    targetPipelineExecutionId: s.string(),
  },
  { additionalProperties: s.json() },
);
