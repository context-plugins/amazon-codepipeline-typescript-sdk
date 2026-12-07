import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineVariableDeclaration = {
  /** The name of a pipeline-level variable. */
  name: string;
  /** The value of a pipeline-level variable. */
  defaultValue?: string;
  /**
   * The description of a pipeline-level variable. It's used to add additional context about the
   * variable, and not being used at time when pipeline executes.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineVariableDeclarationSchema: Schema<PipelineVariableDeclaration> =
  s.object<PipelineVariableDeclaration>(
    {
      name: s.string(),
      defaultValue: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
