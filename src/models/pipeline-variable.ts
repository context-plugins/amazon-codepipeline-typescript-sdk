import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineVariable = {
  /** The name of a pipeline-level variable. */
  name: string;
  /** The value of a pipeline-level variable. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineVariableSchema: Schema<PipelineVariable> = s.object<PipelineVariable>(
  {
    name: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
