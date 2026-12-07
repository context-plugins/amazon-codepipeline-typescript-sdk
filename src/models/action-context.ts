import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionContext = {
  /** The name of the action in the context of a job. */
  name?: string;
  /** The system-generated unique ID that corresponds to an action's execution. */
  actionExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionContextSchema: Schema<ActionContext> = s.object<ActionContext>(
  {
    name: s.optional(s.string()),
    actionExecutionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
