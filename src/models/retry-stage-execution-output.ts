import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryStageExecutionOutput = {
  /** The ID of the current workflow execution in the failed stage. */
  pipelineExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryStageExecutionOutputSchema: Schema<RetryStageExecutionOutput> =
  s.object<RetryStageExecutionOutput>(
    {
      pipelineExecutionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
