import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetFilterSchema, type TargetFilter } from "./target-filter.js";

export type ListDeployActionExecutionTargetsInput = {
  /** The name of the pipeline with the deploy action. */
  pipelineName?: string;
  /** The execution ID for the deploy action. */
  actionExecutionId: string;
  /** Filters the targets for a specified deploy action. */
  filters?: TargetFilter[];
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * An identifier that was returned from the previous list action types call, which can be used to
   * return the next set of action types in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeployActionExecutionTargetsInputSchema: Schema<ListDeployActionExecutionTargetsInput> =
  s.object<ListDeployActionExecutionTargetsInput>(
    {
      pipelineName: s.optional(s.string()),
      actionExecutionId: s.string(),
      filters: s.optional(s.array(s.lazy(() => targetFilterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
