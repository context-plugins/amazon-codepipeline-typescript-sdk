import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputArtifact = {
  /**
   * The name of the output of an artifact, such as "My App". The input artifact of an action must
   * exactly match the output artifact declared in a preceding action, but the input artifact does
   * not have to be the next action in strict sequence from the action that provided the output
   * artifact. Actions in parallel can declare different output artifacts, which are in turn
   * consumed by different following actions. Output artifact names must be unique within a
   * pipeline.
   */
  name: string;
  /**
   * The files that you want to associate with the output artifact that will be exported from the
   * compute action.
   */
  files?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputArtifactSchema: Schema<OutputArtifact> = s.object<OutputArtifact>(
  {
    name: s.string(),
    files: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
