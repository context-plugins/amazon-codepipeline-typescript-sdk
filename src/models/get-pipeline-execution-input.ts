import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPipelineExecutionInput = {
  /** The name of the pipeline about which you want to get execution details. */
  pipelineName: string;
  /** The ID of the pipeline execution about which you want to get execution details. */
  pipelineExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineExecutionInputSchema: Schema<GetPipelineExecutionInput> =
  s.object<GetPipelineExecutionInput>(
    {
      pipelineName: s.string(),
      pipelineExecutionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
