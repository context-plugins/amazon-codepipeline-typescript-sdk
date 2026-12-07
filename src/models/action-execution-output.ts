import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionExecutionResultSchema, type ActionExecutionResult } from "./action-execution-result.js";
import { artifactDetailSchema, type ArtifactDetail } from "./artifact-detail.js";

export type ActionExecutionOutput = {
  /** Details of output artifacts of the action that correspond to the action execution. */
  outputArtifacts?: ArtifactDetail[];
  executionResult?: ActionExecutionResult;
  /**
   * The outputVariables field shows the key-value pairs that were output as part of that execution.
   */
  outputVariables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecutionOutputSchema: Schema<ActionExecutionOutput> = s.object<ActionExecutionOutput>(
  {
    outputArtifacts: s.optional(s.array(s.lazy(() => artifactDetailSchema))),
    executionResult: s.optional(s.lazy(() => actionExecutionResultSchema)),
    outputVariables: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
