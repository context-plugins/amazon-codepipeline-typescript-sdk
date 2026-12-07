import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitionState = {
  /** Whether the transition between stages is enabled (true) or disabled (false). */
  enabled?: boolean;
  /** The ID of the user who last changed the transition state. */
  lastChangedBy?: string;
  /** The timestamp when the transition state was last changed. */
  lastChangedAt?: Date;
  /** The user-specified reason why the transition between two stages of a pipeline was disabled. */
  disabledReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitionStateSchema: Schema<TransitionState> = s.object<TransitionState>(
  {
    enabled: s.optional(s.boolean()),
    lastChangedBy: s.optional(s.string()),
    lastChangedAt: s.optional(s.dateTime()),
    disabledReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
