import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResolvedPipelineVariable = {
  /** The name of a pipeline-level variable. */
  name?: string;
  /** The resolved value of a pipeline-level variable. */
  resolvedValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolvedPipelineVariableSchema: Schema<ResolvedPipelineVariable> =
  s.object<ResolvedPipelineVariable>(
    {
      name: s.optional(s.string()),
      resolvedValue: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
