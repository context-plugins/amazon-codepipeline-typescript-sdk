import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleExecutionFilterSchema, type RuleExecutionFilter } from "./rule-execution-filter.js";

export type ListRuleExecutionsInput = {
  /** The name of the pipeline for which you want to get execution summary information. */
  pipelineName: string;
  filter?: RuleExecutionFilter;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value. Pipeline history is limited to the most
   * recent 12 months, based on pipeline execution start times. Default value is 100.
   */
  maxResults?: number;
  /**
   * The token that was returned from the previous ListRuleExecutions call, which can be used to
   * return the next set of rule executions in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRuleExecutionsInputSchema: Schema<ListRuleExecutionsInput> =
  s.object<ListRuleExecutionsInput>(
    {
      pipelineName: s.string(),
      filter: s.optional(s.lazy(() => ruleExecutionFilterSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
