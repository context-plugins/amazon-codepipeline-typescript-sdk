import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopPipelineExecutionOutput = {
  /** The unique system-generated ID of the pipeline execution that was stopped. */
  pipelineExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopPipelineExecutionOutputSchema: Schema<StopPipelineExecutionOutput> =
  s.object<StopPipelineExecutionOutput>(
    {
      pipelineExecutionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
