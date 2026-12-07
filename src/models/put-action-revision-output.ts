import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutActionRevisionOutput = {
  /**
   * Indicates whether the artifact revision was previously used in an execution of the specified
   * pipeline.
   */
  newRevision?: boolean;
  /** The ID of the current workflow state of the pipeline. */
  pipelineExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putActionRevisionOutputSchema: Schema<PutActionRevisionOutput> =
  s.object<PutActionRevisionOutput>(
    {
      newRevision: s.optional(s.boolean()),
      pipelineExecutionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
