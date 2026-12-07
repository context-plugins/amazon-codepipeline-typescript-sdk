import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleExecutionSchema, type RuleExecution } from "./rule-execution.js";
import { ruleRevisionSchema, type RuleRevision } from "./rule-revision.js";

export type RuleState = {
  /** The name of the rule. */
  ruleName?: string;
  currentRevision?: RuleRevision;
  latestExecution?: RuleExecution;
  /** A URL link for more information about the state of the action, such as a details page. */
  entityUrl?: string;
  /** A URL link for more information about the revision, such as a commit details page. */
  revisionUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleStateSchema: Schema<RuleState> = s.object<RuleState>(
  {
    ruleName: s.optional(s.string()),
    currentRevision: s.optional(s.lazy(() => ruleRevisionSchema)),
    latestExecution: s.optional(s.lazy(() => ruleExecutionSchema)),
    entityUrl: s.optional(s.string()),
    revisionUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
