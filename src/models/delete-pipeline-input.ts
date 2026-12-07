import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePipelineInput = {
  /** The name of the pipeline to be deleted. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePipelineInputSchema: Schema<DeletePipelineInput> = s.object<DeletePipelineInput>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
