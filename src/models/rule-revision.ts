import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleRevision = {
  /** The system-generated unique ID that identifies the revision number of the rule. */
  revisionId: string;
  /**
   * The unique identifier of the change that set the state to this revision (for example, a
   * deployment ID or timestamp).
   */
  revisionChangeId: string;
  /**
   * The date and time when the most recent version of the rule was created, in timestamp format.
   */
  created: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleRevisionSchema: Schema<RuleRevision> = s.object<RuleRevision>(
  {
    revisionId: s.string(),
    revisionChangeId: s.string(),
    created: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
