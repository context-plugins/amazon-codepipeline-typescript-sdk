import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecutionDetails = {
  /** The summary of the current status of the actions. */
  summary?: string;
  /**
   * The system-generated unique ID of this action used to identify this job worker in any external
   * systems, such as CodeDeploy.
   */
  externalExecutionId?: string;
  /** The percentage of work completed on the action, represented on a scale of 0 to 100 percent. */
  percentComplete?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionDetailsSchema: Schema<ExecutionDetails> = s.object<ExecutionDetails>(
  {
    summary: s.optional(s.string()),
    externalExecutionId: s.optional(s.string()),
    percentComplete: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
