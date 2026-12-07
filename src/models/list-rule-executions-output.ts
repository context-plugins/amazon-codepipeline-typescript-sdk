import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleExecutionDetailSchema, type RuleExecutionDetail } from "./rule-execution-detail.js";

export type ListRuleExecutionsOutput = {
  /** Details about the output for listing rule executions. */
  ruleExecutionDetails?: RuleExecutionDetail[];
  /**
   * A token that can be used in the next ListRuleExecutions call. To view all items in the list,
   * continue to call this operation with each subsequent token until no more nextToken values are
   * returned.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRuleExecutionsOutputSchema: Schema<ListRuleExecutionsOutput> =
  s.object<ListRuleExecutionsOutput>(
    {
      ruleExecutionDetails: s.optional(s.array(s.lazy(() => ruleExecutionDetailSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
