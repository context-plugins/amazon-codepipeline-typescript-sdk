import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackStageOutput = {
  /** The execution ID of the pipeline execution for the stage that has been rolled back. */
  pipelineExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackStageOutputSchema: Schema<RollbackStageOutput> = s.object<RollbackStageOutput>(
  {
    pipelineExecutionId: s.string(),
  },
  { additionalProperties: s.json() },
);
