import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineRollbackMetadata = {
  /** The pipeline execution ID to which the stage will be rolled back. */
  rollbackTargetPipelineExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineRollbackMetadataSchema: Schema<PipelineRollbackMetadata> =
  s.object<PipelineRollbackMetadata>(
    {
      rollbackTargetPipelineExecutionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
