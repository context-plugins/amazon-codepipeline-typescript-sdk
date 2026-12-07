import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineExecutionSchema, type PipelineExecution } from "./pipeline-execution.js";

export type GetPipelineExecutionOutput = {
  pipelineExecution?: PipelineExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineExecutionOutputSchema: Schema<GetPipelineExecutionOutput> =
  s.object<GetPipelineExecutionOutput>(
    {
      pipelineExecution: s.optional(s.lazy(() => pipelineExecutionSchema)),
    },
    { additionalProperties: s.json() },
  );
