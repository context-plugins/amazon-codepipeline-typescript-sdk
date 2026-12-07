import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartPipelineExecutionOutput = {
  /** The unique system-generated ID of the pipeline execution that was started. */
  pipelineExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startPipelineExecutionOutputSchema: Schema<StartPipelineExecutionOutput> =
  s.object<StartPipelineExecutionOutput>(
    {
      pipelineExecutionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
