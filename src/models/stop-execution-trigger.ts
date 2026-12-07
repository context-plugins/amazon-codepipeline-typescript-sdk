import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopExecutionTrigger = {
  /** The user-specified reason the pipeline was stopped. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopExecutionTriggerSchema: Schema<StopExecutionTrigger> = s.object<StopExecutionTrigger>(
  {
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
