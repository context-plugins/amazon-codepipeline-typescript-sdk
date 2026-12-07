import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionExecutionFilterSchema, type ActionExecutionFilter } from "./action-execution-filter.js";

export type ListActionExecutionsInput = {
  /** The name of the pipeline for which you want to list action execution history. */
  pipelineName: string;
  filter?: ActionExecutionFilter;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value. Action execution history is retained for
   * up to 12 months, based on action execution start times. Default value is 100.
   */
  maxResults?: number;
  /**
   * The token that was returned from the previous ListActionExecutions call, which can be used to
   * return the next set of action executions in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActionExecutionsInputSchema: Schema<ListActionExecutionsInput> =
  s.object<ListActionExecutionsInput>(
    {
      pipelineName: s.string(),
      filter: s.optional(s.lazy(() => actionExecutionFilterSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
